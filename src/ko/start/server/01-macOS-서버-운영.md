---
layout: docs
title: "2.1 macOS 서버 운영 (Intel · Apple Silicon)"
---

# 2.1 macOS 서버 운영 (Intel · Apple Silicon)

macOS용 **JinyDrive Server**는 `macOS 14.0+` 환경에서 외부 서드파티 의존성 없이 순수 Apple 시스템 프레임워크(`Network.framework`, `CryptoKit`, `FSEvents`, `IOKit`, `QuickLookThumbnailing`, `ServiceManagement`, `SwiftUI`)로 제작된 **Universal Binary (`arm64` + `x86_64`)** 서버입니다.

구형 Intel MacBook/Mac mini부터 최신 Apple Silicon Mac Studio까지 Rosetta 변환 없이 네이티브로 24시간 안정 가동할 수 있습니다.

<section class="jd-doc-section" markdown="1">

## 1. 아키텍처 및 핵심 기능

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/screenshots/ko/srv_01_overview.webp' | relative_url }}" alt="macOS JinyDrive Server 2프로세스 아키텍처 및 네이티브 대시보드" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

GUI 컨트롤러와 백그라운드 콘솔 데몬을 분리 설계해, 대시보드 창을 닫거나 앱을 종료해도 중단 없이 파일 서비스를 계속 제공할 수 있습니다.

</div>

<article class="jd-doc-article" markdown="1">

### 분리형 2프로세스 구조 & 백그라운드 상주

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/srv_05_console.webp' | relative_url }}" alt="분리형 GUI와 콘솔 데몬 백그라운드 상주" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

- **GUI 컨트롤러 (`JinyDriveServer.app`) + 콘솔 데몬 (`jinydrive-serverd`):** 대시보드 앱이 백그라운드 데몬을 기동한 뒤 Unix Domain Socket(`control.sock`, `0600` 권한)으로 1.5초마다 상태를 동기화합니다.
- **창을 닫아도 중단 없는 운영:** 대시보드 창을 닫아도 상단 메뉴바가 유지되며, 메뉴바에서 **`앱만 닫기 (콘솔 서버 유지)`**를 선택하면 GUI 앱이 종료된 상태에서도 데몬이 계속 파일 서비스를 제공합니다.
- **오프라인 관리 모드:** 데몬이 중지된 상태에서도 `JinyDriveServer.app`이 `settings.json`과 `jinydrive_meta.sqlite`를 직접 읽어 공유 폴더 추가/별칭 변경/해제 및 설정 저장을 즉시 수행할 수 있습니다.
- **인프로세스 임베디드 폴백:** 개발·디버그 환경에서 외부 `jinydrive-serverd` 바이너리를 찾지 못하면 GUI 프로세스 내부에 서버 엔진을 직접 구동해 동작을 보장합니다.

</div>
</div>

</article>

<article class="jd-doc-article" markdown="1">

### 전송 프로토콜 · 자동 탐색 · 무팝업 보안

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/srv_20_activity_security_filter.webp' | relative_url }}" alt="QUIC TLS 1.3 전송 및 무팝업 격리 TLS 키체인" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

- **단일 포트 `24860` 듀얼 리스너 (`QUIC_TLS + TCP_TLS`):** ALPN `jinydrive-v1`, 미인증 15초 / 인증 300초 유휴 타임아웃, 최대 **128개 동시 연결** 및 `WatchChanges` 제어 평면 우선 큐를 지원합니다.
- **3중 LAN 자동 탐색:** 설정 포트가 `0`(기본값)이면 **`24860`**을 우선 바인딩하고 점유 시 OS 동적 포트로 폴백합니다. Apple Bonjour mDNS(`_jinydrive._udp` + `_jinydrive._tcp`)와 UDP `24861` 멀티캐스트/브로드캐스트 비콘·프로브 응답기로 동일 Wi-Fi의 macOS·Windows·iOS·Android 클라이언트에 즉시 노출합니다.
- **무팝업 자가 치유 격리 TLS 키체인:** macOS 로그인 키체인을 전혀 건드리지 않고 앱 데이터 폴더(`0700`) 내부에 전용 격리 키체인(`identity/jinydrive_tls.keychain-db`, `0600`)과 순수 Swift 생성 **ECDSA P-256** X.509v3 자체 서명 인증서(10년 유효, 만료 7일 전 자동 갱신)를 보관합니다. `lockInterval = INT32_MAX`로 자동 잠금을 해제하고 60초 Keepalive를 유지하며, 원본 개인키(`jinydrive_tls_p256.key`)로 앱 업데이트·CDHash 변경 시에도 동일 지문을 유지한 채 키체인을 자가 복구합니다.

