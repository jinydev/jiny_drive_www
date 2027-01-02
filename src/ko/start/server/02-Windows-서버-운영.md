---
layout: docs
title: "2.2 Windows 서버 운영 (Store MSIX · 독립 설치판)"
---

# 2.2 Windows 서버 운영 (Microsoft Store MSIX · 독립 설치판)

Windows용 **JinyDrive Server**는 `Windows 10 (19041)+` 및 `Windows 11`을 위해 **.NET 8 + WinUI 3 (`MicaBackdrop`)** 기반으로 제작되었으며 **`x64`**와 **`ARM64`**(Surface Pro / Snapdragon X) 아키텍처를 모두 네이티브로 지원합니다.

macOS 서버와 100% 동일한 **`jinydrive.v1`** 프로토콜을 구현하며, 단일 코드베이스에서 **Microsoft Store (MSIX)**와 **독립 설치판 (`Setup.exe` / 무설치 `Portable.zip`)** 두 가지 배포 채널을 제공합니다.

<section class="jd-doc-section" markdown="1">

## 1. 듀얼 배포 채널 비교

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/visuals/2d/2d_windows_server.jpg' | relative_url }}" alt="Microsoft Store MSIX와 독립 설치판 Setup.exe 듀얼 배포" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

자동 업데이트가 편리한 Microsoft Store(MSIX)와 헤드리스 콘솔 데몬·무설치 포터블을 지원하는 독립 설치판 중 운영 환경에 맞게 선택할 수 있습니다.

- **Microsoft Store Edition (MSIX)**
  - **패키지 형태:** Microsoft Store MSIX 번들 (`x64` + `ARM64`)
  - **설치 권한 & 데이터 보존:** Microsoft Store 원클릭 설치 및 자동 업데이트 지원
  - **헤드리스 CLI 데몬:** GUI 앱 내장 엔진 중심
  - **Windows 로그인 자동 시작:** MSIX `StartupTask` (`JinyDriveServerStartup`)
  - **라이선스 체계:** Microsoft Store 인앱 결제 (`Basic` / `Pro` 연간 · `Pro 평생 소유`)
- **Standalone Edition (독립 설치판)**
  - **패키지 형태:** Inno Setup 6 설치 마법사 (`JinyDriveServer_Setup_1.0.0_<arch>.exe`) 및 무설치 `Portable.zip`
  - **설치 권한 & 데이터 보존:** **비관리자 설치(`PrivilegesRequired=lowest`)** 지원 · 기존 설치 감지 시 업데이트/제거 선택 · 제거 시 공유 폴더/DB/키/라이선스 안전 보존
  - **헤드리스 CLI 데몬:** 단일 실행 파일 **`jinydrive-serverd.exe`** 기본 동봉 (PowerShell/자동화 제어)
  - **Windows 로그인 자동 시작:** 레지스트리 `HKCU\Software\Microsoft\Windows\CurrentVersion\Run` 자동 등록
  - **라이선스 체계:** **3-트랙 하이브리드 라이선스** (오프라인 P-256 키 `JDS1-...` · Polar · JinyActivate `JDRV-...`, DPAPI 암호화 저장)

</div>

</section>

<section class="jd-doc-section" markdown="1">

## 2. 네트워크 · 듀얼 리스너 · 3중 자동 탐색 · 원클릭 방화벽

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/visuals/2d/2d_firewall_ports.jpg' | relative_url }}" alt="Windows 단일 포트 24860 듀얼 리스너 및 원클릭 방화벽 허용" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

Windows 서버는 별도의 Bonjour 추가 설치 없이도 macOS·Windows·모바일 클라이언트에서 즉시 발견되고 안전하게 연결되도록 네트워크 스택을 최적화했습니다.

</div>

<article class="jd-doc-article" markdown="1">

