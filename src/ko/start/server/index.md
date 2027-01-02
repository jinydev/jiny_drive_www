---
layout: docs
title: "서버 운영 (Server)"
---

# 서버 운영 (Server)

**JinyDrive Server**는 보유한 Mac 또는 Windows PC의 로컬 디스크와 외장 SSD/USB를 외부 클라우드 종속 없는 초고속 개인 클라우드 스토리지로 전환하는 순수 네이티브 서버 소프트웨어입니다.

무엇보다 **터미널에서 CLI 명령어를 직접 입력해 서버를 기동할 필요 없이, 직관적인 GUI 대시보드에서 초보자도 클릭만으로 서버를 손쉽게 운영·관리**할 수 있습니다. (원격 SSH/PowerShell 자동화가 필요한 고급 사용자를 위한 콘솔 데몬 `jinydrive-serverd`도 함께 연동됩니다.)

<section class="jd-doc-section" markdown="1">

## CLI 없이 초보자도 쉽게 운영하는 GUI 서버 관리

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/screenshots/ko/srv_01_overview.webp' | relative_url }}" alt="터미널과 CLI 없이 6탭 GUI 대시보드에서 직관적으로 서버를 운영하는 화면" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

개인 클라우드 서버 구축이 어렵게 느껴졌던 가장 큰 이유는 검은 터미널 창, 설정 파일 편집, 방화벽 명령어 때문입니다. JinyDrive Server는 모든 서버 운영 과정을 **시각적인 네이티브 GUI 앱(macOS SwiftUI · Windows WinUI 3)** 안에 담아 누구나 1분 안에 시작할 수 있습니다.

</div>

<article class="jd-doc-article" markdown="1">

### 버튼 한 번으로 서버 실행 · 정지 · 상태 모니터링

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/srv_11_overview_stopped.webp' | relative_url }}" alt="원클릭 서버 실행·정지 버튼과 실시간 상태 모니터링" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

- **CLI 기동 불필요:** 앱을 열고 **`실행`** 버튼만 누르면 백그라운드 엔진이 자동 기동되며, `정지`·`재시작`·`로그인 자동 시작`도 모두 GUI에서 클릭으로 제어합니다.
- **한눈에 보는 대시보드:** 업타임, 연결 기기 수, 실시간 전송 속도, 활동 로그, macOS 상단 메뉴바 색상 아이콘으로 서버 상태를 직관적으로 확인합니다.

</div>
</div>

</article>

<article class="jd-doc-article" markdown="1">

### 마우스 클릭으로 공유 폴더 · 방화벽 · 기기 권한(ACL) 완료

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/srv_02_shares.webp' | relative_url }}" alt="GUI에서 클릭으로 공유 폴더 지정, 방화벽 허용 및 기기 권한 관리" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

- **탐색기 선택으로 공유 지정:** 경로를 타이핑할 필요 없이 폴더 선택 창에서 로컬 폴더나 외장 SSD를 고르면 즉시 공유가 시작됩니다.
- **원클릭 방화벽 & QR/PIN 기한부 승인:** Windows에서는 **`방화벽 허용`** 버튼 한 번으로 포트가 자동 개방되며, 클라이언트 연결 요청도 **접속 허용 기간(`무기한` · `1시간`~`90일` · `1~365일 직접 지정`)**과 함께 **`승인`**하고 폴더별 드롭다운(`읽기/쓰기` · `읽기 전용` · `접근 차단`)으로 간편하게 관리합니다.

</div>
</div>

</article>

</section>

<section class="jd-doc-section" markdown="1">

## macOS 서버 vs Windows 서버 한눈에 비교

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/screenshots/ko/srv_03_devices.webp' | relative_url }}" alt="macOS 서버와 Windows 서버 아키텍처 및 기능 비교" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

macOS와 Windows 서버는 각 운영체제의 최고 성능 네이티브 API를 활용하면서 동일한 `jinydrive.v1` 규격으로 100% 상호 연동됩니다.

- **지원 OS · 아키텍처**
  - **macOS 서버 (`JinyDriveServer.app`):** `macOS 14.0+` 단일 Universal Binary (`arm64` Apple Silicon · `x86_64` Intel)
  - **Windows 서버 (`JinyDrive Server`):** `Windows 10 (19041)+` / `Windows 11` (`.NET 8 + WinUI 3`, `x64` · `ARM64`)
- **배포 채널**
  - **macOS 서버:** Mac App Store · 공증 Universal `.app`/DMG + 콘솔 데몬 `jinydrive-serverd`
  - **Windows 서버:** **Microsoft Store (MSIX)** + **독립 설치판 (`Setup.exe` / `Portable.zip` + `jinydrive-serverd.exe`)**
- **실행 구조 & 로컬 IPC**
  - **macOS 서버:** 분리형 2프로세스 (GUI + 백그라운드 데몬, 창/앱을 닫아도 데몬 상주 가능) · Unix Domain Socket (`control.sock`, `0600`)
  - **Windows 서버:** WinUI 3 앱 내장 엔진 + Named Pipe IPC (`\\.\pipe\jinydrive_ctrl_*`, `CurrentUserOnly`) · 독립형 CLI 데몬 동봉