</div>
</div>

</article>

<article class="jd-doc-article" markdown="1">

### 저발열 2단계 인덱싱 · 썸네일 · 전원 보호

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/srv_14_shares_indexing.webp' | relative_url }}" alt="저발열 2단계 인덱싱, 썸네일 캐시 및 절전 방지" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

- **Phase 1 고속 BFS 스캔 + `devId:inode` 이동 추적:** `lstat`으로 트리 메타데이터를 즉시 DB에 반영해 공유 등록 직후 클라이언트에서 바로 탐색할 수 있습니다. 로컬에서 파일/폴더 이름을 바꾸거나 옮겨도 `devId:inode` 매칭으로 동일 `itemId`를 유지해 불필요한 재전송을 방지하며, `.pages`/`.key`/`.numbers`/`.xcodeproj` 등 macOS 번들 패키지는 단일 `PACKAGE` 항목으로 안전하게 보호합니다.
- **Phase 2 저발열 SHA-256 해싱:** CPU 코어 수의 절반(`1~4`개)으로 워커를 자동 스로틀링해 작은 파일부터 100개 배치 단위로 1MB 스트리밍 해싱을 수행합니다.
- **FSEvents 실시간 감시 (300ms 디바운스):** 앱 자체 쓰기 이벤트를 무시(`IgnoreSelf`)하고 에디터의 연속 저장(Safe-Save) 이벤트를 300ms 단위로 병합해 증분 인덱싱합니다.
- **고속 썸네일 캐시 & 절전 방지:** `ImageIO`/`QuickLookThumbnailing`으로 `64~1024px` JPEG 썸네일을 최대 **256MB LRU**로 캐싱하며, `IOPMAssertion` (`PreventUserIdleSystemSleep`)으로 디스플레이만 끄고 시스템과 네트워크를 깨어 있게 유지합니다.

</div>
</div>

</article>

</section>

<section class="jd-doc-section" markdown="1">

## 2. 단계별 설치 및 최초 실행 사용법

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/screenshots/ko/srv_13_shares_empty.webp' | relative_url }}" alt="macOS 서버 단계별 설치 및 외장 SSD 공유 절차" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

최초 실행부터 공유 폴더 등록, 클라이언트 페어링, 상단 메뉴바 상주 운영까지 6단계로 손쉽게 완료할 수 있습니다.

</div>

<article class="jd-doc-article" markdown="1">

### 1단계: 앱 실행 및 로컬 네트워크 권한 허용

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/visuals/2d/2d_local_network_perm.jpg' | relative_url }}" alt="macOS 로컬 네트워크 접근 권한 허용" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

1. `JinyDriveServer.app`을 실행합니다(앱 창 **`JinyDrive Server 대시보드`**와 상단 메뉴바 아이콘이 함께 열립니다).
2. 최초 실행 시 macOS가 로컬 네트워크 접근 권한을 요청하면 **`허용`**을 클릭합니다(`_jinydrive._udp` Bonjour 자동 탐색 및 LAN 연결에 필요).

</div>
</div>

</article>

<article class="jd-doc-article" markdown="1">

### 2단계: 가상 서버 별칭 · 포트 · 운영 정책 설정 (`개요` / `설정` 탭)

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/srv_12_overview_alias_sheet.webp' | relative_url }}" alt="서버 이름, 수신 포트 및 운영 정책 설정" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

1. **`개요`** 탭 상단의 **`별칭 변경`** 버튼 또는 좌측 **`설정`** 탭을 엽니다.
2. **가상 드라이브 공유 별칭(서버 이름)**에 클라이언트에서 알아보기 쉬운 고유 이름(예: `맥1`, `작업실 Mac mini`)을 입력합니다. **실제 macOS 컴퓨터 이름(호스트명)은 변경되지 않으며**, 변경 즉시 Bonjour·LAN 비콘 및 **`SERVER_RENAMED`** 실시간 푸시를 통해 연결된 모든 Mac/Windows 탐색기에 중복 폴더 없이 즉시 반영됩니다.
3. **수신 포트**는 기본값 `0`(= `24860` 자동 우선)으로 두거나, 공유기 포트포워딩·멀티 서버 구성을 위해 `1024~65535` 사이의 고정 포트를 지정합니다.
4. 필요에 따라 **로그인 시 자동 시작**, **절전 정책**, **파일 삭제 정책**, **외부 망 업로드 대역폭 제한**을 선택하고 하단 **`변경사항 저장`**을 누릅니다(*실행 중 포트 변경 시 새 포트로 자동 재시작*).

