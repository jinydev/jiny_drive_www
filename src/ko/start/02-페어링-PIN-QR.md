---
layout: docs
title: "1.2 6자리 PIN · QR 기기 페어링"
---

# 1.2 6자리 PIN · QR 기기 페어링

JinyDrive는 아이디/비밀번호 회원가입이나 중앙 클라우드 계정 없이 **Zero-Trust 공개키(Ed25519) 페어링**으로 서버와 클라이언트를 직접 연결합니다.

<section class="jd-doc-section" markdown="1">

## 1. 페어링 절차 (30초 완료)

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/screenshots/ko/srv_04_pairing_qr.webp' | relative_url }}" alt="6자리 PIN 및 QR 코드 30초 기기 페어링 흐름" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

서버에서 5분 유효 1회용 코드를 발급하고 클라이언트에서 자동 탐색된 서버에 요청을 보낸 뒤, 관리자가 승인하면 즉시 마운트가 완료됩니다.

</div>

<article class="jd-doc-article" markdown="1">

### 1단계 · 서버에서 페어링 코드 발급

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/srv_19_pairing_consumed.webp' | relative_url }}" alt="서버 페어링 코드 발급 및 방화벽 포트 개방" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

서버 앱(macOS / Windows)의 **`연결 기기 & 권한`** 탭에서 **`+ 새 기기 연결 (QR/PIN)`**을 클릭합니다.

- 5분간 유효한 **6자리 PIN 코드**와 **`jinydrive://pair?v=1&data=...` QR 코드**가 생성됩니다.
- *Windows 서버 최초 실행 시:* 동일 Wi-Fi의 Mac·모바일에서 연결할 수 있도록 서버 상단의 **`방화벽 허용`** 버튼을 1회 눌러 포트(`24860`, `24861`)를 열어 주세요.

</div>
</div>

</article>

<article class="jd-doc-article" markdown="1">

### 2단계 · 클라이언트 자동 탐색 및 연결 요청

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/cli_03_pairing.webp' | relative_url }}" alt="동일 LAN 자동 탐색 및 클라이언트 연결 요청" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

클라이언트 앱 상단 **`+` (서버 추가)** 버튼을 누르면 동일 Wi-Fi/LAN의 서버가 이중 탐색 방식으로 자동 발견됩니다.

- **mDNS / Bonjour (`_jinydrive._udp` · `_jinydrive._tcp`)**: macOS 서버 및 Windows 네이티브 DNS-SD 서버 동시 광고
- **UDP LAN 비콘 · 프로브 (`239.255.77.77:24861`)**: macOS · Windows 서버 모두 멀티캐스트/브로드캐스트 비콘 및 `새로고침` 즉시 프로브(`JINYDRIVE|DISCOVER|v1`) 응답 지원
- 목록에서 서버를 선택하고 **6자리 PIN**을 입력하거나(또는 수동 주소 `IP:24860` / QR 문자열 입력), **`연결 요청`**을 누릅니다.

</div>
</div>

</article>

<article class="jd-doc-article" markdown="1">

### 3단계 · 서버 관리자 승인 및 자동 마운트

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/srv_03_devices.webp' | relative_url }}" alt="서버 관리자 명시적 승인 및 자동 마운트" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

서버 화면에 표시된 요청 기기(예: `hojin의 MacBook Pro`, `Windows PC`)를 확인하고 **`[승인]`**을 누릅니다.

- 승인 즉시 TLS 인증서 지문(SHA-256 Pinning)과 Ed25519 공개키 신뢰(소유 증명 PoP 포함)가 수립됩니다.
- macOS **Finder 좌측 `위치` (`~/JinyDrive`)** 및 Windows **파일 탐색기 좌측(OneDrive 바로 아래, `%USERPROFILE%\JinyDrive`)**에 통합 **`JinyDrive > 서버 이름 > 공유 폴더`** 구조로 자동 마운트됩니다.

</div>
</div>

</article>

</section>

<section class="jd-doc-section" markdown="1">

## 2. 페어링 보안 및 문제 해결

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/screenshots/ko/cli_20_pairing_qr_mode.webp' | relative_url }}" alt="1회용 티켓 보안과 무팝업 TLS 키체인 보호" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

모든 페어링 티켓은 브루트포스 방어와 상수 시간 검증을 거치며, OS 암호 팝업 없이 안전하게 신뢰를 수립합니다.

- **1회용 티켓 & 브루트포스 차단:** 6자리 PIN/QR은 상수 시간(Constant-Time) 비교로 검증되며 첫 유효 요청 접수 시 즉시 소모됩니다. 오입력 5회 누적 시 발급된 코드는 자동 폐기됩니다.
- **무팝업 보안:** 페어링 및 QUIC/TLS 1.3 연결 과정에서 macOS 로그인 키체인 암호 팝업이나 Windows 인증서 경고창이 뜨지 않습니다.

</div>

<article class="jd-doc-article" markdown="1">

### 자주 발생하는 연결 증상별 해결 가이드

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/cli_23_settings_endpoint_sheet.webp' | relative_url }}" alt="방화벽, VLAN 및 Finder 확장 문제 해결" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

LAN 자동 탐색이 차단된 공용 Wi-Fi나 최초 Windows 방화벽 설정 시 아래 목록을 확인해 즉시 해결할 수 있습니다.

</div>
</div>

<div class="jd-doc-article-wide" markdown="1">

- **Windows 서버가 Mac 클라이언트에서 자동 탐색되지 않음**
  - Windows 서버 **`개요`** 또는 **`연결 기기 & 권한`** 탭에서 **`방화벽 허용`** 클릭 (UDP/TCP `24860`, UDP `24861` 개방) 후 클라이언트에서 새로고침하세요.
- **공용 Wi-Fi / VLAN 환경에서 멀티캐스트가 차단됨**
  - 서버 **`개요`** 탭에 표시된 `LAN IP:24860` 주소를 클라이언트 수동 입력 칸에 직접 입력해 연결하세요.
- **macOS Finder 사이드바에 드라이브가 보이지 않음**
  - **`시스템 설정 → 일반 → 로그인 항목 및 확장 프로그램 → 파일 제공업체`**에서 `JinyDrive`를 1회 활성화하세요.

</div>

</article>

</section>
