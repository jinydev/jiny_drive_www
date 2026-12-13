---
layout: docs
title: "멀티 서버 동기화"
---

# 멀티 서버 동기화 (`맥1 ⇄ 윈도우1 ⇄ 맥2`)

JinyDrive는 단일 서버에만 묶이지 않습니다. 여러 대의 Mac과 Windows PC에 서버를 설치해 두고, 클라이언트 한 대로 모든 서버에 동시 접속해 **서버 간 자료를 직접 동기화**할 수 있습니다.

```mermaid
flowchart LR
  M1["맥1 (macOS Server)<br/>Work 폴더"] <-->|QUIC + TLS 1.3| C["JinyDrive Client<br/>MultiServerSyncCoordinator"]
  W1["윈도우1 (Windows Server)<br/>Backup 폴더"] <-->|QUIC + TLS 1.3| C
  M2["맥2 (macOS Server)<br/>Studio 폴더"] <-->|QUIC + TLS 1.3| C
```

## 멀티 서버 가이드 목차

- [4.1 다중 서버 동시 연결 (맥1 · 윈도우1 · 맥2)](./01-다중서버-동시연결.md)
- [4.2 서버 간 양방향 · 단방향 동기화 규칙](./02-서버간-양방향-동기화.md)
- [4.3 CLI 자동화 가이드 (jinydrive-cli)](./03-CLI-자동화-가이드.md)