</div>
</div>

</article>

<article class="jd-doc-article" markdown="1">

### 3단계: 서버 시작 (`개요` 탭 / 좌측 하단 / 메뉴바)

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/srv_11_overview_stopped.webp' | relative_url }}" alt="QUIC TLS 1.3 서버 시작 및 LAN IP 확인" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

- **`개요`** 탭 상단의 **`실행`** 버튼(또는 좌측 하단 **`서버 시작`**, 상단 메뉴바 **`시작`**)을 클릭합니다.
- 상태 표시가 녹색으로 바뀌며 `PID`, `QUIC/TLS 1.3 (_jinydrive._udp · 포트 24860)`, `LAN IP 주소`가 표시됩니다.

</div>
</div>

</article>

<article class="jd-doc-article" markdown="1">

### 4단계: 공유 폴더 지정 (`공유 폴더` 탭)

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/srv_15_shares_rename_sheet.webp' | relative_url }}" alt="로컬 폴더 및 외장 SSD 공유 폴더 지정" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

1. **`공유 폴더`** 탭에서 우측 상단 **`공유 폴더 지정`**을 클릭합니다.
2. 로컬 폴더 또는 외장 SSD/USB 경로를 선택하고 **`공유 폴더로 추가`**를 누릅니다.
3. Security-Scoped 북마크가 저장되며 `INDEXING` → **`ONLINE`** 상태로 전환됩니다. 목록에서 **Finder 열기**, **`별칭 변경`**, **`재인덱싱`**, **공유 해제**를 언제든 수행할 수 있습니다.

</div>
</div>

</article>

<article class="jd-doc-article" markdown="1">

### 5단계: 클라이언트 페어링 및 폴더별 ACL 설정 (`연결 기기 & 권한` 탭)

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/srv_04_pairing_qr.webp' | relative_url }}" alt="QR 및 6자리 PIN 클라이언트 페어링 및 ACL 설정" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

1. **`연결 기기 & 권한`** 탭에서 **`새 기기 연결 (QR/PIN)`**을 클릭합니다.
2. 5분간 유효한 **QR 코드**와 **6자리 PIN**이 팝업으로 표시됩니다(만료 시 **`새 코드 재발급`**).
3. Mac·Windows·iOS·Android 클라이언트에서 LAN 자동 탐색된 서버를 선택해 PIN을 입력하거나 QR을 스캔해 연결을 요청합니다.
4. 사이드바 `연결 기기 & 권한` 탭에 주황색 숫자 배지가 뜨면 **`승인 대기 중인 페어링 요청`**에서 기기명과 플랫폼을 확인하고 **접속 허용 기간(`무기한`, `1시간`, `24시간`, `7일`, `30일`, `90일`, `직접 지정 1~365일`)**을 선택한 뒤 **`승인`**(또는 **`거절`**)을 누릅니다.
5. 승인된 기기 카드에서 **`허용 기간`** 메뉴로 언제든 만료 기한을 연장하거나 무기한으로 전환할 수 있으며, 아래 폴더별 선택기에서 공유 폴더마다 **`접근 차단` / `읽기 전용` / `읽기/쓰기`**를 실시간으로 조정합니다. 만료 시각이 도래하면 서버가 15초 내 자동으로 `REVOKED` 회수 및 세션을 종료합니다.

</div>
</div>

</article>

<article class="jd-doc-article" markdown="1">

### 6단계: 메뉴바 상주 및 종료 방식 선택

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/srv_09_menubar.webp' | relative_url }}" alt="macOS 상단 메뉴바 상태 표시 및 백그라운드 상주" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

대시보드 창을 닫아도 상단 메뉴바 아이콘에서 상태를 즉시 확인할 수 있습니다.

- **초록색 아이콘**: 서버 정상 실행 중 (모든 공유 폴더 온라인)
- **주황색 아이콘**: 일부 공유 폴더가 `OFFLINE_VOLUME`(외장 디스크 분리 보호) 또는 `INDEXING` 상태
- **회색 아이콘**: 서버 중지됨
- 메뉴바 팝오버 하단 **`종료`**에서 **`앱만 닫기 (콘솔 서버 유지)`** 또는 **`콘솔 서버 정지 후 종료`**를 선택할 수 있습니다.