- **전송 프로토콜 & 포트 (공통)**
  - 단일 포트 **`QUIC_TLS + TCP_TLS` 듀얼 리스너** (macOS `Network.framework` · Windows Dual-Stack IPv6/IPv4), 기본 포트 **`24860`** 우선 바인딩 · `WatchChanges` 제어 평면 우선 큐
- **LAN 자동 탐색 (3중)**
  - **macOS 서버:** Apple Bonjour mDNS (`_jinydrive._udp` + `_jinydrive._tcp`) + **UDP `24861` 멀티캐스트/브로드캐스트 비콘 & 프로브 응답기**
  - **Windows 서버:** 네이티브 Windows DNS-SD/mDNS (`_jinydrive._udp` + `_jinydrive._tcp`) + **UDP `24861` LAN 비콘 & 프로브 응답기**
- **방화벽 설정**
  - **macOS 서버:** macOS 로컬 네트워크 권한 허용 (`NSLocalNetworkUsageDescription`)
  - **Windows 서버:** GUI 원클릭 **`방화벽 허용`** (UAC 승인으로 포트 기반 UDP/TCP `24860`, UDP `24861` 규칙 자동 등록)
- **무팝업 TLS & 인증서 순환**
  - **macOS 서버:** 앱 격리 키체인 (`jinydrive_tls.keychain-db`, `INT32_MAX` 자동잠금 해제 + `jinydrive_tls_p256.key` CDHash 자가 치유) · 만료 7일 전 갱신 & Ed25519 자동 재핀닝
  - **Windows 서버:** **Windows DPAPI (`CurrentUser`)** + **RSA-2048** 영구 키셋 (`UserKeySet`) · 만료 7일 전 자동 갱신 & Ed25519 자동 재핀닝
- **파일 감시 · 내구성 · GC**
  - **macOS 서버:** `FSEvents`(300ms) · `devId:inode` 이동 추적 · `F_FULLFSYNC` · **30분 주기 자동 GC** · 기기당 동시 업로드 16개 제한 · 256MB 썸네일 캐시
  - **Windows 서버:** `FileSystemWatcher`(300ms) · 2단계 SHA-256 · `FlushFileBuffers` · **30분 주기 자동 GC** · 기기당 동시 업로드 16개 제한
- **외장 디스크 & 무손실 보호**
  - **macOS 서버:** `NSURLVolumeUUIDStringKey` + `NSWorkspace` 실시간 감지 (`OFFLINE_VOLUME`) + **대량 삭제 보호 회로(≥50·90%)** + `EACCES`/`EIO` 보호
  - **Windows 서버:** `GetVolumeNameForVolumeMountPoint` **볼륨 GUID** + 시리얼 5초 감시 (`OFFLINE_VOLUME`) + **대량 삭제 보호 회로(≥50·90%)** + I/O 오류 보호
- **가상 서버 별칭 변경 & 접속 허용 기간 자동 회수 (공통)**
  - OS 컴퓨터명/호스트명 변경 없이 **드라이브 공유 별칭** 즉시 변경 → `SERVER_RENAMED` 실시간 푸시 전파
  - 승인 시 `무기한`·`1시간`~`90일`·`1~365일` 지정 & 사후 연장 + **15초 주기 만료 자동 회수(`REVOKED`)**
- **절전 방지 & 자동 시작**
  - **macOS 서버:** `IOPMAssertion` (`PreventUserIdleSystemSleep`) · `SMAppService` 로그인 자동 시작
  - **Windows 서버:** `SetThreadExecutionState` (`ES_SYSTEM_REQUIRED`) · Store `StartupTask` / Standalone `HKCU\...\Run`
- **데이터 저장 경로**
  - **macOS 서버:** `~/Library/Application Support/JinyDriveServer`
  - **Windows 서버:** `%LOCALAPPDATA%\JinyDriveServer`

</div>

</section>

<section class="jd-doc-section" markdown="1">

## 서버 가이드 목차

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/screenshots/ko/srv_21_settings_bottom.webp' | relative_url }}" alt="JinyDrive 서버 운영 가이드 목차" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

운영체제별 설치·대시보드 사용법부터 외장 디스크 보호, 기기별 폴더 ACL 제어까지 상세 문서를 확인하세요.

- [2.1 macOS 서버 운영 (Intel · Apple Silicon)](./01-macOS-서버-운영.md) — 설치, 6탭 대시보드, 메뉴바 백그라운드 운영, `jinydrive-serverd` CLI 전체 명령어
- [2.2 Windows 서버 운영 (Microsoft Store MSIX · 독립 설치판)](./02-Windows-서버-운영.md) — 듀얼 배포판, 듀얼 리스너, 원클릭 방화벽, 6탭 WinUI 3 사용법, `jinydrive-serverd.exe` CLI 전체 명령어
- [2.3 공유 폴더 관리 & 외장 디스크 보호](./03-공유폴더-외장디스크보호.md) — 2단계 인덱싱, `OFFLINE_VOLUME` 보호, Soft-Delete/GC, 무결성·충돌·파일명 검증
- [2.4 연결 기기 권한(ACL) · 접속 허용 기간 & 즉시 회수](./04-기기권한-ACL-회수.md) — 6자리 PIN/QR 페어링 보안, 기한부 승인·만료 자동 회수, 기기×폴더 ACL 매트릭스, `REVOKED` 연쇄 정리, `UnpairDevice`

</div>

</section>

{% include screenshot_gallery.html scope="server" lang="ko" %}
