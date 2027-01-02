---
layout: docs
title: "보안 및 프로토콜"
---

# 보안 및 프로토콜 (`jinydrive.v1`)

JinyDrive는 개인 스토리지의 모든 파일과 메타데이터를 외부 제3자 서버에 위탁하지 않습니다. **전송 계층(QUIC + TLS 1.3 / 암호화 TCP_TLS)**과 **애플리케이션 계층(Ed25519 요청 서명 + SHA-256 청크 검증 + Nonce 리플레이 차단)**의 다층 제로트러스트 보안을 기본 적용합니다.

<section class="jd-doc-section" markdown="1">

## 보안 계층 한눈에 보기

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/screenshots/ko/srv_03_devices.webp' | relative_url }}" alt="JinyDrive 다층 제로트러스트 보안 계층 아키텍처" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

네트워크 전송, 로컬 암호키 보관, API 요청 검증, 파일시스템 격리까지 5단계 심층 방어(Defense in Depth)로 개인 파일을 보호합니다.

</div>

<article class="jd-doc-article" markdown="1">

### 전송 암호화 · 인증서 핀닝 & 무팝업 로컬 키 보호

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/srv_01_overview.webp' | relative_url }}" alt="QUIC TLS 1.3 핀닝과 격리 키체인·DPAPI 암호화 보호" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

- **전송 암호화 & 핀닝:** 기본 포트 `24860`에서 `QUIC_TLS` + `TCP_TLS` 동시 수신(평문 다운그레이드 차단) 및 서버 Ed25519 서명 기반 X.509 SHA-256 지문 핀닝을 적용합니다.
- **무팝업 로컬 키 보호:** macOS 앱 전용 격리 키체인(`jinydrive_tls.keychain-db`, `0600`)과 Windows DPAPI (`CryptProtectData`, `CurrentUser`)로 OS 팝업 없이 키를 보호합니다.

</div>
</div>

</article>

<article class="jd-doc-article" markdown="1">

### 요청 서명 · 리플레이 차단 · 경로/IPC 격리

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/srv_20_activity_security_filter.webp' | relative_url }}" alt="Ed25519 전자서명, Nonce 리플레이 차단 및 ACL·IPC 격리" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

- **요청 서명 & 리플레이 차단:** 모든 RPC 요청 `requestId:timestampMs:method:payload` Ed25519 전자서명과 ±60초 타임스탬프 + 2분 Nonce 캐시로 재전송 공격을 차단합니다.
- **격리 & 접근 제어:** Cross-Share IDOR 차단, 심볼릭 링크/NTFS ReparsePoint 탈출 차단, 기기×폴더 ACL 및 즉시 `REVOKED`, macOS `0600` UDS / Windows `CurrentUserOnly` Named Pipe IPC 격리를 적용합니다.

</div>
</div>

</article>

</section>

<section class="jd-doc-section" markdown="1">

## 보안 가이드 목차

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/screenshots/ko/srv_17_devices_revoked.webp' | relative_url }}" alt="QUIC, TLS 1.3 및 Ed25519 상세 보안 문서 안내" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

QUIC과 TLS 1.3의 쉬운 개념 해설부터 `jinydrive.v1` 프로토콜 상세 규격, 격리 키체인·Ed25519 설계까지 확인하세요.

- [5.1 jinydrive.v1 · QUIC + TLS 1.3 통신 규격](./01-QUIC-TLS13-프로토콜.md) — QUIC·TLS 1.3 쉬운 개념 정리, 듀얼 리스너, LAN 탐색(`_jinydrive._udp` / UDP `24861`), 청크 무결성 검증
- [5.2 무팝업 격리 TLS 키체인 & Ed25519 인증](./02-격리키체인-Ed25519-인증.md) — 격리 키체인/DPAPI 구조, 1회용 PIN/QR 페어링, 리플레이·IDOR 방어 설계

</div>

</section>
