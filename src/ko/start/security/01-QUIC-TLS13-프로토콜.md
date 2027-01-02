---
layout: docs
title: "5.1 jinydrive.v1 · QUIC + TLS 1.3 통신 규격"
---

# 5.1 `jinydrive.v1` · QUIC + TLS 1.3 통신 규격

JinyDrive가 기존 가정용 NAS(SMB/WebDAV/FTP)보다 **체감 속도가 훨씬 빠르고, 공용 Wi-Fi·외부망에서도 안심하고 쓸 수 있는 이유**는 차세대 전송 표준인 **QUIC**과 최신 암호화 표준 **TLS 1.3**을 기본 통신 엔진으로 채택했기 때문입니다.

<section class="jd-doc-section" markdown="1">

## 1. 1분 개념 정리: QUIC과 TLS 1.3이 무엇인가요?

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/visuals/2d/2d_quic_streams.jpg' | relative_url }}" alt="QUIC 멀티플렉싱 스트림과 TLS 1.3 종단간 암호화 개요" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

복잡한 네트워크 용어 같지만, 핵심은 단순합니다. **QUIC은 "병목 없이 초고속으로 파일을 나르는 차세대 고속도로"**이고, **TLS 1.3은 "그 고속도로 위 모든 데이터를 금융급으로 감싸는 최신 금고 암호화"**입니다.

</div>

<article class="jd-doc-article" markdown="1">

### ⚡ QUIC (Quick UDP Internet Connections) — 차세대 초고속 전송

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/srv_01_overview.webp' | relative_url }}" alt="QUIC 독립 멀티 스트림으로 대용량 전송 중에도 탐색 즉각 반응" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

**QUIC**은 Google이 개발하고 국제 인터넷 표준화 기구(IETF)가 **HTTP/3의 공식 전송 규격(RFC 9000)**으로 채택한 차세대 프로토콜입니다. 기존 파일 공유(SMB·FTP)가 사용하는 오래된 TCP 방식의 한계를 해결합니다.

- **여러 파일을 동시에 보내도 병목 없음 (멀티플렉싱):** 기존 TCP는 패킷 하나가 손실되면 뒤따르는 모든 폴더 목록 응답까지 함께 멈추는 문제(*Head-of-Line Blocking*)가 있습니다. QUIC은 요청마다 독립 스트림을 사용하므로 **10GB 영상 업로드 중에도 다른 폴더 탐색과 문서 열기가 즉각 반응**합니다.
- **연결 시간 단축 (1-RTT / 0-RTT):** 기존 `TCP 3-Way Handshake + TLS 암호화 협상`을 하나로 통합해 연결을 여는 즉시 데이터를 주고받습니다.
- **네트워크 전환·절전 복구에 강함:** 노트북 잠자기 해제나 Wi-Fi ↔ 5G 전환으로 IP가 바뀌어도 기존 SMB처럼 드라이브가 먹통이 되지 않고 빠르게 복구됩니다.

</div>
</div>

</article>

<article class="jd-doc-article" markdown="1">

### 🔒 TLS 1.3 (Transport Layer Security 1.3) — 금융급 종단간 암호화

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/cli_01_dashboard.webp' | relative_url }}" alt="TLS 1.3 종단간 암호화, 완벽 순방향 비밀성 및 인증서 핀닝" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

**TLS 1.3**(RFC 8446)은 전 세계 온라인 뱅킹·대형 클라우드가 사용하는 **가장 최신의 강력한 전송 구간 암호화 표준**입니다. JinyDrive에서는 QUIC 계층에 기본 내장되어 모든 데이터에 강제 적용됩니다.

- **모든 통신 100% 암호화:** 파일 본문은 물론 폴더 구조·파일명·검색어까지 전송 구간 전체가 암호화되어 카페 공용 Wi-Fi나 외부 인터넷 회선에서 패킷을 가로채도 내용을 절대 볼 수 없습니다.
- **완벽 순방향 비밀성 (PFS, Perfect Forward Secrecy):** 매 세션마다 임시 암호화 키를 새로 협상해 미래에 장기 키가 노출되더라도 과거 통신 기록을 해독할 수 없습니다.
- **인증서 지문 핀닝 (MITM 방지):** 페어링 시 서버의 Ed25519 공개키로 서명된 X.509 TLS 인증서 SHA-256 지문을 고정 저장해 가짜 서버 중간자 공격(MITM)을 원천 차단합니다.

</div>
</div>

</article>

<article class="jd-doc-article" markdown="1">

### 기존 파일 공유(SMB / FTP) vs JinyDrive (`QUIC + TLS 1.3`)

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/visuals/2d/2d_smb_vs_quic_compare.jpg' | relative_url }}" alt="기존 TCP 기반 SMB/FTP 대비 QUIC + TLS 1.3 비교" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

기존 TCP 기반 파일 공유 프로토콜과 비교하면 대용량 동시 전송, 보안 기본값, 모바일/노트북 네트워크 전환 안정성에서 뚜렷한 차이를 보입니다.

</div>
</div>

<div class="jd-doc-article-wide" markdown="1">

- **대용량 전송 중 폴더 탐색**
  - **기존 SMB / FTP (TCP 기반):** 패킷 지연 시 전체 탐색이 함께 멈춤
  - **JinyDrive (QUIC + TLS 1.3):** **독립 멀티 스트림**으로 탐색·열기 즉각 반응
