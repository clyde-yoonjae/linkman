# 링크맨 테스트 빌드와 배포

각 배포 후보는 커밋 하나와 각 플랫폼의 빌드 번호로 추적한다. 개발 빌드로 동작을 확인하고 같은 소스를 원격 `main`에서 다시 빌드한다. 내부 테스트 기기에 설치한 후보를 공개 심사에 사용한다.

## 다음 세션에서 이어가기

**2026-12-18 기준**으로 링크맨 1.0의 앱 커밋은 `4e74a7a10ffcff0db71f0d52b4faceaa2450e558`, iOS와 Android 빌드 번호는 모두 `2`다.

| 항목 | 확인한 상태 | 다음 확인 |
| --- | --- | --- |
| iOS | TestFlight **본인 iPhone 테스트** 그룹에 1.0 (2)를 배정했고, 사용자가 실물 iPhone에 설치했다고 확인했다. 같은 소스의 iOS 26.2 시뮬레이터 UI 테스트 3건이 통과했다. | 수정한 후보를 기존 설치 위에 업데이트하고, 이전에 저장한 링크·메모와 PIN·일상 보기가 유지되는지 확인한다. 실물에서의 기능 검수 결과는 아직 기록되지 않았다. |
| Android | 버전 코드 2의 Release AAB를 링크맨 업로드 키로 서명했다. Android 16 에뮬레이터에서 이 번들로 만든 APK가 오프라인 저장 직후 강제 종료 검사를 3회 통과했다. | 계정 소유자가 Play 무료 앱 최초 등록 선언 두 개를 확인한 뒤 내부 트랙으로 배포하고, Play에서 설치해 검수한다. |
| 공개 출시 | App Store 심사 제출과 Google Play 프로덕션 출시는 대기 중이다. | 앱 수정과 내부 기기 검수가 끝난 후보의 스토어 문구·스크린샷·연령 등급·개인정보 고지를 실제 동작과 대조한다. |

