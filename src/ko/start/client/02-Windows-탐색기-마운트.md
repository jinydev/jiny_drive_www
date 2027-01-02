---
layout: docs
title: "3.2 Windows 파일 탐색기 Cloud Files 마운트"
---

# 3.2 Windows 파일 탐색기 Cloud Files 마운트

Windows용 **JinyDrive Client (Microsoft Store MSIX · 독립 설치판 `Setup.exe` 모두 지원)**는 Microsoft OneDrive와 동일한 Windows 10/11 공식 **Cloud Files API (`cldapi.dll`)**를 사용해 별도의 커널 드라이버 없이 파일 탐색기에 네이티브 통합됩니다.

<section class="jd-doc-section" markdown="1">

## 1. Store MSIX · 독립 설치판(`.exe`) 모두 완벽 탐색기 통합

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/visuals/2d/2d_windows_server.jpg' | relative_url }}" alt="Windows Microsoft Store MSIX 및 독립 설치판 EXE 모두 Cloud Files 탐색기 마운트 지원" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

Microsoft Store(MSIX)는 `StorageProviderSyncRootManager`로, 직접 다운로드하는 독립 설치판(`Setup.exe`)은 언패키지 **`CfRegisterSyncRoot`** + 비관리자 `HKCU` Shell Namespace 확장으로 동작해 **두 배포판 모두 동일한 탐색기 드라이브·우클릭 메뉴·기간 지정 오프라인 핀**을 제공합니다.

</div>

<article class="jd-doc-article" markdown="1">

### 탐색기 OneDrive 바로 아래 통합 등록 (`%USERPROFILE%\JinyDrive`)

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/cli_01_dashboard.webp' | relative_url }}" alt="Windows 파일 탐색기 좌측 OneDrive 바로 아래 통합 JinyDrive 마운트" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

- **통합 3단계 계층 (`JinyDrive > 서버 이름 > 공유 폴더 > 하위 폴더`):** 탐색기 좌측 창에서 **OneDrive 바로 아래**(`SortOrderIndex = 0x43`, 관리자 권한 불필요)에 단일 **`JinyDrive`** 항목이 등록되며, 하위에 각 서버(`%USERPROFILE%\JinyDrive\<서버이름>\<공유폴더>`)가 macOS Finder와 1:1 동일한 구조로 표시됩니다.
- **실시간 가상 별칭 & 공유 폴더 이름 변경 반영:** 서버 별칭이나 공유 폴더 이름이 바뀌면(`SERVER_RENAMED`) 중복 폴더를 만들지 않고 로컬 동기화 루트·스냅샷 경로를 안전하게 자동 이전합니다.
- **표준 Windows 경로 호환:** Microsoft Office, Adobe Creative Cloud, VS Code, PowerShell 등 모든 Windows 앱에서 일반 폴더와 동일하게 열고 저장할 수 있습니다.

</div>
</div>

</article>

<article class="jd-doc-article" markdown="1">

### 다중 서버 동시 마운트 & LAN 자동 발견

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/cli_04_multisync.webp' | relative_url }}" alt="맥1, 윈도우1, 맥2 여러 서버를 Windows 탐색기에 동시 마운트" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

- 집의 macOS 서버(`맥1`), 사무실 Windows 서버(`윈도우1`), 작업실 서버(`맥2`)를 한 번에 여러 대 페어링하면 탐색기 좌측에 나란히 표시됩니다.
- 동일 네트워크의 서버는 DNS-SD/mDNS(`_jinydrive._udp`)와 UDP LAN 비콘(`239.255.77.77:24861`)으로 자동 탐색되며, 원격/VLAN 환경에서는 `IP:24860` 수동 입력으로 즉시 연결합니다.

</div>
</div>

</article>

</section>

<section class="jd-doc-section" markdown="1">

## 2. 온디맨드 스트리밍 하이드레이션 & 실시간 양방향 업로드

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/visuals/2d/2d_win_cloud_hydration.jpg' | relative_url }}" alt="FETCH_DATA 온디맨드 청크 스트리밍과 FileSystemWatcher 자동 업로드" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

서버에 수 테라바이트 파일이 있어도 Windows PC의 로컬 SSD 용량을 거의 쓰지 않고, 실제로 열어보는 파일만 실시간으로 내려받아 편집하고 자동 업로드합니다.

</div>

<article class="jd-doc-article" markdown="1">

### `FETCH_DATA` 온디맨드 청크 스트리밍 & 무결성 검증

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/visuals/2d/2d_atomic_chunk_upload.jpg' | relative_url }}" alt="1MB 청크 단위 SHA-256 무결성 검증 다운로드 및 업로드" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

