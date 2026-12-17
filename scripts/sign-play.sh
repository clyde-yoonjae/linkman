#!/usr/bin/env bash
set -euo pipefail

if [[ $# != 1 ]]; then echo "Usage: $0 BUILD_DIRECTORY" >&2; exit 2; fi
: "${LINKMAN_PLAY_PACKAGE:?Set the intended Play package name}"
: "${LINKMAN_UPLOAD_KEYSTORE:?Set the upload keystore path}"
: "${LINKMAN_UPLOAD_ALIAS:?Set the upload key alias}"
: "${LINKMAN_UPLOAD_SHA256:?Set the expected upload certificate SHA-256}"
expected=$(printf '%s' "$LINKMAN_UPLOAD_SHA256" | tr -d ': ' | tr '[:lower:]' '[:upper:]')
[[ "$expected" =~ ^[A-F0-9]{64}$ ]] || { echo 'Invalid upload certificate SHA-256' >&2; exit 2; }
keystore=$(cd "$(dirname "$LINKMAN_UPLOAD_KEYSTORE")" && pwd)/$(basename "$LINKMAN_UPLOAD_KEYSTORE")
test -f "$keystore"
tool=(bundletool)
if [[ -n "${BUNDLETOOL_JAR:-}" ]]; then
  jar=$(cd "$(dirname "$BUNDLETOOL_JAR")" && pwd)/$(basename "$BUNDLETOOL_JAR")
  tool=(java -jar "$jar")
fi
cd "$1"
bundle=Linkman-release.aab
grep -Eq '^[0-9a-f]{64}  Linkman-release\.aab$' SHA256SUMS
shasum -a 256 -c SHA256SUMS
"${tool[@]}" validate --bundle="$bundle" >/dev/null
package=$("${tool[@]}" dump manifest --bundle="$bundle" --xpath=/manifest/@package)
if [[ "$package" != "$LINKMAN_PLAY_PACKAGE" ]]; then
  echo "AAB package $package differs from LINKMAN_PLAY_PACKAGE" >&2; exit 1
fi
if unzip -Z1 "$bundle" | grep -Ei '^META-INF/[^/]+\.(SF|RSA|DSA|EC)$' >/dev/null; then
  echo 'This AAB already contains a signature. Use the original unsigned bundle.' >&2; exit 1
fi
version=$("${tool[@]}" dump manifest --bundle="$bundle" --xpath=/manifest/@android:versionCode)
out=$(mktemp -d "$PWD/play-signing.XXXXXX")
pending="$out/pending.aab"
trap 'rm -f "$pending"' EXIT
signer=(-keystore "$keystore")
if [[ -n "${LINKMAN_STOREPASS:-}" ]]; then signer+=(-storepass:env LINKMAN_STOREPASS); fi
if [[ -n "${LINKMAN_KEYPASS:-}" ]]; then signer+=(-keypass:env LINKMAN_KEYPASS); fi
jarsigner "${signer[@]}" -signedjar "$pending" "$bundle" "$LINKMAN_UPLOAD_ALIAS"
jarsigner -verify "$pending" >/dev/null
actual=$(keytool -printcert -rfc -jarfile "$pending" | openssl x509 -noout -fingerprint -sha256)
actual=$(printf '%s' "${actual#*=}" | tr -d ':' | tr '[:lower:]' '[:upper:]')
if [[ "$actual" != "$expected" ]]; then
  echo 'The signed bundle has a different upload certificate fingerprint.' >&2; exit 1
fi
mv "$pending" "$out/Linkman-play.aab"
cp commit.txt "$out/"
printf 'package=%s\nversionCode=%s\nuploadCertificateSHA256=%s\n' "$package" "$version" "$actual" > "$out/signing.txt"
(cd "$out" && shasum -a 256 Linkman-play.aab commit.txt signing.txt > SHA256SUMS)
echo "Signed Play bundle: $out/Linkman-play.aab"