### 단일 포트 `24860` 듀얼 리스너 (`QUIC_TLS + TCP_TLS`)

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/visuals/2d/2d_win_dual_listener.jpg' | relative_url }}" alt="QUIC_TLS 및 TCP_TLS 단일 포트 듀얼 리스너" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

- **기본 포트 `24860` 우선 바인딩:** 설정 포트가 `0`(기본값)이면 IANA 미할당 대역인 **`24860`**을 우선 바인딩하고 점유 시 가용 포트로 자동 폴백합니다. `1024~65535`로 수동 고정 가능하며 변경 저장 시 서버가 자동 재시작되고 새 포트의 방화벽 상태도 재점검합니다.
- **Dual-Stack 동시 수신:** `IPv6Any` + `DualMode` 소켓으로 **동일 포트(`24860`)에서 UDP 기반 QUIC + TLS 1.3과 TCP + TLS 1.3/1.2를 동시에 수신**합니다. QUIC 미지원 환경에서도 암호화 `TCP_TLS`로 자동 폴백되며 최대 **128개 동시 연결**을 처리합니다.

</div>
</div>

</article>

<article class="jd-doc-article" markdown="1">

### 3중 LAN 자동 발견 & 원클릭 방화벽 허용

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/visuals/2d/2d_local_network_perm.jpg' | relative_url }}" alt="3중 LAN 자동 탐색과 포트 기반 방화벽 인바운드 규칙" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

1. **네이티브 Windows DNS-SD / mDNS (`dnsapi.dll`):** `_jinydrive._udp.local` 서비스를 Windows OS 내장 API로 직접 광고합니다.
2. **UDP `24861` LAN 비콘:** 3초마다 실제 활성 IPv4 인터페이스별로 멀티캐스트(`239.255.77.77:24861`) 및 서브넷 브로드캐스트를 송출합니다(WSL/VPN/Docker 가상 어댑터 간섭 방지).
3. **Active LAN 프로브 응답기:** 클라이언트가 `JINYDRIVE|DISCOVER|v1` 프로브를 보내면 즉시 유니캐스트로 응답해 목록에 바로 나타납니다.
4. **원클릭 포트 기반 방화벽 허용:** MSIX 앱 업데이트마다 실행 경로가 달라져도 규칙이 깨지지 않도록 **`방화벽 허용`** 버튼 1회로 `UDP 24860`, `TCP 24860`, `UDP 24861` 인바운드 규칙 3개를 자동 등록합니다.

</div>
</div>

</article>

<article class="jd-doc-article" markdown="1">

### Windows DPAPI 키 보호 & 30분 주기 스토리지 GC

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/visuals/2d/2d_win_dpapi_gc.jpg' | relative_url }}" alt="Windows DPAPI 암호화 키 보호 및 자동 스토리지 GC" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

- **무팝업 DPAPI 암호화:** Ed25519 서버 개인키와 자체 서명 RSA-2048 X.509v3 TLS 인증서(10년 유효, 만료 7일 전 자동 갱신)의 비밀번호를 **Windows DPAPI (`CryptProtectData`, `CurrentUser`)**로 암호화 보관하고 영구 키셋(`UserKeySet`)으로 로드해 SChannel/MsQuic 오류와 보안 경고 팝업을 제거했습니다.
- **30분 주기 백그라운드 스토리지 GC:** 서버 시작 직후 및 30분 주기로 만료된 업로드 `.part` 임시 파일(6시간 만료 / 25시간 고아 파일)과 **30일 경과한 `.jinydrive_trash` 항목**을 자동 정리합니다.

</div>
</div>

</article>

</section>

<section class="jd-doc-section" markdown="1">

## 3. 단계별 설치 및 최초 실행 사용법

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/visuals/2d/2d_server_start_power.jpg' | relative_url }}" alt="Windows 서버 5단계 설치, 방화벽 허용 및 QR/PIN 페어링" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