</div>
</div>

</article>

</section>

<section class="jd-doc-section" markdown="1">

## 3. 6탭 관리 대시보드 상세 구성

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/screenshots/ko/srv_06_activity.webp' | relative_url }}" alt="macOS JinyDrive Server 6탭 SwiftUI 관리 대시보드" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

서버 제어, 외장 디스크 모니터링, 기기별 권한(ACL), 실시간 콘솔 로그, 활동 감사 로그, 전원·삭제 정책을 6개 탭에서 직관적으로 관리합니다.

- **1. 개요**: `실행` / `정지` / `재시작`, **가상 별칭 변경 (`SERVER_RENAMED` 실시간 전파)**, PID 배지, 업타임, 4개 KPI(공유 폴더, 등록 기기/활성 세션, 다운로드·업로드 속도, 절전 보호 상태), 아키텍처(`arm64`/`x86_64`), macOS 버전, LAN IP, 실행 바이너리 경로, IPC 소켓 경로, `Server ID`를 확인하고 제어합니다.
- **2. 공유 폴더**: `공유 폴더 지정`, 상태 배지(`ONLINE` / `OFFLINE_VOLUME (보호 중)` / `INDEXING`), 항목 수·용량·백그라운드 해싱 진행률(%), Finder에서 열기, `별칭 변경`, `재인덱싱`, 공유 해제를 수행합니다.
- **3. 연결 기기 & 권한**: `새 기기 연결 (QR/PIN)` 발급 시트, 승인 대기 요청 **접속 허용 기간 선택(`무기한`·`1시간`~`90일`·`1~365일 직접 지정`)** 및 `승인`/`거절`, 기기별 남은 허용 기간 표시 및 `허용 기간` 변경 메뉴, 연결 경로 배지(`LAN`/`P2P`/`Relay`/`오프라인`/`회수됨`), 공유 폴더별 ACL 매트릭스, `접근 회수 (Revoke)`를 관리합니다.
- **4. 콘솔 모니터**: 데몬 연결 상태(`PID`), 로그 파일 경로, 색상 구분 실시간 로그(`[ERROR]`/`[WARN]`/`[AUTH]`, 최근 250줄), `로그 복사`, `로그 파일 보기`, 터미널 CLI 가이드를 제공합니다.
- **5. 활동 로그**: 카테고리 필터(`전체`, `SYSTEM`, `AUTH`, `FILE`, `SYNC`, `CONFLICT`, `WARNING`)와 키워드 검색으로 최근 200건을 조회합니다(SQLite에 최대 5,000건 자동 순환 보관).
- **6. 설정**: 서버 이름, 수신 포트(`0` = `24860` 자동 우선 / `1024~65535`), 로그인 자동 시작(`SMAppService`), 절전 정책(`항상 깨어있기` / `파일 전송 중에만 유지` / `macOS 기본 절전`), 파일 삭제 정책(`macOS 시스템 휴지통` / `.jinydrive_trash`), 외부 망 업로드 대역폭 제한(`0~1000 Mbps`, 10 단위), 앱 버전 정보 복사를 설정합니다.

</div>

</section>

<section class="jd-doc-section" markdown="1">

## 4. 콘솔 데몬 (`jinydrive-serverd`) CLI 전체 명령어

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/screenshots/ko/srv_07_settings.webp' | relative_url }}" alt="macOS 헤드리스 콘솔 데몬 jinydrive-serverd CLI 제어" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

GUI 없이 터미널이나 SSH 세션에서 헤드리스 서버로 직접 운영하거나 스크립트로 자동화할 수 있습니다. 모든 명령은 `--data-dir <경로>`로 데이터 디렉터리를 지정할 수 있습니다(기본값: `~/Library/Application Support/JinyDriveServer`).

