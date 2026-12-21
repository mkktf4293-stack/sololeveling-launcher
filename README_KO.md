# 나혼자만레벨업 런처

`sololeveling.mcv.kr` 서버 전용 마인크래프트 런처예요. [Helios Launcher](https://github.com/dscalzi/HeliosLauncher)(MIT 라이선스)를 바탕으로 만들었어요.

- 이름, 아이콘, 로고, 배경화면, 환영 문구를 나혼자만레벨업용으로 바꿨어요
- 화면 문구를 한국어로 번역했어요 (`app/assets/lang/ko_KR.toml`)
- 데이터 폴더: Windows는 `%APPDATA%\SoloLevelingLauncher`, macOS는 `~/Library/Application Support/SoloLevelingLauncher`
- 서버: Minecraft 1.12.2 + Forge 14.23.5.2864, Java 8 (플레이어 PC에 자바가 없으면 런처가 알아서 설치해요)

---

## 1단계. 모드 배포 저장소

모드와 서버 정보는 별도 저장소 `sololeveling-launcher-files`에서 관리해요 (그쪽 README 참고).
이 저장소를 GitHub에서 빌드하면 `YOUR_GITHUB_ID`가 저장소 주인 아이디로 자동으로 바뀌어서, 런처가 `https://아이디.github.io/sololeveling-launcher-files/distribution.json`을 읽어요.

## 2단계. 런처 설치 파일(.exe) 만들기

**방법 A: GitHub에서 자동으로 빌드하기 (추천, PC에 아무것도 설치하지 않아도 돼요)**
1. GitHub에 새 저장소 `sololeveling-launcher`를 만들고 이 폴더 전체를 올려요
2. 저장소의 **Actions** 탭에 들어가면 빌드가 자동으로 시작돼요. 직접 돌리려면 Build → Run workflow를 눌러요
3. 빌드가 끝나면(약 5~10분) 실행 결과 페이지 아래쪽 **Artifacts**에서 `installer-windows-latest`를 받아요. 안에 `SoloLeveling-Launcher-setup-1.0.0.exe`가 들어 있어요

**방법 B: 내 PC에서 빌드하기**
1. [Node.js 22](https://nodejs.org/)를 설치해요
2. 이 폴더에서 아래 명령을 실행해요
   ```
   npm install
   npm start          # 런처 실행해보기
   npm run dist:win   # Windows 설치 파일 만들기 → dist 폴더에 생겨요
   ```

## 꾸미기

| 바꾸고 싶은 것 | 파일 |
|---|---|
| 환영 문구, 디스코드·유튜브 링크 | `app/assets/lang/_custom.toml` |
| 버튼 등 화면 문구 | `app/assets/lang/ko_KR.toml` |
| 로고 | `app/assets/images/SealCircle.png`, `LoadingSeal.png`, `build/icon.png` |
| 로딩 회전 글자 | `app/assets/images/LoadingText.png` |
| 배경 슬라이드쇼 (8초마다 전환) | `app/assets/images/backgrounds/` 안의 jpg·png·webp·gif 전부 (1920×1080 권장), 속도는 `app/assets/js/scripts/slideshow.js` |
| 서버 이름, 주소, 램, Forge 버전, 모드 | `sololeveling-launcher-files` 저장소 |

## 런처 업데이트 배포

`package.json`의 `version`을 올리고(예: 1.0.1) GitHub에 올린 뒤, 만들어진 Release를 Publish하면 플레이어 런처가 자동으로 업데이트돼요. `dev-app-update.yml`과 `package.json`의 `YOUR_GITHUB_ID`도 바꿔두세요.

## 참고

- 로그인은 Microsoft 계정만 지원돼요 (정품 계정 필요)
- 기본 Microsoft 로그인 앱 ID는 Helios 것을 그대로 써요. 자체 앱 ID가 필요하면 `docs/MicrosoftAuth.md`를 참고해서 `app/assets/js/ipcconstants.js`의 `AZURE_CLIENT_ID`를 바꿔요
- 원본 라이선스(`LICENSE.txt`, MIT)는 지우지 말고 그대로 두세요
