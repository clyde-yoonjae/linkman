#!/usr/bin/env bash
set -euo pipefail

if [[ $# != 3 || ( $1 != android && $1 != android-bundle && $1 != ios-simulator ) ]]; then
  echo "Usage: $0 android|android-bundle|ios-simulator BUILD_DIRECTORY DEVICE_ID" >&2
  exit 2
fi
platform=$1
out=$(cd "$2" && pwd)
device=$3
if [[ -n "${BUNDLETOOL_JAR:-}" ]]; then
  BUNDLETOOL_JAR=$(cd "$(dirname "$BUNDLETOOL_JAR")" && pwd)/$(basename "$BUNDLETOOL_JAR")
fi
cd "$out"
shasum -a 256 -c SHA256SUMS
qa=$(mktemp -d "$out/$platform-qa.XXXXXX")
echo "Test directory: $qa"

test_android() {
  local sdk="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-$HOME/Library/Android/sdk}}"
  local adb="$sdk/platform-tools/adb"
  if [[ ! -x "$adb" ]]; then adb=adb; fi
  local target=("$adb" -s "$device")
  local app apk=Linkman-debug.apk
  "${target[@]}" get-state
  "${target[@]}" shell getprop ro.product.model
  "${target[@]}" shell getprop ro.build.fingerprint
  if [[ "$platform" == android-bundle ]]; then
    local bundle
    bundle=$(awk '$2 == "Linkman-play.aab" || $2 == "Linkman-release.aab" {print $2}' SHA256SUMS)
    case "$bundle" in
      Linkman-play.aab|Linkman-release.aab) ;;
      *) echo "Expected one Linkman AAB in SHA256SUMS." >&2; return 1 ;;
    esac
    local tool=(bundletool)
    if [[ -n "${BUNDLETOOL_JAR:-}" ]]; then tool=(java -jar "$BUNDLETOOL_JAR"); fi
    echo "Source bundle: $(shasum -a 256 "$bundle")"
    "${tool[@]}" validate --bundle="$bundle" >/dev/null
    "${tool[@]}" build-apks --bundle="$bundle" --output="$qa/local-test.apks" --mode=universal
    apk="$qa/local-test.apk"
    unzip -p "$qa/local-test.apks" universal.apk > "$apk"
  fi
  local aapt2="${AAPT2:-$(find "$sdk/build-tools" -type f -name aapt2 | sort -V | tail -1)}"
  app=$("$aapt2" dump packagename "$apk")
  "${target[@]}" install -r "$apk"
  if [[ "$platform" == android ]]; then
    local test_app
    test_app=$("$aapt2" dump packagename Linkman-androidTest.apk)
    "${target[@]}" install -r Linkman-androidTest.apk
    "${target[@]}" shell am instrument -w -e expectedApplicationId "$app" "$test_app/androidx.test.runner.AndroidJUnitRunner" \
      | tr -d '\r' | tee "$qa/instrumentation.txt"
    # am instrument can return exit code 0 even when JUnit reports a failure.
    if ! grep -Eq '^OK \([1-9][0-9]* tests?\)$' "$qa/instrumentation.txt"; then
      echo "Android instrumentation did not pass. See $qa/instrumentation.txt" >&2
      return 1
    fi
  fi
  local activity
  activity=$("$aapt2" dump badging "$apk" | sed -n "s/^launchable-activity: name='\([^']*\)'.*/\1/p")
  [[ -n "$activity" ]] || { echo 'APK has no launcher activity.' >&2; return 1; }
  "${target[@]}" shell am start -W -n "$app/$activity" \
    | tr -d '\r' | tee "$qa/launch.txt"
  grep -qx 'Status: ok' "$qa/launch.txt"
}

test_ios_simulator() (
  unpacked=$(mktemp -d "${TMPDIR:-/tmp}/linkman-simulator.XXXXXX")
  trap 'rm -rf "$unpacked"' EXIT
  ditto -x -k Linkman-simulator.zip "$unpacked"
  xcrun simctl bootstatus "$device" -b
  xcrun simctl list devices booted | awk -v id="$device" '/^-- / { runtime=$0 } index($0,id) { print runtime; print }'
  xcrun simctl install "$device" "$unpacked/App.app"
  local app
  app=$(/usr/libexec/PlistBuddy -c 'Print :CFBundleIdentifier' "$unpacked/App.app/Info.plist")
  xcrun simctl launch --terminate-running-process "$device" "$app"
)

{
  echo "Commit: $(cat commit.txt)"
  echo "Target: $platform $device"
  if [[ "$platform" == ios-simulator ]]; then test_ios_simulator; else test_android; fi
  echo "Install and launch passed. Record the manual checks in docs/release.md."
} 2>&1 | tee "$qa/test.log"
