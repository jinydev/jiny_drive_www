---
layout: docs
title: "5.1 jinydrive.v1 · QUIC + TLS 1.3 통신 규격"
---

# 5.1 `jinydrive.v1` · QUIC + TLS 1.3 통신 규격

## 전송 계층 & 프레이밍
- **프로토콜 버전:** `jinydrive.v1` / ALPN: `jinydrive-v1` / macOS Bonjour: `_jinydrive._udp` / Windows 전용 LAN 비콘: `239.255.77.77:54861`
- **전송 스택:** macOS `Network.framework` (`NWProtocolQUIC`) 및 Windows `.NET 8 System.Net.Quic` (MsQuic) 기반 **QUIC + TLS 1.3**을 우선 사용하며, MsQuic 미지원 환경에서는 암호화된 **TCP + TLS 1.3 (`TCP_TLS`)**으로 폴백합니다. 평문 `TCP_PLAIN` 다운그레이드는 기본 차단됩니다.
- **프레이밍 & DoS 보호:** 4바이트 Big-Endian 길이 프리픽스 + UTF-8 JSON 엔벨로프. 미인증 연결은 **64KB 프레임 상한** 및 15초 유휴 타임아웃으로 제한하고, 인증 통과 후에만 16MB 청크 프레임을 허용합니다(동시 연결 상한 128).

## 주요 RPC 목록

| 분류 | 메서드 | 설명 |
| :--- | :--- | :--- |
| **제어/페어링** | `GetServerInfo`, `ListShares`, `PairRequest`, `CheckPairStatus`, `Heartbeat` | 서버 신원 조회, PIN/QR 페어링, ACL 필터링된 공유 목록 |
| **탐색/검색** | `GetItem`, `EnumerateDir`, `GetChanges`, `SearchItems` | SQLite WAL 페이지네이션(500건), `change_seq` 델타, FTS5 검색 |
| **파일 조작** | `CreateDir`, `RenameItem`, `MoveItem`, `DeleteItem` | `baseRevision` Optimistic Locking 검증 + 원자적 수행 |
| **청크 전송** | `DownloadRange`, `InitUpload`, `UploadChunk`, `CommitUpload` | 1MB 청크별 SHA-256 + 최종 전체 SHA-256 검증 후 원자적 커밋 |
| **실시간 푸시** | `WatchChanges` | 명시적 구독 스트림에만 변경/회수 이벤트 격리 전송 |
