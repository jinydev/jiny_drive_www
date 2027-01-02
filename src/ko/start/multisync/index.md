---
layout: docs
title: "멀티 서버 동기화"
---

# 멀티 서버 동기화 (`맥1 ⇄ 윈도우1 ⇄ 맥2`)

JinyDrive는 단일 서버에만 묶이지 않습니다. 집의 Intel Mac, 사무실 Windows 11 PC, 작업실 Mac mini 등 여러 대의 서버를 동시에 연결하고, 클라이언트 한 대로 **서버 간 폴더를 직접 동기화**하거나 우클릭으로 즉시 교차 복사할 수 있습니다.

<section class="jd-doc-section" markdown="1">

## 멀티 서버 아키텍처 핵심 특징

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/screenshots/ko/cli_04_multisync.webp' | relative_url }}" alt="맥1, 윈도우1, 맥2 다중 서버 QUIC 양방향 동기화 아키텍처" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

각 서버는 고유한 `Server ID`와 Ed25519 공개키로 격리된 채 하나의 클라이언트에서 통합 관리되며, `MultiServerSyncCoordinator`가 변경된 청크만 멱등 전송합니다.

```mermaid
flowchart LR
  M1["맥1 (macOS Server)<br/>Work 폴더 · 24860"] <-->|QUIC + TLS 1.3| C["JinyDrive Client<br/>MultiServerSyncCoordinator"]
  W1["윈도우1 (Windows Server)<br/>Backup 폴더 · 24860"] <-->|QUIC + TLS 1.3| C
  M2["맥2 (macOS Server)<br/>Studio 폴더 · 24860"] <-->|QUIC + TLS 1.3| C
```

</div>

<article class="jd-doc-article" markdown="1">

### 독립 가상 드라이브 마운트 & 양방향·단방향 규칙

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/cli_10_multisync_add.webp' | relative_url }}" alt="맥1, 윈도우1, 맥2 독립 탐색기 마운트 및 30초 자동 동기화" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

- **독립 가상 드라이브:** 각 서버(`맥1`, `윈도우1`, `맥2`)가 고유 `Server ID`와 Ed25519 공개키로 격리되어 Finder/탐색기에 나란히 표시됩니다.
- **양방향(⇄) · 단방향(→) 자동 규칙:** 30초 주기로 변경 시퀀스(`ChangeLog`)를 비교해 변경된 청크만 멱등 전송합니다.

</div>
</div>

</article>

<article class="jd-doc-article" markdown="1">

### 크로스 플랫폼 NFC 정규화 · 우클릭 복사 · CLI 자동화

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/cli_05_transfers.webp' | relative_url }}" alt="한글 NFC 정규화, 우클릭 교차 복사 및 CLI 백업 자동화" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

- **크로스 플랫폼 한글 NFC 정규화:** macOS(NFD)와 Windows(NFC) 간 파일명 자모 분리 충돌을 자동으로 방지하고 SHA-256 해시로 중복 전송을 건너뜁니다.
- **우클릭 교차 복사 & CLI 자동화:** GUI 파일 브라우저 우클릭 복사는 물론 `jinydrive-cli` 스크립트로 야간 백업을 자동화할 수 있습니다.

</div>
</div>

</article>

</section>

<section class="jd-doc-section" markdown="1">

## 멀티 서버 가이드 목차

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/screenshots/ko/cli_21_multisync_single_server.webp' | relative_url }}" alt="멀티 서버 상세 가이드 목차" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

다중 서버 등록 방법부터 양방향/단방향 동기화 규칙, `jinydrive-cli` 자동화 스크립트까지 아래 문서에서 확인하세요.

- [4.1 다중 서버 동시 연결 (맥1 · 윈도우1 · 맥2)](./01-다중서버-동시연결.md)
- [4.2 서버 간 양방향 · 단방향 동기화 규칙](./02-서버간-양방향-동기화.md)
- [4.3 CLI 자동화 가이드 (jinydrive-cli)](./03-CLI-자동화-가이드.md)

</div>

</section>