- **연결 수립 속도**
  - **기존 SMB / FTP (TCP 기반):** TCP + TLS 별도 협상 (지연 큼)
  - **JinyDrive (QUIC + TLS 1.3):** **통합 1-RTT 핸드셰이크**로 즉시 스트리밍 시작
- **보안 암호화**
  - **기존 SMB / FTP (TCP 기반):** FTP 평문 노출 · SMB 설정 누락 위험
  - **JinyDrive (QUIC + TLS 1.3):** **TLS 1.3 강제** + 인증서 지문 핀닝 (평문 차단)
- **Wi-Fi ↔ 5G 전환 / 절전 복구**
  - **기존 SMB / FTP (TCP 기반):** 마운트 끊김·재접속 오류 빈번
  - **JinyDrive (QUIC + TLS 1.3):** 연결 식별자 기반으로 빠른 자동 재연결
- **방화벽 엄격한 환경 호환**
  - **기존 SMB / FTP (TCP 기반):** UDP 차단 시 무관하나 평문/포트 노출
  - **JinyDrive (QUIC + TLS 1.3):** 동일 포트(`24860`)에서 **암호화 `TCP_TLS` 자동 폴백**

</div>

</article>

</section>

<section class="jd-doc-section" markdown="1">

## 2. 기술 규격: 전송 계층 · 듀얼 리스너 · 자동 탐색

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/screenshots/ko/cli_23_settings_endpoint_sheet.webp' | relative_url }}" alt="기본 포트 24860 듀얼 리스너 및 UDP 24861 자동 LAN 탐색 규격" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

`jinydrive.v1`은 평문 다운그레이드를 기본 차단하며, UDP가 제한된 기업 네트워크에서도 동일 포트(`24860`)의 암호화 `TCP_TLS`로 자동 전환됩니다.

- **프로토콜 / ALPN**: `jinydrive.v1` / ALPN `jinydrive-v1`
- **기본 수신 포트**: **`24860`** 우선 바인딩 (점유 시 동적 포트 폴백, 설정에서 수동 고정 가능)
- **암호화 전송 스택**: **QUIC + TLS 1.3 (`QUIC_TLS`)** 우선 + 암호화 **TCP + TLS 1.3 (`TCP_TLS`)** 폴백 (평문 `TCP_PLAIN` 기본 차단)
- **전 플랫폼 듀얼 리스너**: macOS(`Network.framework`) 및 Windows(Dual-Stack IPv6/IPv4) 모두 단일 포트(`24860`)에서 **UDP `QUIC_TLS`와 `TCP_TLS`를 동시 수신**
- **3중 자동 LAN 탐색**: macOS Bonjour & Windows 네이티브 DNS-SD (`_jinydrive._udp` + `_jinydrive._tcp`) + UDP LAN 멀티캐스트/브로드캐스트 비콘 & 프로브(`239.255.77.77:24861`, `JINYDRIVE|DISCOVER|v1`)
- **프레이밍 & DoS 보호 한도**: 4바이트 Big-Endian 길이 프리픽스 + UTF-8 JSON. 미인증 **64KB 상한 · 15초 타임아웃 · IP당 8연결 · 연결당 6요청**, 인증 후 **300초 유휴 · 16MB 청크 · 동시 연결 128 · 기기당 Push 구독 8 · 동시 업로드 16**

</div>

</section>

<section class="jd-doc-section" markdown="1">

## 3. 주요 RPC 목록

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/visuals/2d/2d_rpc_protocol_layers.jpg' | relative_url }}" alt="jinydrive.v1 제어, 탐색, 파일 조작, 청크 전송 및 실시간 푸시 RPC 목록" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

모든 RPC 메서드는 4바이트 길이 프리픽스 JSON 엔벨로프로 직렬화되며, 인증된 모든 요청에 Ed25519 디지털 서명이 강제됩니다.

- **제어 / 페어링** — `GetServerInfo`, `ListShares`, `PairRequest`, `CheckPairStatus`, `UnpairDevice`, `Heartbeat`
  - 서버 신원 서명 조회, PIN/QR 페어링, 클라이언트 연결 해제 자동 기기 삭제, ACL 공유 목록 및 지연시간 측정을 수행합니다.
- **탐색 / 검색** — `GetItem`, `EnumerateDir`, `GetChanges`, `SearchItems`
  - SQLite WAL 페이지네이션(500건), `change_seq` 델타, FTS5 고속 검색을 제공합니다.
- **파일 조작** — `CreateDir`, `RenameItem`, `MoveItem`, `DeleteItem`
  - `baseRevision` Optimistic Locking 검증, 원자적 수행 및 Soft-Delete를 처리합니다.
- **청크 전송** — `DownloadRange`, `InitUpload`, `UploadChunk`, `CommitUpload`
  - 1MB 청크별 SHA-256 + 최종 전체 SHA-256 검증 후 원자적 커밋을 보장합니다.
- **실시간 푸시** — `WatchChanges`
  - ACL 필터링 구독 스트림으로 공유별 `CHANGE_NOTIFICATION` 병합(coalescing)과 **`REVOKED` · `ACL_CHANGED` · `SHARE_OFFLINE` · `SERVER_RENAMED` 제어 평면 최우선 전달**을 담당합니다.

</div>

</section>
