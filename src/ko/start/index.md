---
layout: docs
title: "시작하기 (Start)"
---

# 시작하기 (Start) — JinyDrive 통합 사용자 매뉴얼

JinyDrive는 **서버 앱 1대 이상**과 **클라이언트 앱 1대 이상**을 5분 유효 6자리 PIN 또는 QR 코드로 페어링하는 즉시 동작합니다. 복잡한 포트포워딩·Docker·SMB 설정 없이 5분 안에 **기업용 5중 무손실(Zero Data Loss) 개인·팀 클라우드 드라이브**를 구성할 수 있습니다.

> **한눈에 보는 JinyDrive 핵심 기술 특징**:
> - **통합 OS 드라이브 계층**: macOS Finder(`~/JinyDrive`)와 Windows 파일 탐색기(OneDrive 바로 아래, `%USERPROFILE%\JinyDrive`) 모두 **`JinyDrive > 서버 이름 > 공유 폴더 > 하위 폴더`** 1:1 동일 구조 제공 (Windows Store MSIX · 독립 설치판 `.exe` 모두 완벽 지원)
> - **기업용 5중 무손실 보호**: 외장 SSD `OFFLINE_VOLUME` 동결 · **대량 삭제 보호 회로(≥50개 & ≥90% 차단)** · `F_FULLFSYNC`/`FlushFileBuffers` 전원 차단 내구성 · `baseRevision` 낙관적 잠금 충돌 분기 · 연결 해제 시 로컬 안전 보존
> - **실시간 푸시 & Zero-Trust 보안**: 단일 포트 `24860` 듀얼 리스너(`QUIC_TLS + TCP_TLS`) · 실시간 `WatchChanges` 제어 평면 우선 큐(`REVOKED`/`SERVER_RENAMED`/`ACL_CHANGED`) · Ed25519 무중단 TLS 인증서 순환 · 암호화 `.jinydrive-handoff` 이전 · **7개 언어 네이티브 UI**

<section class="jd-doc-section" markdown="1">

## 빠른 시작 3단계

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/screenshots/ko/srv_01_overview.webp' | relative_url }}" alt="JinyDrive 빠른 시작 3단계 — 서버 설치, 기기 페어링, 탐색기 마운트" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

보유한 Mac이나 Windows PC에 서버를 켜고 클라이언트에서 6자리 PIN 또는 QR 코드를 입력하면, OS 기본 탐색기에 즉시 클라우드 드라이브가 연결됩니다.

> **설치 패키지가 필요하신가요?** [다운로드 센터](/ko/download.html)에서 macOS Universal Binary, Windows Store MSIX, Windows 독립 설치판(`Setup.exe` / `Portable.zip` + `jinydrive-serverd.exe`), 모바일 앱 정보를 한눈에 확인할 수 있습니다.

</div>

<article class="jd-doc-article" markdown="1">

### 1단계 · 서버 설치 및 공유 폴더 지정

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/srv_13_shares_empty.webp' | relative_url }}" alt="macOS 및 Windows 서버 설치 및 공유 폴더 지정" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

파일을 보관할 Mac(`JinyDriveServer.app`) 또는 Windows PC(`JinyDrive Server`)에 서버를 설치하고 공유 폴더를 지정합니다.

- 기본 포트 **`24860`**에 QUIC + TLS 1.3 리스너가 자동 바인딩됩니다.
- Windows 서버는 상단 **`방화벽 허용`** 원클릭만으로 LAN 탐색과 파일 전송 포트가 개방됩니다.

</div>
</div>

</article>

<article class="jd-doc-article" markdown="1">

### 2단계 · 6자리 PIN / QR 기기 페어링

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/srv_04_pairing_qr.webp' | relative_url }}" alt="Zero-Trust 6자리 PIN 및 QR 기기 페어링" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

접속할 클라이언트(Mac · Windows · iOS · Android)에서 자동 탐색된 서버를 선택하고 1회용 6자리 PIN 또는 QR 코드로 연결을 요청합니다.

- 서버 관리자가 직접 **`승인`**을 클릭해야 연결이 활성화되는 Zero-Trust 보안 구조입니다.
- 회원가입·클라우드 계정·OS 키체인 암호 팝업 없이 Ed25519 공개키 신뢰가 수립됩니다.

</div>
</div>

</article>

<article class="jd-doc-article" markdown="1">

### 3단계 · 탐색기 마운트 & 멀티 서버 확장

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/cli_01_dashboard.webp' | relative_url }}" alt="Finder 및 Windows 파일 탐색기 네이티브 마운트" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

승인 즉시 macOS Finder `위치`(`~/JinyDrive`) 또는 Windows 파일 탐색기 좌측(OneDrive 바로 아래, `%USERPROFILE%\JinyDrive`)에 **`JinyDrive > 서버 이름 > 공유 폴더`** 구조로 자동 마운트됩니다.

- 서버에서 OS 컴퓨터 이름을 바꾸지 않고 **가상 드라이브 별칭**을 변경하면 모든 클라이언트에 실시간(`SERVER_RENAMED`)으로 반영됩니다.
- 서버가 2대 이상(`맥1`, `윈도우1`, `맥2`)이면 **`서버 간 동기화`**로 양방향 3-way 충돌 보존·단방향 덮어쓰기 전 백업까지 자동화할 수 있습니다.

</div>
</div>

</article>

</section>

<section class="jd-doc-section" markdown="1">

## 상세 가이드 목차

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/screenshots/ko/cli_04_multisync.webp' | relative_url }}" alt="JinyDrive 시작하기 상세 가이드 안내" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

플랫폼별 설치 방법부터 페어링 보안, 운영체제 간 호환성까지 아래 상세 문서에서 단계별로 확인하세요.

- [1.1 설치 및 플랫폼 구성](./01-설치-및-구성.md) — macOS · Windows (MSIX / 독립형) · iOS · Android 설치 및 초기 권한 설정
- [1.2 6자리 PIN · QR 기기 페어링](./02-페어링-PIN-QR.md) — 동일 LAN 자동 탐색, 수동 IP:24860 연결, 서버 관리자 승인 흐름
- [1.3 5대 플랫폼 호환성 가이드](./03-플랫폼별-지원.md) — 운영체제별 최소 요구 사양 및 지원 기능 매트릭스
- [2. 서버 운영 매뉴얼 (Mac · Windows)](./server/index.md) — CLI 없는 GUI 6탭 대시보드, macOS/Windows 상세 운영, 외장 디스크 보호, 기기 권한(ACL) 및 즉시 회수
- [3. 클라이언트 매뉴얼 (Finder · 탐색기)](./client/index.md) — macOS Finder 좌측 마운트 & `~/JinyDrive`, Windows Cloud Files, 기간 지정 오프라인 유지 · 충돌 해결 센터
- [4. 멀티 서버 동기화 매뉴얼](./multisync/index.md) — `맥1 ⇄ 윈도우1 ⇄ 맥2` 다중 서버 동시 연결, 양방향·단방향 규칙, `jinydrive-cli` 자동화
- [5. 보안 · QUIC + TLS 1.3 매뉴얼](./security/index.md) — QUIC·TLS 1.3 개념 해설, `jinydrive.v1` 규격, 무팝업 격리 키체인 & Ed25519 인증

</div>

</section>

{% include screenshot_gallery.html scope="all" lang="ko" %}