- **0바이트 플레이스홀더:** 탐색기 목록에 보이는 클라우드 전용 파일(구름 아이콘)은 메타데이터만 표시되어 로컬 SSD 공간을 차지하지 않습니다.
- **1MB 청크 스트리밍 + SHA-256 검증:** 파일을 더블클릭하거나 앱에서 열면 Windows Cloud Filter(`FETCH_DATA`) 콜백이 동작해 **1MB 청크 단위 SHA-256 무결성 검증**을 거치며 초고속 QUIC + TLS 1.3으로 즉시 내려받습니다.

</div>
</div>

</article>

<article class="jd-doc-article" markdown="1">

### `FileSystemWatcher` 로컬 변경 감지 & 실시간 Push 반영

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/visuals/2d/2d_fsevents_realtime_watch.jpg' | relative_url }}" alt="로컬 파일 수정 자동 업로드 및 서버 변경 실시간 반영" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

- **자동 양방향 업로드:** 탐색기에서 새 폴더 생성, 파일 복사·드래그·편집·이름 변경·삭제를 수행하면 `FileSystemWatcher`가 변경을 감지해 서버에 자동 업로드합니다.
- **서버 변경 실시간 반영:** 다른 기기(Mac, iPhone 등)에서 파일을 수정하거나 추가하면 `WatchChanges` 실시간 푸시를 통해 Windows 파일 탐색기 목록이 즉시 최신 상태로 갱신됩니다.

</div>
</div>

</article>

</section>

<section class="jd-doc-section" markdown="1">

## 3. 오프라인 유지 · 공간 확보 · 안전한 연결 해제 & 크로스 OS 호환

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/screenshots/ko/cli_02_files.webp' | relative_url }}" alt="Windows 탐색기 우클릭 오프라인 유지 및 공간 확보" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

Windows 탐색기 우클릭 메뉴에서 오프라인 보관과 공간 확보를 바로 제어하며, 연결 해제나 원격 회수 시에도 깔끔하게 정리됩니다.

</div>

<article class="jd-doc-article" markdown="1">

### 연결 해제 (`UnpairDevice`) & 원격 회수 (`REVOKED`) 정리

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/visuals/2d/2d_unpair_local_keep.jpg' | relative_url }}" alt="UnpairDevice 정상 해제 및 REVOKED 원격 회수 시 Sync Root 자동 정리" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

- **탐색기 우클릭 계층 컨텍스트 메뉴 (MSIX · 독립형 EXE 모두):** `%USERPROFILE%\JinyDrive` 내부 파일·폴더 우클릭 시 AQS 필터로 범위가 격리된 전용 **`JinyDrive`** 하위 메뉴가 표시되어 **`항상 이 기기에 유지`**, **`일정 기간 유지(24시간·7일·30일·90일)`**, **`클라우드 전용으로 전환(공간 확보)`**, **`지금 동기화`**를 원클릭 실행할 수 있습니다(15초 주기 만료 스위퍼 자동 공간 회수).
- **안전 연결 해제 로컬 보존 vs 원격 `REVOKED` 삭제:** 사용자가 직접 연결을 해제(`UnpairDevice`)하면 Sync Root만 해제되고 **로컬에 다운로드·수정하던 파일은 `%USERPROFILE%\JinyDrive`에 그대로 안전 보존**됩니다(다른 활성 서버의 Sync Root 폴더는 `.jinydrive_syncroot` 마커 및 CfApi `SyncRootIdentity` 검증으로 절대 침범하지 않음). 반면 서버 관리자가 분실 기기를 원격 회수(`REVOKED`)하면 보안 정책에 따라 Sync Root와 로컬 캐시를 즉시 삭제합니다.
- **암호화 마이그레이션 (`.jinydrive-handoff`):** `캐시 및 설정`에서 암호화된 `.jinydrive-handoff` 파일(PBKDF2-SHA256 600,000회 + AES-256-GCM, 16 MiB 스트림 제한)로 내보내면 새 PC나 MSIX↔독립형 전환 시 재페어링 없이 모든 서버 연결을 복원합니다.

</div>
</div>

</article>

<article class="jd-doc-article" markdown="1">

### macOS ↔ Windows 크로스 플랫폼 파일명 · 한글 자동 보정

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/visuals/2d/2d_nfc_unicode_filter.jpg' | relative_url }}" alt="macOS NFD와 Windows NFC 한글 정규화 및 잡파일 필터링" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

- **한글 자모 분리(NFC) 통일:** macOS에서 만든 한글 파일명을 Windows 탐색기에서 열어도 자모가 분리되거나 중복 파일이 생기지 않도록 NFC 정규화를 적용합니다.
- **OS 잡파일 & 예약 문자 자동 보호:** `desktop.ini`, `Thumbs.db`, `~$*`, `.DS_Store` 같은 시스템 잡파일 동기화를 자동 제외하고, Windows 금지 문자(`< > : " / \ | ? *`) 및 예약어(`CON`, `NUL` 등) 충돌을 사전 방지합니다.

</div>
</div>

</article>

</section>
