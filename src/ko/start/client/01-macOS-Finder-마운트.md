---
layout: docs
title: "3.1 macOS Finder 마운트 & 홈 폴더 링크"
---

# 3.1 macOS Finder 좌측 사이드바 마운트 & 홈 폴더 링크

`JinyDrive.app`은 Apple 공식 **`NSFileProviderReplicatedExtension`** (`JinyDriveFileProvider.appex`)을 내장한 Universal Binary(`arm64` + `x86_64`)입니다. 별도의 커널 확장(kext)이나 FUSE 드라이버 없이 macOS Finder에 네이티브 통합됩니다.

<section class="jd-doc-section" markdown="1">

## 1. 최초 1회 Finder 확장 활성화

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/screenshots/ko/cli_12_dashboard_empty.webp' | relative_url }}" alt="macOS Finder 좌측 위치 사이드바 파일 제공업체 확장 활성화" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

`/Applications/JinyDrive.app`을 처음 설치하고 서버와 페어링하면 Finder 사이드바에 도메인이 등록됩니다. 만약 Finder 좌측 `위치`에 표시되지 않는다면 macOS 시스템 설정에서 파일 제공업체 확장을 1회 활성화해 주세요.

1. **`시스템 설정` → `일반` → `로그인 항목 및 확장 프로그램` → `파일 제공업체`**로 이동합니다.
2. **`JinyDrive`** 스위치를 켭니다.
3. JinyDrive 대시보드에서 **`Finder 활성화`** 버튼을 누르면 해당 설정 화면으로 바로 이동할 수 있습니다.

> **암호화 마이그레이션(`.jinydrive-handoff`) & 자동 연결 이전:** 새 Mac으로 교체하거나 개발/스토어 버전을 전환할 때, `캐시 및 설정 → 연결 정보 내보내기`로 **PBKDF2-HMAC-SHA256(600,000회) + AES-256-GCM** 암호화된 `.jinydrive-handoff` 파일을 저장해 새 기기에서 더블클릭하면 Ed25519 신원·서버 목록·TLS 핀·오프라인 핀 정책이 재페어링 없이 그대로 복원됩니다.

</div>

</section>

<section class="jd-doc-section" markdown="1">

## 2. Finder 좌측 `위치` 마운트 & `~/JinyDrive` 홈 폴더 링크

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/screenshots/ko/cli_01_dashboard.webp' | relative_url }}" alt="Finder 좌측 위치 마운트와 OneDrive 방식 ~/JinyDrive 홈 폴더 링크" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

Finder 좌측 사이드바 마운트와 함께 사용자 홈 폴더에 `~/JinyDrive`를 자동 구성해 Finder·터미널·IDE 어디서나 일관된 경로로 작업할 수 있습니다.

</div>

<article class="jd-doc-article" markdown="1">

### Finder 좌측 `위치` 사이드바

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/cli_02_files.webp' | relative_url }}" alt="Finder 좌측 위치에 마운트된 JinyDrive 클라우드 드라이브" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

- **통합 Finder 도메인 (`JinyDrive > 서버 이름 > 공유 폴더 > 하위 폴더`):** 서버 페어링이 완료되면 Finder 좌측 **`위치`**에 단일 통합 **`JinyDrive`** 드라이브가 마운트되고, 그 하위에 연결된 모든 서버와 공유 폴더가 Windows 탐색기와 1:1 동일한 계층으로 정렬됩니다.
- Finder에서 새 폴더 생성, 파일 복사·드래그·편집·이름 변경·이동·삭제 및 **macOS 패키지(`.pages`, `.key`, `.numbers`, `.rtfd`)** 작업을 수행하면 서버 원본 폴더에 실시간 양방향 동기화됩니다.
- 클라우드 전용(플레이스홀더) 파일에는 구름 아이콘이 표시되며, 더블클릭하거나 미리보기(Quick Look)를 열면 1MB 청크 SHA-256 검증을 거쳐 즉시 스트리밍 다운로드됩니다.

</div>
</div>

</article>

<article class="jd-doc-article" markdown="1">

### OneDrive 방식 홈 폴더 (`~/JinyDrive`) & 연결 해제 시 작업 파일 보존

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/cli_13_dashboard_paused_update.webp' | relative_url }}" alt="~/JinyDrive 홈 폴더 링크와 연결 해제 시 작업 파일 안전 보존" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