- **`jinydrive-serverd [run] [--name <이름>] [--port <포트>] [--data-dir <경로>] [--no-tls]`**: 포그라운드 콘솔 서버를 실행합니다(`Ctrl+C`로 안전 종료, `--name`/`--port`는 `settings.json`에 저장, `--no-tls`는 테스트 전용 평문 TCP).
- **`jinydrive-serverd status [--data-dir <경로>]`**: 실행 상태, PID, 업타임, 서버명, 아키텍처, 포트, LAN IP, 활성 연결, 절전 보호, 공유 폴더 목록을 출력합니다.
- **`jinydrive-serverd stop [--data-dir <경로>]`**: 실행 중인 서버를 정상 종료합니다(IPC `.shutdown`).
- **`jinydrive-serverd pair [--data-dir <경로>]`**: 5분 유효 1회용 6자리 PIN 및 `jinydrive://pair?v=1&data=...` URI를 발급합니다.
- **`jinydrive-serverd pending [--data-dir <경로>]`**: 승인 대기 중인 페어링 요청 목록(`requestId`, 기기명, 플랫폼)을 조회합니다.
- **`jinydrive-serverd devices [--data-dir <경로>]`**: 등록 기기 목록, 상태(`ACTIVE`/`REVOKED`) 및 남은 접속 허용 기간을 조회합니다.
- **`jinydrive-serverd approve <request-id> [--readonly] [--expires-hours <N> | --expires-days <N>]`**: 대기 중인 기기를 승인합니다(기본 `읽기/쓰기`·`무기한`, `--readonly` 읽기 전용, 시간/일 단위 만료 기한 지정).
- **`jinydrive-serverd set-expiry <device-id> [--hours <N> | --days <N> | --unlimited]`**: 활성 기기의 접속 허용 기간을 연장·변경하거나 무기한으로 전환합니다.
- **`jinydrive-serverd share list`**: 등록된 공유 폴더 목록, 상태 및 인덱싱 항목 수를 조회합니다.
- **`jinydrive-serverd share add <폴더경로> [--alias <별칭>]`**: 공유 폴더를 추가하고 2단계 인덱싱을 시작합니다.
- **`jinydrive-serverd share reindex <share-id>`**: 지정한 공유 폴더를 수동 재인덱싱합니다.
- **`jinydrive-serverd share remove <share-id>`**: 지정한 공유 폴더의 공유를 해제합니다.
- **`jinydrive-serverd --version` (`-v`, `version`)**: 버전, 프로토콜(`jinydrive.v1`), 실행 아키텍처를 출력합니다.

```bash
# 1) 기본 서버 실행 ('맥1', 기본 포트 24860)
jinydrive-serverd run --name "맥1"

# 2) 동일 Mac에서 별도 데이터 폴더·포트로 두 번째 격리 서버 인스턴스 운영
jinydrive-serverd run --name "맥2" --port 24862 --data-dir ~/JinyServer2

# 3) 공유 폴더 등록 및 기한부(7일) 기기 페어링 승인 · 기간 연장
jinydrive-serverd share add /Volumes/WorkSSD/Projects --alias "Projects"
jinydrive-serverd pair
jinydrive-serverd pending
jinydrive-serverd approve <request-id> --expires-days 7
jinydrive-serverd devices
jinydrive-serverd set-expiry <device-id> --days 30
```

</div>

</section>

<section class="jd-doc-section" markdown="1">

## 5. 데이터 저장 위치 및 운영 팁

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/screenshots/ko/srv_22_license_active.webp' | relative_url }}" alt="macOS 서버 데이터 디렉터리 구조 및 안전 운영 팁" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

- **기본 데이터 폴더:** `~/Library/Application Support/JinyDriveServer`
  - `jinydrive_meta.sqlite` (SQLite WAL + FTS5 메타데이터 DB)
  - `settings.json` (서버 설정)
  - `identity/` (`server_ed25519.key`, `jinydrive_tls_p256.key`, `jinydrive_tls.keychain-db`, `jinydrive_tls.pass`, `jinydrive_tls.cer`)
  - `server.log`, `server.pid`, `control.sock`, `staging/`, `thumbnails/` (시작 직후 및 **30분 주기 백그라운드 GC**로 만료 `.part`·30일 경과 `.jinydrive_trash`·`change_log` 자동 정리)
- **로그인 시 자동 시작 주의사항:** `SMAppService` 기반 로그인 자동 시작은 반드시 **`JinyDriveServer.app` 앱 번들**로 실행한 환경에서 활성화됩니다.
- **포트 충돌 자동 대응:** 기본 포트 `24860`이 다른 프로세스에서 사용 중이면 OS 가용 포트로 자동 전환되며, 변경된 포트 번호는 Bonjour(`_jinydrive._udp`/`_jinydrive._tcp`)와 UDP `24861`을 통해 클라이언트에 자동 전달됩니다.

</div>

</section>
