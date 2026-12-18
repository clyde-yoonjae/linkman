# 링크맨 배포

새 세션은 [배포 문서의 현재 상태와 수정 순서](docs/release.md#다음-세션에서-이어가기)에서 시작한다. 기존 테스터에게 수정본을 전달할 때는 같은 TestFlight 내부 그룹에 다음 빌드를 연결하고 iPhone에서 업데이트를 확인한다.

링크맨 빌드·실행 테스트·배포 요청은 `docs/release.md`를 따른다. `scripts/build-main.sh`로 원격 `main`의 커밋을 고정하고, `scripts/test-build.sh`에는 같은 빌드 폴더와 테스트 기기 ID를 전달한다. 보고할 때 커밋, 설치 파일, 기기와 OS, 실물 또는 가상 기기 여부, 확인한 동작, 배포 채널과 게시 상태를 함께 적는다.

배포 채널을 처음 정할 때는 대상과 공개 범위를 사용자와 합의한다. APK를 직접 게시했으면 내려받은 파일을 테스트한 파일과 대조한다.

스토어 배포 요청에는 검수한 커밋을 `LINKMAN_EXPECTED_COMMIT`으로 지정해 `scripts/build-main.sh store-check`를 실행한다. Google Play는 링크맨 패키지명과 업로드 인증서 지문을 확인해 `scripts/sign-play.sh`로 서명한다. iOS는 확인된 Apple 팀과 Bundle ID로 `scripts/export-app-store.sh`에서 IPA를 내보내거나 `ios-distribution` 아카이브를 만든다. 스토어가 서명하거나 변환한 앱은 콘솔의 버전·빌드 번호와 테스터 설치 결과로 대조한다.