`~/Library/CloudStorage/JinyDrive-...`처럼 긴 시스템 경로 대신, OneDrive의 `~/OneDrive`와 동일하게 사용자 홈 폴더에 통합 **`~/JinyDrive`** 루트 링크가 자동 구성됩니다.

- **서버 연결 & 실시간 별칭 변경 (`SERVER_RENAMED`):** 연결된 서버는 `~/JinyDrive/<서버이름>/<공유폴더>` 경로로 바로 열리며, 서버에서 가상 별칭을 변경해도 통합 루트 심볼릭 링크가 깨지지 않고 `<서버이름>` 폴더명만 즉시 갱신됩니다.
- **서버 연결 해제 시 안전 보존:** 연결을 해제해도 로컬에 다운로드·수정하던 파일이 `~/JinyDrive` 일반 로컬 폴더에 원래 구조 그대로 안전 보존됩니다(*원격 `REVOKED` 회수 시에는 보안 정책상 자동 삭제*).
- **서버 재연결 시 안전 공존:** `~/JinyDrive`에 보존된 로컬 파일이 남아 있으면 절대 덮어쓰지 않고 안전하게 공존합니다.

</div>
</div>

</article>

</section>

<section class="jd-doc-section" markdown="1">

## 3. Finder 우클릭(컨텍스트 메뉴) 오프라인 · 공간 관리

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/screenshots/ko/cli_15_files_custom_pin_sheet.webp' | relative_url }}" alt="Finder 우클릭 컨텍스트 메뉴 — 항상 유지, 일정 기간 유지, 클라우드 전환" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

Finder에서 JinyDrive 내 파일, 폴더 또는 공유 폴더를 **마우스 오른쪽 버튼(우클릭)**하면 JinyDrive 전용 동작 3가지가 표시됩니다.

- **항상 이 기기에 유지**: 선택한 파일·폴더(하위 항목 전체 포함)를 무기한 오프라인 보관 대상으로 고정하고 로컬에 다운로드·동기화합니다.
- **일정 기간 이 기기에 유지 (자동 클라우드 전환)**: `캐시 및 설정`에서 지정한 기본 기간(기본 **7일**, 24시간/7일/30일/90일 변경 가능) 동안 로컬에 유지한 뒤, 기간이 만료되면 자동으로 클라우드 전용으로 전환해 디스크 공간을 확보합니다.
- **클라우드 전용으로 전환 (공간 확보)**: 오프라인 유지를 해제하고 로컬 복사본을 비워 클라우드 플레이스홀더로 복귀시킵니다. 서버 원본은 그대로 보존됩니다.

> **상세 기간 지정:** 특정 파일이나 폴더에 `24시간 / 7일 / 30일 / 90일` 외에 원하는 일수(`1~365일`)나 정확한 만료 날짜·시각을 지정하고 싶다면 `JinyDrive.app` 내 파일 브라우저에서 우클릭 → **`이 기기에 유지 (기간 선택)`**을 사용하세요. 자세한 내용은 [3.3 오프라인 유지(기간 지정) · 로컬 캐시 · 충돌 해결 센터](./03-오프라인핀-캐시-충돌해결.md)를 참고하세요.

</div>

</section>

<section class="jd-doc-section" markdown="1">

## 4. 앱 내 대시보드 · 파일 브라우저 · 상단 메뉴바

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/screenshots/ko/cli_16_files_new_folder_sheet.webp' | relative_url }}" alt="JinyDrive macOS 앱 내 대시보드, 파일 브라우저 및 상단 메뉴바" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

Finder 통합과 더불어 전용 대시보드와 상단 메뉴바를 통해 연결 상태, 응답 지연, 서버 고속 검색, 교차 복사를 실시간으로 제어할 수 있습니다.

</div>

<article class="jd-doc-article" markdown="1">

### 대시보드 (실시간 연결 모니터링)

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/cli_17_files_new_file_sheet.webp' | relative_url }}" alt="실시간 LAN 경로, TLS Pinning 및 응답 지연 모니터링" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

