---
layout: docs
title: "서버 운영 (Server)"
---

# 서버 운영 (Server)

**JinyDrive Server**는 보유한 Mac 또는 Windows PC의 로컬 디스크와 외장 SSD/USB를 외부 클라우드 종속 없는 초고속 개인 클라우드 스토리지로 전환하는 순수 네이티브 서버 소프트웨어입니다.

두 플랫폼 모두 동일한 **`jinydrive.v1`** 프로토콜(ALPN `jinydrive-v1`, 기본 포트 `24860`)을 구현하며, GUI 대시보드와 콘솔 데몬(`jinydrive-serverd` / `jinydrive-serverd.exe`)이 로컬 IPC로 연동되어 데스크톱 운영과 헤드리스(SSH/PowerShell) 운영을 모두 지원합니다.

<section class="jd-doc-section" markdown="1">

## macOS 서버 vs Windows 서버 한눈에 비교

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/visuals/2d/2d_macos_server.jpg' | relative_url }}" alt="macOS 서버와 Windows 서버 아키텍처 및 기능 비교" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

macOS와 Windows 서버는 각 운영체제의 최고 성능 네이티브 API를 활용하면서 동일한 `jinydrive.v1` 규격으로 100% 상호 연동됩니다.

| 구분 | macOS 서버 (`JinyDriveServer.app`) | Windows 서버 (`JinyDrive Server`) |
| :--- | :--- | :--- |
| **지원 OS · 아키텍처** | `macOS 14.0+` 단일 Universal Binary (`arm64` Apple Silicon · `x86_64` Intel) | `Windows 10 (19041)+` / `Windows 11` (`.NET 8 + WinUI 3`, `x64` · `ARM64`) |
| **배포 채널** | Universal `.app` 번들 + 콘솔 데몬 `jinydrive-serverd` | **Microsoft Store (MSIX)** + **독립 설치판 (`Setup.exe` / `Portable.zip` + `jinydrive-serverd.exe`)** |
| **실행 구조 & 로컬 IPC** | 분리형 2프로세스 (GUI + 백그라운드 데몬, 창/앱을 닫아도 데몬 상주 가능) · Unix Domain Socket (`control.sock`, `0600`) | WinUI 3 앱 내장 엔진 + Named Pipe IPC (`\\.\pipe\jinydrive_ctrl_*`, `CurrentUserOnly`) · 독립형 CLI 데몬 동봉 |
| **전송 프로토콜 & 포트** | **QUIC + TLS 1.3** (`Network.framework`), 기본 포트 **`24860`** 우선 바인딩 (점유 시 동적 폴백) | 단일 포트 **`QUIC_TLS + TCP_TLS` 듀얼 리스너** (Dual-Stack IPv6/IPv4), 기본 포트 **`24860`** 우선 바인딩 |
| **LAN 자동 탐색** | Apple Bonjour mDNS (`_jinydrive._udp`) | 네이티브 Windows DNS-SD/mDNS (`_jinydrive._udp`) + **UDP `24861` LAN 비콘 & 프로브 응답기** |
| **방화벽 설정** | macOS 로컬 네트워크 권한 허용 (`NSLocalNetworkUsageDescription`) | GUI 원클릭 **`방화벽 허용`** (UAC 승인으로 포트 기반 UDP/TCP `24860`, UDP `24861` 규칙 자동 등록) |
| **무팝업 TLS & 키 보호** | 앱 격리 키체인 (`jinydrive_tls.keychain-db`, `0600`) + **ECDSA P-256** X.509v3 + 60초 Keepalive 잠금 해제 | **Windows DPAPI (`CurrentUser`)** 암호화 + **RSA-2048** 영구 키셋 (`UserKeySet`) |
| **파일 감시 & 인덱싱** | `FSEvents` (300ms 디바운스) · `devId:inode` 이동 추적 · 2단계 SHA-256 · `ImageIO`/`QuickLook` 256MB 썸네일 캐시 | `FileSystemWatcher` (300ms 디바운스) · 2단계 SHA-256 · **30분 주기 백그라운드 스토리지 GC** |
| **외장 디스크 보호** | `NSURLVolumeUUIDStringKey` + `NSWorkspace` 마운트/언마운트 즉시 감지 (`OFFLINE_VOLUME`) | `GetVolumeInformation` 볼륨 시리얼 5초 주기 감시 (`OFFLINE_VOLUME`) |
| **절전 방지 & 자동 시작** | `IOPMAssertion` (`PreventUserIdleSystemSleep`) · `SMAppService` 로그인 자동 시작 | `SetThreadExecutionState` (`ES_SYSTEM_REQUIRED`) · Store `StartupTask` / Standalone `HKCU\...\Run` |
| **데이터 저장 경로** | `~/Library/Application Support/JinyDriveServer` | `%LOCALAPPDATA%\JinyDriveServer` |

</div>

</section>

<section class="jd-doc-section" markdown="1">

## 서버 가이드 목차

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/visuals/2d/2d_windows_server.jpg' | relative_url }}" alt="JinyDrive 서버 운영 가이드 목차" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

운영체제별 설치·대시보드 사용법부터 외장 디스크 보호, 기기별 폴더 ACL 제어까지 상세 문서를 확인하세요.

- [2.1 macOS 서버 운영 (Intel · Apple Silicon)](./01-macOS-서버-운영.md) — 설치, 6탭 대시보드, 메뉴바 백그라운드 운영, `jinydrive-serverd` CLI 전체 명령어
- [2.2 Windows 서버 운영 (Microsoft Store MSIX · 독립 설치판)](./02-Windows-서버-운영.md) — 듀얼 배포판, 듀얼 리스너, 원클릭 방화벽, 6탭 WinUI 3 사용법, `jinydrive-serverd.exe` CLI 전체 명령어
- [2.3 공유 폴더 관리 & 외장 디스크 보호](./03-공유폴더-외장디스크보호.md) — 2단계 인덱싱, `OFFLINE_VOLUME` 보호, Soft-Delete/GC, 무결성·충돌·파일명 검증
- [2.4 연결 기기 권한(ACL) & 즉시 회수](./04-기기권한-ACL-회수.md) — 6자리 PIN/QR 페어링 보안, 기기×폴더 ACL 매트릭스, `REVOKED` 연쇄 정리, `UnpairDevice`

</div>

</section>
