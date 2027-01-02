# JinyDrive Website (`drive.jiny.app`)

**JinyDrive 공식 제품 소개·가격 정책·사용자 매뉴얼·다운로드 센터·자동 업데이트 매니페스트(`/version.json`)를 제공하는 Jekyll 정적 웹사이트 저장소입니다.**  
GitHub Pages (`docs/` 디렉터리 퍼블리시)로 배포되며, **7개 국어**(한국어 · English · 日本語 · 简体中文 · Deutsch · Français · Español) 자동 언어 감지 및 다국어 전환을 지원합니다.

---

## 주요 구성

- **다국어 홍보·매뉴얼 사이트 (7개 국어)**:
  - 브라우저 언어 자동 감지 (`/` → 영문 기본, 한국어 브라우저 시 `/ko/` 등 자동 이동)
  - 홈, 주요 기능, 서버 운영, 클라이언트, 가격 정책(전체 / 서버 전용 / 클라이언트 전용 / 평생 라이선스), 사용자 매뉴얼, 업데이트 노트, 다운로드 센터
- **다운로드 센터 & 독립 설치판 호스팅**:
  - `src/_data/stores.yml`에서 macOS(`arm64`/`x86_64`) · Windows(`x64`/`ARM64`) 다운로드 경로·파일명·용량·`download_base`(기본 GitHub Pages, 추후 Cloudflare R2 전환 가능)를 중앙 관리
  - `src/downloads/macos/`에 Server/Client macOS 독립 설치판 `.dmg` 4종 및 `SHA256SUMS.txt` 보관 → 빌드 시 `docs/downloads/macos/`로 배포
- **중앙 업데이트 매니페스트 (`/version.json`)**:
  - `src/_data/release_manifest.yml` + `src/_data/stores.yml`을 조합하여 `docs/version.json` 자동 생성
  - macOS / Windows Server·Client 앱이 실행 시 `https://drive.jiny.app/version.json`을 조회해 최신 버전을 비교하고 사이드바 업그레이드 배너를 표시

---

## 요구 사양

- Ruby 3.x (macOS Homebrew Ruby 권장: `/opt/homebrew/opt/ruby/bin`)
- Bundler (`gem install bundler`)

```bash
# 최초 1회 의존성 설치
bundle install
```

---

## 로컬 실행 (핫 리로드 개발 서버)

```bash
# 4001 포트에서 LiveReload 서버 실행
/opt/homebrew/opt/ruby/bin/bundle exec jekyll serve \
  --livereload --livereload-port 35731 \
  --host 127.0.0.1 --port 4001
```

실행 후 브라우저에서 확인:
- 한국어 홈: `http://127.0.0.1:4001/ko/`
- 한국어 다운로드 센터: `http://127.0.0.1:4001/ko/download.html`
- 영문 다운로드 센터: `http://127.0.0.1:4001/download.html`
- 업데이트 매니페스트 JSON: `http://127.0.0.1:4001/version.json`

---

## 프로덕션 빌드 방법

GitHub Pages는 `_config.yml` 설정(`source: src`, `destination: docs`)에 따라 `docs/` 폴더를 서빙합니다. 콘텐츠나 설치 파일을 수정한 뒤 반드시 프로덕션 빌드를 실행하세요.

```bash
JEKYLL_ENV=production /opt/homebrew/opt/ruby/bin/bundle exec jekyll build
```

---

## 검증 및 테스트 방법

### 1. `docs/version.json` JSON 유효성 및 다운로드 링크 확인
```bash
# JSON 문법 검증
python3 -m json.tool docs/version.json > /dev/null && echo "OK: valid JSON"

# 로컬 서버(4001) 주요 페이지 및 4종 macOS DMG HTTP 200 응답 검증
for p in \
  "/ko/download.html" \
  "/download.html" \
  "/jp/download.html" \
  "/zh/download.html" \
  "/de/download.html" \
  "/fr/download.html" \
  "/es/download.html" \
  "/version.json" \
  "/downloads/macos/JinyDriveServer-1.0.0-Standalone-arm64.dmg" \
  "/downloads/macos/JinyDriveServer-1.0.0-Standalone-x86_64.dmg" \
  "/downloads/macos/JinyDrive-1.0.0-Standalone-arm64.dmg" \
  "/downloads/macos/JinyDrive-1.0.0-Standalone-x86_64.dmg" \
  "/downloads/macos/SHA256SUMS.txt"; do
  code=$(curl -s -o /dev/null -w "%{http_code}" "http://127.0.0.1:4001${p}")
  echo "HTTP ${code}  ${p}"
done
```

### 2. 새 앱 버전 릴리스 업데이트 절차
1. 새로 빌드한 macOS `.dmg`(또는 Windows `.exe`)를 `src/downloads/macos/`(또는 `src/downloads/windows/`)에 복사하고 `SHA256SUMS.txt`를 갱신합니다.
2. `src/_data/stores.yml`(파일명·용량·버전)과 `src/_data/release_manifest.yml`(버전·빌드 번호·릴리스 노트)을 수정합니다.
3. `JEKYLL_ENV=production bundle exec jekyll build`를 실행해 `docs/`를 재생성합니다.
4. `git add -A && git commit && git push origin master`로 배포하면 GitHub Pages(`https://drive.jiny.app`)와 `/version.json`이 즉시 갱신됩니다.

---

## 프로젝트 구조

```text
JinyDrive_www/
├── _config.yml                            # Jekyll 설정 (source: src, destination: docs, url: https://drive.jiny.app)
├── CNAME                                  # 커스텀 도메인 (drive.jiny.app)
├── Gemfile / Gemfile.lock                 # Jekyll 및 플러그인 의존성
├── src/                                   # 사이트 원본 소스
│   ├── version.json                       # /version.json Liquid 템플릿
│   ├── _data/
│   │   ├── stores.yml                     # 스토어 URL 및 Standalone 다운로드 중앙 설정
│   │   ├── release_manifest.yml           # 제품/OS/채널별 최신 버전·빌드·릴리스 노트
│   │   ├── i18n.yml / intl_*.yml          # 7개 국어 UI 및 콘텐츠 데이터
│   │   └── changelog.yml / footer.yml     # 변경 이력 및 푸터(패밀리 사이트 포함)
│   ├── _includes/
│   │   ├── download_page.html             # 한국어 다운로드 센터
│   │   ├── intl_page.html                 # 6개 외국어 페이지 렌더러
│   │   └── macos_standalone_downloads.html # 7개 국어 공통 macOS DMG 직접 다운로드 컴포넌트
│   ├── downloads/macos/                   # Server/Client macOS arm64·x86_64 DMG + SHA256SUMS.txt
│   └── ko/, jp/, zh/, de/, fr/, es/       # 다국어 페이지 진입점
└── docs/                                  # Jekyll 프로덕션 빌드 출력물 (GitHub Pages 배포 루트)
```