- **연결 상태 배지:** 연결됨 / 동기화 중 / 일시정지 / 오프라인 상태와 **`LAN ⚡`** 경로, **`TLS Pinning`** 보안 상태, 응답 지연(`ms`)을 실시간 표시합니다.
- **빠른 제어 버튼:** 서버별 **`연결 확인`**, **`일시정지 / 재개`**, **`Finder`**(바로 열기), **`Finder 마운트`**를 제공합니다.
- **동일 네트워크 자동 탐색 카드:** Bonjour(`_jinydrive._udp`) 및 UDP LAN 비콘(`239.255.77.77:24861`)으로 발견된 미연결 서버를 바로 확인하고 페어링할 수 있습니다.

</div>
</div>

</article>

<article class="jd-doc-article" markdown="1">

### 앱 내 파일 브라우저

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/cli_18_files_rename_sheet.webp' | relative_url }}" alt="공유 폴더 상태 캡슐 및 앱 내 파일 브라우저" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

- **공유 폴더 상단 상태 캡슐:** 현재 공유 폴더가 `클라우드 전용`, `항상 유지`, `유지 · N일 남음`, `동기화 중` 중 어떤 상태인지 표시하며, 클릭해서 공유 폴더 전체의 유지 기간을 즉시 변경할 수 있습니다.
- **직관적인 파일 관리:** Finder에서 파일·폴더 드래그 앤 드롭 업로드, 폴더 간 드래그 이동, 새 파일/새 폴더 생성, 이름 변경, 우클릭 **`다른 서버로 복사`**, 서버 FTS5 고속 검색을 지원합니다.

</div>
</div>

</article>

<article class="jd-doc-article" markdown="1">

### 상단 메뉴바 실시간 상태 아이콘

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/cli_19_files_move_sheet.webp' | relative_url }}" alt="macOS 상단 메뉴바 4색 상태 아이콘 및 원클릭 제어" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

- **초록:** 모든 서버 정상 연결 및 최신 상태
- **파랑:** 파일 동기화 또는 청크 전송 진행 중
- **주황:** 충돌 항목 발생 또는 일부 서버 오프라인 주의
- **회색:** 등록된 연결 없음
- 메뉴바 팝오버에서 연결된 각 서버의 **`Finder`** 열기, **`지금 전체 동기화`**, **`캐시 비우기`**를 원클릭 실행할 수 있습니다.

</div>
</div>

</article>

</section>

<section class="jd-doc-section" markdown="1">

## 5. 미연결(고아) 드라이브 안전 정리 & App Group 구조

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/screenshots/ko/cli_24_settings_bottom.webp' | relative_url }}" alt="고아 Finder 드라이브 안전 정리 및 App Group 공유 저장소" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

앱 재설치나 서버 초기화 이후에도 미동기화 로컬 수정본을 유실하지 않고 안전하게 정리하며, 메인 앱과 Finder 확장이 설정을 실시간으로 공유합니다.

</div>

<article class="jd-doc-article" markdown="1">

### 미연결(고아) Finder 드라이브 안전 정리

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/visuals/2d/2d_orphan_drive_cleanup.jpg' | relative_url }}" alt="미동기화 파일 백업 후 고아 Finder 드라이브 안전 제거" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

- 대시보드 상단 알림 배너 또는 **`캐시 및 설정 → Finder 사이드바 통합 → 연결되지 않은 Finder 드라이브`**에서 미연결 도메인 목록을 자동 감지합니다.
- **`미동기화 파일 백업 후 안전 제거`**를 선택하면 아직 서버에 올라가지 않은 로컬 수정 파일이 있을 경우 macOS가 별도 백업 폴더에 자동 보관한 뒤 안전하게 도메인을 제거합니다.

</div>
</div>

</article>

<article class="jd-doc-article" markdown="1">

### App Group 공유 저장소 구조

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/visuals/2d/2d_app_group_wal.jpg' | relative_url }}" alt="Apple App Group SQLite WAL 실시간 상태 공유" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

- `JinyDrive.app`과 `JinyDriveFileProvider.appex`는 별도 프로세스로 동작하며, Apple App Group 컨테이너(`7837Y59K5X.group.com.jinydrive.shared`) 내부의 SQLite WAL DB(`client_cache.sqlite`, `sqlite3_busy_timeout(5000)`)와 설정 파일(`client_settings.json`)을 실시간 공유합니다.
- 앱에서 변경한 유지 기간이나 기본 설정이 Finder 확장에 즉시 반영됩니다.

</div>
</div>

</article>

</section>