현재 후보의 상세 검수 기록은 이 Mac의 `builds/4e74a7a10ffc-store-check.4pNS2I/acceptance.md`에 있다. 서명 산출물과 기록은 작업 폴더 밖 `~/.local/share/linkman/release/1.0-build2/candidate/`에도 보관했다. 지원 URL은 공개 방침의 `#contact`이며 문의처는 `leewh77777@gmail.com`이다. [공개 개인정보 처리방침](https://clyde-yoonjae.github.io/linkman/privacy/)

**수정 후 다음 빌드 순서**

1. `web/dist/`와 필요한 네이티브 코드를 수정한다. 업로드할 후보를 커밋하기 전에 두 콘솔의 마지막 빌드 번호를 확인한다. 빌드 2 이후 업로드가 없으면 iOS `CURRENT_PROJECT_VERSION`과 Android `versionCode`를 **3**으로 올린다. 1.0 출시 준비 중에는 표시 버전 `1.0`을 유지할 수 있다. iOS 설정은 `web/ios/App/App.xcodeproj/project.pbxproj`의 Debug·Release, Android 설정은 `web/android/app/build.gradle`에 있다.
2. 수정 커밋에서 `./scripts/build-main.sh all HEAD`로 개발 빌드를 만들고 2·3절을 검수한다. 통과한 전체 SHA를 기록한다. 그 커밋을 원격 `main`에 반영한 뒤 **검수 때 기록한 SHA**를 `LINKMAN_EXPECTED_COMMIT`에 설정하고 `./scripts/build-main.sh all`로 원격에서 다시 빌드·검수한다. 병합으로 SHA가 바뀌면 새 SHA로 다시 검수한다.
3. 같은 SHA로 4절의 `store-check`를 실행한다. iOS는 TestFlight 내부 그룹, Android는 Play 내부 트랙에서 설치한 버전·빌드와 실물 기능 검수 결과를 기록한다. 기존 테스트 링크를 한 개 남겨 두면 업데이트 시 저장 유실도 확인할 수 있다.
4. 공개하기로 결정한 시점에 검수한 **같은 빌드**를 스토어 심사·프로덕션 대상으로 선택한다. 검수 후 앱을 수정했으면 새 빌드 번호로 1단계부터 진행한다.

## 1. 원격 main에서 빌드

저장소 루트에서 실행한다. Node.js 24 이상과 npm이 필요하다. Android는 Java 21 이상과 프로젝트의 Android SDK가 필요하다. 이번 검증에는 JDK 24, SDK Platform 37, Build Tools 36.0.0을 사용했다. iOS는 macOS, Xcode와 설치된 iOS 시뮬레이터 런타임이 필요하다. 이 Mac에서는 다음 명령을 쓴다.

```bash
export ANDROID_HOME="$HOME/Library/Android/sdk"
export DEVELOPER_DIR=/Applications/Xcode-26.3.app/Contents/Developer
./scripts/build-main.sh all
```

한 플랫폼만 빌드할 때는 `all` 대신 `android` 또는 `ios-simulator`를 지정한다. 스크립트는 `origin/main`을 갱신하고 해당 커밋의 파일을 임시 폴더에 풀어 `npm ci`와 Capacitor 동기화를 실행한다. 작업 중인 로컬 변경은 빌드에 들어가지 않는다.

마지막 `Build complete`에 표시된 폴더를 다음 단계에서 사용한다. `commit.txt`는 전체 커밋, `SHA256SUMS`는 산출물 해시, `build.log`는 빌드 로그다. 재시도하면 새 폴더가 생긴다. 중단된 빌드는 완성된 체크섬 목록을 남기지 않는다.

병합 전 후보를 재현하려면 두 번째 인수로 로컬 커밋을 지정한다. 예를 들어 `./scripts/build-main.sh all HEAD`와 `./scripts/build-main.sh store-check HEAD`는 작업 트리의 미커밋 변경을 제외한다. 산출물의 `source.txt`에 로컬 후보 여부가 남는다. 원격 반영 후에는 검수한 SHA를 `LINKMAN_EXPECTED_COMMIT`에 넣고 두 번째 인수를 생략해 원격 main을 대조한다.

## 2. 같은 파일을 지정한 기기에서 실행

아래 명령의 입력 요청에 빌드 경로와 기기 ID를 붙여 넣는다. 시뮬레이터를 여러 개 쓸 수 있으므로 모델명 대신 UUID를 사용한다.

```bash
printf 'Build directory: '
read -r run
"$ANDROID_HOME/platform-tools/adb" devices -l
printf 'Android serial: '
read -r serial
./scripts/test-build.sh android "$run" "$serial"

xcrun simctl list devices available
printf 'iOS Simulator UUID: '
read -r simulator
./scripts/test-build.sh ios-simulator "$run" "$simulator"
```

- **Android**는 체크섬을 확인하고 APK와 테스트 APK를 설치한다. 설치한 앱의 계측 테스트 결과에 통과한 테스트가 한 개 이상 있어야 앱을 실행한다. `android-qa.*/`에 기기 정보, 계측 결과와 실행 로그가 남는다. 실물 Android는 개발자 옵션에서 USB 디버깅을 켜고 USB 연결을 승인한 뒤 같은 명령을 사용한다.
- **iOS**는 체크섬을 확인하고 지정한 시뮬레이터에 앱을 설치한 뒤 실행한다. `ios-simulator-qa.*/test.log`에 런타임, 기기와 실행 결과가 남는다. 실물 iPhone의 배포 후보 검수는 4절의 TestFlight 경로를 사용한다. 개발 중 USB로 디버그할 때는 `web/ios/App/App.xcodeproj`에서 개발 팀과 연결된 기기를 선택한다.
- **실패**하면 해당 단계에서 중단하고 로그를 보관한다. Android에서 `INSTALL_FAILED_UPDATE_INCOMPATIBLE`이 나오면 기존 설치본과 서명 키가 다른 경우다. 같은 키로 만든 빌드나 별도의 테스트 기기를 사용한다. 앱 삭제는 로컬 보관함도 지울 수 있다.

## 3. 설치한 앱에서 사용자 흐름 확인

테스트용 보관함에서 진행한다. 빌드 폴더의 해당 기기 QA 폴더에 `acceptance.md`를 두고 날짜, 커밋, 모델·OS, 실물 또는 가상 기기를 적는다. 아래 항목별로 통과·실패·미검수와 관찰 결과를 남긴다. 개인 링크와 PIN 값은 기록에서 제외한다.

| 조작 | 통과 기준 |
| --- | --- |
| 폴더에서 링크를 추가한 뒤 제목에 없는 검색 키워드로 검색 | 지정한 폴더에 저장되고 검색 결과에서 같은 링크 상세가 열린다. |
| 설정에서 글씨 크기와 목록 간격 변경 | 미리보기와 Home 목록에 반영되고 앱을 완전히 종료한 뒤에도 유지된다. |
| 개인 공간에서 일상 보기로 전환하고 앱을 종료·재실행 | 일상 공간에서 시작하고 개인 공간에 저장한 테스트 링크는 개인 공간으로 돌아가면 보인다. |
| 테스트용 PIN 설정 후 앱을 종료·재실행 | 첫 화면에서 잠기고 틀린 PIN은 거절된다. 올바른 PIN으로 보관함을 열 수 있다. |
| 네트워크를 끈 테스트 기기에서 저장·검색 후 재실행 | 방금 저장한 링크와 첨부한 내용이 다시 열린다. 테스트 후 기기 네트워크를 원래 상태로 돌린다. |

Android에서는 저장 확인 직후 프로세스 종료도 검사한다. 오프라인 테스트 기기에서 고유 키워드를 붙인 링크를 저장하고 목록에 뜨는 즉시 `"$ANDROID_HOME/platform-tools/adb" -s "$serial" shell am force-stop com.clydeyoonjae.linkman`를 실행한다. `"$ANDROID_HOME/platform-tools/adb" -s "$serial" shell am start -n com.clydeyoonjae.linkman/.MainActivity`로 다시 열고 키워드로 검색해 링크·폴더·메모가 유지되는지 확인한다. 자동화에서는 저장 확인과 종료 명령 사이에 대기를 넣지 않는다.

이 회귀 검사는 이전 패키지 `app.linkman.preview`의 커밋 `0eec6fa`에서 즉시 종료 시 링크가 유실됐기 때문에 유지한다. 현재 패키지는 `com.clydeyoonjae.linkman`이다. 새 후보마다 저장 직후 종료·재실행을 세 번 반복해 확인한다.

## 4. 스토어 배포 후보 만들기

| 단계 | 다음 단계로 넘어갈 근거 |
| --- | --- |
| 배포 주체와 앱 확인 | Play 개발자 계정과 Apple 팀, 각 스토어의 링크맨 앱 레코드, 패키지명·Bundle ID, 사용할 버전과 빌드 번호가 일치한다. |
| Release 빌드 | 같은 커밋의 AAB와 `iphoneos`용 Release 아카이브를 만들고 체크섬을 확인한다. |
| 설치 검수 | Android Release 화면이 열리고 3절의 저장 회귀 검사를 통과한다. 가상 기기와 실물 기기의 결과를 구분한다. |
| 서명 및 내부 배포 | 등록된 Android 업로드 키로 서명한 AAB 또는 해당 Apple 팀의 서명 아카이브를 지정한 내부 테스트 채널로 보낸다. |
| 전달 확인 | 테스터가 Play 또는 TestFlight에서 설치한 버전·빌드 번호를 확인한다. 설치 성공과 오프라인 저장 결과를 기록한다. |

기존 개발자 계정에서 **링크맨**을 먼저 찾는다. Play에서는 **홈 → 앱 목록**, Apple에서는 **App Store Connect → 앱 → 링크맨 → 앱 정보**에서 확인한다. 새 앱이면 배포 주체와 영구 ID를 결정하고 앱 레코드를 만든다. iOS는 **Certificates, Identifiers & Profiles → Identifiers**의 App ID와 앱 레코드의 Bundle ID를 맞춘다. Android는 첫 번들에 들어갈 패키지명이 중요하다. **사업자등록 여부, 콘솔 계정 유형, 개별 앱 등록 상태는 각각 기록한다.** [Apple 앱 레코드 생성](https://developer.apple.com/help/app-store-connect/create-an-app-record/add-a-new-app/) · [Play 앱 설정](https://support.google.com/googleplay/android-developer/answer/9859152?hl=ko)

링크맨의 배포 ID는 `com.clydeyoonjae.linkman`이다. Apple 앱 레코드의 ID는 `6848606960`, SKU는 `LINKMAN-IOS-001`이다. Google Play 최초 등록 시 무료 앱을 선택하고 계정 소유자가 개발자 프로그램 정책과 미국 수출 규정 선언을 확인한다. 릴리스 빌드 전에 원격 main의 Capacitor 설정, Android `applicationId`, iOS `PRODUCT_BUNDLE_IDENTIFIER`가 콘솔과 일치하는지 확인한다. 버전은 Android `versionName/versionCode`, iOS `MARKETING_VERSION/CURRENT_PROJECT_VERSION`에서 관리한다. 사용한 빌드 번호는 콘솔의 업로드 기록과 대조한다.

한국어 스토어 문구와 플랫폼 이미지는 `store/ko-KR/`에 둔다. 저장소 루트에서 `python3 -m http.server 54749 --bind 127.0.0.1 --directory store`로 디자인 검토 서버를 실행한다. `/research/`에서 타 앱 홍보 컷과 링크맨 홍보 컷을 비교할 수 있다. 현재 디자인은 `/promo/`에서 검토한다. App Store 검토본은 10장(1320 × 2868), Google Play 검토본은 8장(1080 × 1920)이다. 웹의 스토어 선택 탭에서 원본 ZIP을 받으면 파일명 순서대로 등록할 수 있다. 순서와 카피는 `store/promo/slides.json`을 사용한다. 각 플랫폼의 캡처는 `store/ko-KR/iphone/`과 `store/ko-KR/android/`에 둔다. 저장소 루트에서 `swift scripts/render-store-cards.swift`를 실행하면 홍보 PNG, 웹 미리보기, 두 ZIP을 다시 만든다. `/preview/`는 첫 디자인 초안이며 현재 보류 상태다. 비교 자료는 내부 검토에만 쓰고, 스토어에는 채택한 디자인과 링크맨의 실제 플랫폼별 캡처를 등록한다.

현재 디자인 원본과 렌더러는 이 Mac의 작업 폴더에 있다. 새로 클론한 경우 개인 백업 `~/.local/share/linkman/release/1.0-build2/store-workspace.tar.gz`를 사용할 수 있다. 백업 폴더에서 `shasum -a 256 -c SHA256SUMS`로 확인한 뒤 빈 임시 폴더에 풀어 필요한 파일을 복원한다.

개발 검수 폴더가 `$run`일 때 다음 명령으로 같은 커밋의 Release 빌드를 만든다. 한 플랫폼만 필요하면 `android-bundle` 또는 `ios-archive`를 지정한다.

```bash
export LINKMAN_EXPECTED_COMMIT="$(cat "$run/commit.txt")"
./scripts/build-main.sh store-check
printf 'Release build directory: '
read -r store
(cd "$store" && shasum -a 256 -c SHA256SUMS)
```

`Linkman-release.aab`는 현재 Gradle 설정에서 미서명으로 생성된다. `Linkman-unsigned.xcarchive.zip`은 서명 없이 실물 iOS용 컴파일·아카이브를 확인한 결과다. 빌드 로그와 전체 커밋은 같은 폴더에 있다.

### Android → Google Play 내부 테스트

링크맨 전용 업로드 키가 이미 있다. 이 Mac에서 아래 설정을 사용한다. 다른 환경에서는 같은 키를 안전하게 복원하고 저장소 경로를 지정한다. Play 최초 등록 후에는 **앱 무결성 → 앱 서명 → 업로드 키 인증서**에 표시되는 SHA-256과도 대조한다. [Android 앱 서명](https://developer.android.com/studio/publish/app-signing)

```bash
export BUNDLETOOL_JAR="$HOME/.local/share/linkman/tools/bundletool-all-1.18.3.jar"
export LINKMAN_PLAY_PACKAGE=com.clydeyoonjae.linkman
export LINKMAN_UPLOAD_KEYSTORE="$HOME/.config/personal/linkman/signing/play-upload.p12"
export LINKMAN_UPLOAD_ALIAS=linkman-upload
export LINKMAN_UPLOAD_SHA256=F6B1467617918C8C65CC80DCCB1A2507FBEE9FD922228C06876246113AE4CEA9
./scripts/sign-play.sh "$store"
```

서명 비밀번호는 터미널에서 입력한다. 이 Mac의 키체인 항목 이름은 `com.clydeyoonjae.linkman.play-upload`다. 새 환경의 bundletool은 같은 릴리스에서 설치할 수 있다. [Google bundletool 1.18.3](https://github.com/google/bundletool/releases/tag/1.18.3)

1. 출력의 `Signed Play bundle` 파일 경로를 `play_aab`에 담고 `./scripts/test-build.sh android-bundle "$(dirname "$play_aab")" "$serial"`을 실행한다. 스크립트가 서명본의 체크섬을 확인하고 그 번들에서 만든 APK를 설치한다. 미서명 번들의 사전 검수에는 기존대로 `"$store"`를 넘긴다.
2. 3절의 오프라인 저장·강제 종료 검사를 하고, **검수에 사용한 바로 그 `Linkman-play.aab`**를 **Play Console → 링크맨 → 테스트 및 출시 → 테스트 → 내부 테스트 → 새 버전 만들기**에 업로드한다. 패키지·버전 코드와 테스터 목록을 확인한 뒤 내부 트랙에 출시한다.
3. 테스트 참여 링크로 설치하고 기기·버전·검수 결과를 기록한다. bundletool이 만든 로컬 테스트 APK와 Google Play가 서명한 설치본은 서명자가 다를 수 있다. [Google Play 내부 테스트](https://support.google.com/googleplay/android-developer/answer/9845334?hl=ko)

### iOS → TestFlight 내부 테스트

Xcode의 **Settings → Accounts**에 링크맨 배포 팀 계정이 로그인되어 있어야 한다. 앞에서 검수한 전체 SHA와 4절의 원격 Release 빌드 폴더를 사용한다. 로컬 서명 확인만 할 때는 아래 명령의 `--upload`를 생략한다.

```bash
export LINKMAN_TEAM_ID=HGN9PV77SL
export LINKMAN_BUNDLE_ID=com.clydeyoonjae.linkman
export LINKMAN_EXPECTED_COMMIT="$(cat "$run/commit.txt")"
./scripts/export-app-store.sh "$store" --upload
```

스크립트가 IPA의 서명·배포 프로파일·번들 ID·버전·웹 리소스를 검증한다. 업로드 모드에서는 아카이브의 출처와 커밋도 확인한 뒤 **같은 아카이브**를 Xcode로 전송하고 IPA 옆에 `upload.log`를 남긴다. 업로드 결과가 불분명하면 **TestFlight → iOS 빌드 → 빌드 업로드**에서 그 번호의 처리 상태를 먼저 확인한다. [Apple 빌드 업로드](https://developer.apple.com/help/app-store-connect/manage-builds/upload-builds/)

1. **App Store Connect → 링크맨 → TestFlight → iOS 빌드**에서 처리된 버전·빌드 번호를 선택한다. 한국어 테스트 내용을 입력하고 수출 규정 질문이 표시되면 이번 빌드의 실제 구현에 맞춰 답한다.
2. 빌드의 **테스트 정보 → 그룹 추가**에서 기존 내부 그룹 **본인 iPhone 테스트**에 연결한다. 그룹의 **빌드** 탭에서 선택한 번호와 **테스트 중** 상태를 확인한다.
3. 이미 설치한 테스터는 iPhone의 **TestFlight → 링크맨 → 업데이트**에서 새 번호를 확인한다. 처음 참여하는 테스터만 새 초대가 필요하다. 초대가 필요하면 가장 최근 메일을 아이폰에서 직접 열고, 설치 여부는 기기에서 확인한다. 메일 발송 응답과 실물 설치 결과는 별도로 기록한다. [Apple 내부 테스터](https://developer.apple.com/help/app-store-connect/test-a-beta-version/add-internal-testers/)

### 정식 공개 출시

공개 직전에는 Play 내부 테스트와 TestFlight에서 설치한 버전과 빌드 번호를 다시 대조한다. Android와 iPhone에서 각각 링크 추가·폴더 이동·키워드 검색·사진과 메모 확인·PIN 잠금과 재실행을 검수한다. Android에서는 3절의 저장 직후 강제 종료를 반복한다. 날짜, 커밋, 기기와 OS, 설치 채널, 버전·빌드 번호, 항목별 결과를 후보 폴더의 검수 기록에 남긴다. 저장 유실이나 잠금 전 개인 자료 노출이 있으면 수정한 빌드로 다시 검수한다. 내부 테스트를 통과한 동일 버전 코드의 AAB를 Play 프로덕션에 승격하고, Apple 심사에는 TestFlight에서 확인한 동일 빌드를 선택한다.

내부 테스트가 끝나면 두 콘솔에서 스토어 이름·설명·스크린샷·지원 및 개인정보처리방침 URL, 데이터 수집·공유 고지, 연령·콘텐츠 등급, 심사 연락처, 가격·지역, 계정별 정책 작업을 확인한다. Google Play 개인 계정은 콘솔에 표시되는 프로덕션 액세스 조건도 확인한다. 해당 앱의 심사 및 출시 상태와 실제 스토어 설치까지 기록한다. 내부 테스트 성공 여부와 공개 출시 여부를 각각 남긴다.

## 5. 선택 사항 · GitHub로 테스트 APK 전달

이 GitHub 저장소는 공개 저장소다. APK 공개를 선택한 경우 `$run`은 Android 테스트를 마친 폴더로 둔다. 같은 폴더에 `release-notes.md`를 작성해 커밋, 기기와 OS, 통과·미검수 항목, 알려진 문제를 적고 **외부에 공개할 내용**을 확인한다. 저장소 쓰기 권한이 있는 계정으로 `gh auth login --hostname github.com`을 실행한다. 다음 절차는 선택한 커밋에 사전 릴리스를 만들고 다운로드까지 검사한다.

```bash
(
  set -eu
  repo=clyde-yoonjae/linkman
  commit=$(cat "$run/commit.txt")
  tag="preview-$commit"
  (cd "$run" && shasum -a 256 -c SHA256SUMS)
  existing=$(git ls-remote --tags origin "refs/tags/$tag")
  if [ -n "$existing" ]; then
    test "$(gh api "repos/$repo/commits/$tag" --jq .sha)" = "$commit"
  fi
  gh release create "$tag" "$run/Linkman-debug.apk" --repo "$repo" \
    --target "$commit" --prerelease --latest=false \
    --title "링크맨 테스트 빌드 ${commit:0:12}" --notes-file "$run/release-notes.md"
  test "$(gh api "repos/$repo/commits/$tag" --jq .sha)" = "$commit"
  download=$(mktemp -d)
  gh release download "$tag" --repo "$repo" --pattern Linkman-debug.apk --dir "$download"
  cmp "$run/Linkman-debug.apk" "$download/Linkman-debug.apk"
  gh release view "$tag" --repo "$repo" --json url,assets --jq '{url, assets: [.assets[].url]}'
)
```

게시 요청이 끊기거나 태그가 이미 있으면 `gh release view "$tag" --repo "$repo"`로 상태부터 확인한다. 릴리스와 파일이 있으면 커밋·다운로드 검증만 다시 실행한다. 태그가 다른 커밋을 가리키거나 파일이 다르면 게시 완료로 처리하지 않는다.