설치부터 원클릭 방화벽 허용, 공유 폴더 지정, 첫 클라이언트 연결까지 5단계로 완료할 수 있습니다.

> **백그라운드 상시 운영 팁:** WinUI 3 데스크톱 앱 창을 닫으면(`X`) 서버가 안전하게 정상 종료됩니다. 계속 실행하려면 **창을 최소화**해 두거나, 독립 설치판에 동봉된 콘솔 데몬 **`jinydrive-serverd.exe`**를 PowerShell/작업 스케줄러에서 헤드리스로 운영하세요.

</div>

<article class="jd-doc-article" markdown="1">

### 1단계: 설치 및 실행

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/srv_08_license_standalone.webp' | relative_url }}" alt="Microsoft Store 또는 Setup.exe로 Windows 서버 설치" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

- **Microsoft Store 버전:** Microsoft Store에서 `JinyDrive Server`를 설치하고 시작 메뉴에서 실행합니다.
- **독립 설치판:** `JinyDriveServer_Setup_1.0.0_x64.exe`(또는 `ARM64.exe`)로 설치하거나 `Portable.zip`의 압축을 푼 뒤 `JinyDriveServer.exe`를 실행합니다.

</div>
</div>

</article>

<article class="jd-doc-article" markdown="1">

### 2단계: 가상 서버 별칭 · 수신 포트 · 전원 정책 설정 (`개요` / `설정` 탭)

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/srv_07_settings.webp' | relative_url }}" alt="Windows 서버 설정 및 하이브리드 라이선스 관리" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

1. **`개요`** 탭 상단의 **`별칭 변경`** 버튼 또는 좌측 **`설정`** 탭을 엽니다.
2. **가상 드라이브 공유 별칭(서버 표시 이름)** (예: `윈도우1`, `사무실 PC`)을 지정합니다. **실제 Windows 컴퓨터 이름(호스트명)은 변경하지 않으며**, 변경 즉시 DNS-SD/mDNS·UDP `24861` 및 **`SERVER_RENAMED`** 실시간 푸시로 모든 연결 클라이언트에 중복 폴더 없이 반영됩니다.
3. **수신 포트**(`0` = 기본 `24860` 자동 우선 · **`기본 포트 (24860)`** 리셋 지원)와 **Windows 로그인 시 자동 시작**, **절전 정책**(`항상 깨어있기` / `파일 전송 중에만 유지` / `Windows 기본 절전`), **파일 삭제 정책**을 선택하고 **`변경사항 저장`**을 누릅니다.
4. *(Standalone 라이선스 등록 시)* **`시리얼 키 입력 / 관리`**에서 NIST P-256 오프라인 키(`JDS1-...`) / JinyActivate(`JDRV-...`) / Polar 키를 입력해 활성화하거나 이 PC에서 해제할 수 있습니다.

</div>
</div>

</article>

<article class="jd-doc-article" markdown="1">

### 3단계: 공유 폴더 지정 (`공유 폴더` 탭)

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/srv_02_shares.webp' | relative_url }}" alt="로컬 드라이브 및 외장 SSD 공유 폴더 지정" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

