#!/usr/bin/env bash
set -euo pipefail

platform=${1:-all}
candidate=${2:-}
case "$platform" in
  all|android|ios-simulator|store-check|android-bundle|ios-archive|ios-distribution) ;;
  *) echo "Usage: $0 [all|android|ios-simulator|store-check|android-bundle|ios-archive|ios-distribution]" >&2; exit 2 ;;
esac
if [[ $# -gt 2 || ( -n "$candidate" && "$platform" == ios-distribution ) ]]; then
  echo "Local candidate refs are for preflight builds. Use origin/main for distribution." >&2
  exit 2
fi
if [[ "$platform" == ios-distribution ]]; then
  : "${LINKMAN_TEAM_ID:?Set LINKMAN_TEAM_ID to the Apple team for Linkman}"
  : "${LINKMAN_BUNDLE_ID:?Set LINKMAN_BUNDLE_ID to the App Store Connect bundle ID}"
  : "${LINKMAN_EXPECTED_COMMIT:?Set LINKMAN_EXPECTED_COMMIT from the tested build directory/commit.txt}"
fi

root=$(git -C "$(dirname "$0")" rev-parse --show-toplevel)
source_ref=refs/remotes/origin/main
if [[ -n "$candidate" ]]; then
  source_ref=$candidate
else
  git -C "$root" fetch --no-tags --no-write-fetch-head origin +refs/heads/main:refs/remotes/origin/main
fi
commit=$(git -C "$root" rev-parse --verify --end-of-options "$source_ref^{commit}")
if [[ -n "${LINKMAN_EXPECTED_COMMIT:-}" && "$commit" != "$LINKMAN_EXPECTED_COMMIT" ]]; then
  echo "$source_ref is $commit. It differs from the selected QA commit $LINKMAN_EXPECTED_COMMIT." >&2
  exit 1
fi
mkdir -p "$root/builds"
out=$(mktemp -d "$root/builds/${commit:0:12}-$platform.XXXXXX")
echo "Build directory: $out"
echo "$commit" > "$out/commit.txt"
echo "${candidate:+local candidate: }${source_ref}" > "$out/source.txt"
src=$(mktemp -d "${TMPDIR:-/tmp}/linkman-build.XXXXXX")
trap 'rm -rf "$src"' EXIT

build() {
  git -C "$root" archive "$commit" | tar -x -C "$src"
  cd "$src/web"
  npm ci --no-audit --no-fund
  local files=(commit.txt source.txt)
  if [[ "$platform" == android || "$platform" == all || "$platform" == store-check || "$platform" == android-bundle ]]; then
    export ANDROID_HOME="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-$HOME/Library/Android/sdk}}"
    npm exec -- cap sync android
    if [[ "$platform" == store-check || "$platform" == android-bundle ]]; then
      (cd android && ./gradlew :app:testDebugUnitTest :app:lintVitalRelease :app:bundleRelease --console=plain)
      cp android/app/build/outputs/bundle/release/app-release.aab "$out/Linkman-release.aab"
      unzip -tq "$out/Linkman-release.aab"
      files+=(Linkman-release.aab)
    else
      (cd android && ./gradlew :app:testDebugUnitTest :app:assembleDebug :app:assembleDebugAndroidTest --console=plain)
      cp android/app/build/outputs/apk/debug/app-debug.apk "$out/Linkman-debug.apk"
      cp android/app/build/outputs/apk/androidTest/debug/app-debug-androidTest.apk "$out/Linkman-androidTest.apk"
      files+=(Linkman-debug.apk Linkman-androidTest.apk)
    fi
  fi
  if [[ "$platform" == all || "$platform" == ios-simulator ]]; then
    npm exec -- cap sync ios
    xcodebuild -project ios/App/App.xcodeproj -scheme App -configuration Debug \
      -destination 'generic/platform=iOS Simulator' -derivedDataPath "$src/derived" \
      ARCHS="$(uname -m)" CODE_SIGNING_ALLOWED=NO build
    ditto -c -k --keepParent "$src/derived/Build/Products/Debug-iphonesimulator/App.app" "$out/Linkman-simulator.zip"
    files+=(Linkman-simulator.zip)
  fi
  if [[ "$platform" == store-check || "$platform" == ios-archive || "$platform" == ios-distribution ]]; then
    npm exec -- cap sync ios
    local project=ios/App/App.xcodeproj
    local archive="$src/Linkman.xcarchive"
    local args=(CODE_SIGNING_ALLOWED=NO)
    local zip=Linkman-unsigned.xcarchive.zip
    if [[ "$platform" == ios-distribution ]]; then
      local settings
      settings=$(xcodebuild -project "$project" -scheme App -configuration Release \
        -destination 'generic/platform=iOS' -showBuildSettings)
      if ! awk -v id="$LINKMAN_BUNDLE_ID" '$1 == "PRODUCT_BUNDLE_IDENTIFIER" && $3 == id { found=1 } END { exit !found }' <<< "$settings"; then
        echo "The Release bundle ID in origin/main differs from LINKMAN_BUNDLE_ID." >&2
        return 1
      fi
      args=("DEVELOPMENT_TEAM=$LINKMAN_TEAM_ID")
      zip=Linkman-signed.xcarchive.zip
    fi
    xcodebuild -project "$project" -scheme App -configuration Release \
      -destination 'generic/platform=iOS' -derivedDataPath "$src/derived" \
      -archivePath "$archive" "${args[@]}" archive
    if [[ "$platform" == ios-distribution ]]; then
      codesign --verify --strict "$archive/Products/Applications/App.app"
      test -s "$archive/Products/Applications/App.app/embedded.mobileprovision"
    fi
    ditto -c -k --keepParent "$archive" "$out/$zip"
    files+=("$zip")
  fi
  (cd "$out" && shasum -a 256 "${files[@]}") > "$out/SHA256SUMS.tmp"
  mv "$out/SHA256SUMS.tmp" "$out/SHA256SUMS"
}

build 2>&1 | tee "$out/build.log"
echo "Build complete: $out"
