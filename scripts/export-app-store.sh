#!/usr/bin/env bash
set -euo pipefail

if [[ $# -lt 1 || $# -gt 2 || ( $# == 2 && $2 != --upload ) ]]; then
  echo "Usage: $0 RELEASE_BUILD_DIRECTORY [--upload]" >&2
  exit 2
fi
: "${LINKMAN_TEAM_ID:?Set the Apple team ID for Linkman}"
: "${LINKMAN_BUNDLE_ID:?Set the App Store Connect bundle ID}"
cd "$1"
grep -Eq '^[0-9a-f]{64}  Linkman-unsigned\.xcarchive\.zip$' SHA256SUMS
shasum -a 256 -c SHA256SUMS
if [[ ${2:-} == --upload ]]; then
  : "${LINKMAN_EXPECTED_COMMIT:?Set the full SHA recorded in the tested build directory}"
  for file in commit.txt source.txt; do
    grep -Fqx "$(shasum -a 256 "$file")" SHA256SUMS
  done
  if [[ $(cat source.txt) != refs/remotes/origin/main ||
        $(cat commit.txt) != "$LINKMAN_EXPECTED_COMMIT" ]]; then
    echo "Upload requires an origin/main archive matching the tested commit." >&2
    exit 1
  fi
fi
work=$(mktemp -d "${TMPDIR:-/tmp}/linkman-export.XXXXXX")
trap 'rm -rf "$work"' EXIT
ditto -x -k Linkman-unsigned.xcarchive.zip "$work"
app="$work/Linkman.xcarchive/Products/Applications/App.app"
plist=/usr/libexec/PlistBuddy
[[ $("$plist" -c 'Print CFBundleIdentifier' "$app/Info.plist") == "$LINKMAN_BUNDLE_ID" ]]
options="$work/export-options.plist"
plutil -create xml1 "$options"
plutil -insert method -string app-store-connect "$options"
plutil -insert destination -string export "$options"
plutil -insert teamID -string "$LINKMAN_TEAM_ID" "$options"
plutil -insert signingStyle -string automatic "$options"
plutil -insert manageAppVersionAndBuildNumber -bool NO "$options"
xcodebuild -exportArchive -archivePath "$work/Linkman.xcarchive" \
  -exportOptionsPlist "$options" -exportPath "$work/export" -allowProvisioningUpdates
ditto -x -k "$work/export/App.ipa" "$work/verify"
signed="$work/verify/Payload/App.app"
codesign --verify --deep --strict "$signed"
security cms -D -i "$signed/embedded.mobileprovision" > "$work/profile.plist"
[[ $("$plist" -c 'Print Entitlements:application-identifier' "$work/profile.plist") == "$LINKMAN_TEAM_ID.$LINKMAN_BUNDLE_ID" ]]
[[ $("$plist" -c 'Print Entitlements:get-task-allow' "$work/profile.plist") == false ]]
if "$plist" -c 'Print ProvisionedDevices' "$work/profile.plist" >/dev/null 2>&1 ||
   [[ $("$plist" -c 'Print ProvisionsAllDevices' "$work/profile.plist" 2>/dev/null || true) == true ]]; then
  echo "Expected an App Store distribution profile." >&2; exit 1
fi
for key in CFBundleIdentifier CFBundleShortVersionString CFBundleVersion; do
  [[ $("$plist" -c "Print $key" "$signed/Info.plist") == $("$plist" -c "Print $key" "$app/Info.plist") ]]
done
diff -qr "$app/public" "$signed/public"
out=$(mktemp -d "$PWD/app-store.XXXXXX")
cp "$work/export/App.ipa" "$out/Linkman.ipa"
cp commit.txt "$out/"
(cd "$out" && shasum -a 256 Linkman.ipa commit.txt > SHA256SUMS)
echo "App Store IPA: $out/Linkman.ipa"
if [[ ${2:-} == --upload ]]; then
  plutil -replace destination -string upload "$options"
  xcodebuild -exportArchive -archivePath "$work/Linkman.xcarchive" \
    -exportOptionsPlist "$options" -exportPath "$work/upload" -allowProvisioningUpdates \
    2>&1 | tee "$out/upload.log"
  echo "App Store Connect upload complete. Check build processing in TestFlight."
fi