1. **`공유 폴더`** 탭에서 **`+ 공유 폴더 지정`**을 클릭해 로컬 드라이브(`C:\`, `D:\`) 또는 외장 SSD/USB 폴더를 선택합니다.
2. Phase 1 메타데이터 인덱싱이 즉시 완료되어 **`ONLINE`**으로 전환되며, 백그라운드에서 CPU 코어 절반(`1~4`개)으로 SHA-256 해싱이 진행됩니다.
3. 각 카드에서 **`열기`**(파일 탐색기), **`별칭 변경`**, **`재인덱싱`**, **`해제`**를 바로 실행할 수 있습니다.

</div>
</div>

</article>

<article class="jd-doc-article" markdown="1">

### 4단계: 서버 시작 및 원클릭 방화벽 허용 (`개요` 탭)

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/visuals/2d/2d_quic_streams.jpg' | relative_url }}" alt="개요 탭에서 서버 실행 및 원클릭 방화벽 허용" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

1. **`개요`** 탭 상단의 **`실행`** 버튼(또는 좌측 하단 **`서버 시작`**)을 클릭합니다.
2. 상단 방화벽 상태가 **`미허용`**으로 표시되면 **`방화벽 허용`** 버튼을 클릭하고 Windows UAC 창에서 **`예`**를 눌러 UDP/TCP `24860` 및 UDP `24861` 인바운드 규칙을 1회 등록합니다.
3. 상태가 **`인바운드 포트 24860 허용됨 (LAN 클라이언트 연결 가능)`**으로 바뀌면 동일 Wi-Fi/LAN의 Mac·Windows·모바일 클라이언트에서 서버가 즉시 자동 탐색됩니다.

</div>
</div>

</article>

<article class="jd-doc-article" markdown="1">

### 5단계: 새 기기 연결 (QR/PIN) 및 권한 관리 (`연결 기기 & 권한` 탭)

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/srv_04_pairing_qr.webp' | relative_url }}" alt="QR 및 PIN 페어링 승인과 기기별 폴더 ACL 제어" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

1. **`연결 기기 & 권한`** 탭에서 **`+ 새 기기 연결 (QR/PIN)`**을 클릭합니다(서버 실행 중에만 발급).
2. 5분간 유효한 **1회용 6자리 PIN**과 **QR 코드(`jinydrive://pair?v=1&data=...`)**가 표시됩니다(**`새 코드 재발급`**, **`QR 데이터 복사`** 지원).
3. 클라이언트에서 연결을 요청하면 상단 배너 알림 및 **`승인 대기 중인 페어링 요청`** 목록에 도착합니다. 기기명과 플랫폼을 확인하고 드롭다운에서 **접속 허용 기간(`무기한`, `1시간`, `24시간`, `7일`, `30일`, `90일`, `직접 지정 1~365일`)**을 선택한 뒤 **`연결 승인`**(또는 **`거절`**)을 클릭합니다.
4. 승인된 기기 카드에서 **`허용 기간`** 버튼으로 만료 일정을 실시간 변경(연장/무기한)하거나, 공유 폴더별 드롭다운으로 **`접근 차단` / `읽기 전용` / `읽기/쓰기`** 권한을 조정합니다. 만료 기한이 지나면 서버가 15초 내 자동으로 `REVOKED` 회수하며, 분실·차단 시 수동 **`접근 회수 (Revoke)`** 및 **`목록에서 삭제`**도 즉시 수행할 수 있습니다.

</div>
</div>

</article>

</section>

<section class="jd-doc-section" markdown="1">

## 4. 6탭 WinUI 3 Fluent 대시보드 상세 구성

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/screenshots/ko/srv_01_overview.webp' | relative_url }}" alt="6탭 WinUI 3 Fluent 관리 대시보드" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

2초 주기 깜빡임 방지(in-place diffing) 갱신과 좌측 하단 상시 제어 패널(`서버 시작`/`서버 정지`, 포트·업타임, 버전)을 제공합니다.

- **1. 개요**: `방화벽 허용` / `실행` / `정지` / `재시작`, `PID` 배지, 프로토콜(`QUIC_TLS + TCP_TLS`), `LAN IP`, 방화벽 실시간 상태, 4개 KPI(공유 폴더, 등록 기기/활성 세션, 다운로드·업로드 속도, 절전 보호), 배포 에디션·플랜·아키텍처(`x64`/`ARM64`)·`Server ID`·Named Pipe IPC 경로·데이터 경로를 확인하고 제어합니다.
- **2. 공유 폴더**: `+ 공유 폴더 지정`, 온라인/외장 디스크 보호(`OFFLINE_VOLUME`) 상태, 항목 수·용량·인덱싱 진행률, `열기`, `별칭 변경`, `재인덱싱`, `해제`를 관리합니다.
- **3. 연결 기기 & 권한**: `방화벽 허용`, `+ 새 기기 연결 (QR/PIN)` 티켓 패널(`새 코드 재발급` / `QR 데이터 복사`), 승인 대기 요청 **접속 허용 기간 선택(`무기한`·`1시간`~`90일`·`1~365일 직접 지정`)** 및 `연결 승인`/`거절`, 등록 기기별 남은 허용 기간 표시·`허용 기간` 변경 대화상자, 폴더 ACL 드롭다운, `접근 회수 (Revoke)`, `목록에서 삭제`를 제공합니다.
- **4. 콘솔 모니터**: 실시간 로그 뷰어(최대 40,000자 유지), 로그 파일 경로(`%LOCALAPPDATA%\JinyDriveServer\logs\serverd.log`), `로그 복사`, `로그 폴더 열기`, PowerShell CLI 명령 가이드를 제공합니다.
- **5. 활동 로그**: 카테고리 필터(`전체`, `SYSTEM`, `AUTH`, `FILE`, `SYNC`, `CONFLICT`, `WARNING`)와 실시간 검색(`로그 검색...`)으로 최근 200건을 증분 표시합니다.
- **6. 설정**: 서버 표시 이름, 수신 포트(`0` = `24860` 자동 우선 · `기본 포트 (24860)`), Windows 로그인 자동 시작, 절전 정책(`SetThreadExecutionState`), 파일 삭제 정책, 외부 망 업로드 대역폭 제한, 플랜/라이선스 관리(`Basic / Pro / 평생회원 업그레이드` 또는 `시리얼 키 입력 / 관리`, `라이선스 상태 새로고침`), 버전 정보 복사를 설정합니다.

</div>

</section>

<section class="jd-doc-section" markdown="1">

## 5. 콘솔 데몬 (`jinydrive-serverd.exe`) CLI 전체 명령어

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/visuals/2d/2d_cli_pipeline.jpg' | relative_url }}" alt="Windows 콘솔 데몬 jinydrive-serverd.exe CLI 및 Named Pipe IPC 제어" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

독립 설치판에 포함된 `jinydrive-serverd.exe`는 Named Pipe IPC(`\\.\pipe\jinydrive_ctrl_<hash>`, `CurrentUserOnly`)를 통해 GUI 없이 단독 헤드리스 서버로 실행하거나, 이미 실행 중인 WinUI 3 앱/데몬을 PowerShell에서 제어할 수 있습니다.

**공통 글로벌 옵션:** `--data-dir <경로>` (기본 `%LOCALAPPDATA%\JinyDriveServer`), `--name <이름>`, `--port <번호>`, `--no-tls` (테스트 전용), `-v`/`--version`, `-h`/`--help`

- **`jinydrive-serverd.exe [run] [--name <이름>] [--port <포트>] [--data-dir <경로>] [--no-tls]`**: 포그라운드 콘솔 서버를 실행합니다(`Ctrl+C`로 안전 종료).
- **`jinydrive-serverd.exe status`**: 실행 상태, PID, 서버명, 아키텍처, 플랜, 포트/트랜스포트, 공유 폴더 수, 활성 기기 수를 출력합니다.
- **`jinydrive-serverd.exe stop`**: 실행 중인 서버를 안전하게 종료합니다.
- **`jinydrive-serverd.exe pair`**: 5분 유효 1회용 6자리 PIN 및 `jinydrive://pair?...` QR 문자열을 발급합니다.
- **`jinydrive-serverd.exe pending`**: 승인 대기 중인 페어링 요청 목록을 조회합니다.
- **`jinydrive-serverd.exe devices`**: 등록 기기 목록, 상태(`ACTIVE`/`REVOKED`) 및 남은 접속 허용 기간을 조회합니다.
- **`jinydrive-serverd.exe approve <request-id> [--readonly] [--expires-hours <N> | --expires-days <N>]`**: 페어링 요청을 승인합니다(기본 `READ_WRITE`·`무기한`, `--readonly` 시 `READ`, 시간/일 단위 허용 기한 지정).
- **`jinydrive-serverd.exe set-expiry <device-id> [--hours <N> | --days <N> | --unlimited]`**: 활성 기기의 접속 허용 기간을 연장·변경하거나 무기한으로 전환합니다.
- **`jinydrive-serverd.exe reject <request-id>`**: 페어링 요청을 거절합니다.
- **`jinydrive-serverd.exe revoke <device-id>`**: 기기 접근을 즉시 회수(`REVOKED`)하고 활성 세션을 절단합니다.
- **`jinydrive-serverd.exe remove-device <device-id>`**: 기기 레코드 및 ACL을 완전히 삭제합니다.
- **`jinydrive-serverd.exe acl <device-id> <share-id> <NONE|READ|READ_WRITE>`**: 기기의 특정 공유 폴더 ACL 권한을 실시간 변경합니다.
- **`jinydrive-serverd.exe share list`**: 공유 폴더 목록·상태·항목 수를 조회합니다.
- **`jinydrive-serverd.exe share add <폴더경로> [--alias <별칭>]`**: 공유 폴더를 등록하고 인덱싱을 시작합니다.
- **`jinydrive-serverd.exe share rename <share-id> <새별칭>`**: 공유 폴더 별칭을 변경합니다.
- **`jinydrive-serverd.exe share reindex <share-id>`**: 공유 폴더를 수동 재인덱싱합니다.
- **`jinydrive-serverd.exe share remove <share-id>`**: 공유 폴더의 공유를 해제합니다.

```powershell
# 1) Windows 서버를 '윈도우1' 이름으로 실행 (기본 포트 24860, QUIC_TLS + TCP_TLS)
jinydrive-serverd.exe run --name "윈도우1"

# 2) 공유 폴더 추가 및 6자리 PIN/QR 페어링 코드 발급
jinydrive-serverd.exe share add D:\Projects --alias "Projects"
jinydrive-serverd.exe pair

# 3) 대기 요청 기한부(7일) 승인, 기간 연장 및 폴더별 읽기 전용 ACL 적용
jinydrive-serverd.exe pending
jinydrive-serverd.exe approve <request-id> --expires-days 7
jinydrive-serverd.exe devices
jinydrive-serverd.exe set-expiry <device-id> --days 30
jinydrive-serverd.exe acl <device-id> <share-id> READ
```

</div>

</section>

<section class="jd-doc-section" markdown="1">

## 6. 데이터 저장 위치 및 문제 해결

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/visuals/2d/2d_macos_data_storage.jpg' | relative_url }}" alt="Windows 서버 로컬 데이터 저장 구조 및 문제 해결" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

- **기본 데이터 폴더:** `%LOCALAPPDATA%\JinyDriveServer`
  - `jinydrive_meta.sqlite` (SQLite WAL + FTS5 메타데이터 DB)
  - `settings.json`, `logs\serverd.log`, `server_ed25519.key`, `jinydrive_tls.pfx`, `jinydrive_tls.pass`, `standalone_license.dat`
- **Mac 클라이언트에서 Windows 서버가 보이지 않을 때:**
  1. Windows 서버 **`개요`** 탭에서 **`방화벽 허용`** 버튼을 눌러 UDP/TCP `24860` 및 UDP `24861` 규칙이 허용 상태인지 확인하세요.
  2. 공용 Wi-Fi나 기업 VLAN에서 멀티캐스트가 차단된 경우, 서버 **`개요`** 탭의 `LAN IP`와 포트(`예: 192.168.0.10:24860`)를 Mac 클라이언트에 직접 입력해 연결할 수 있습니다.

</div>

</section>
