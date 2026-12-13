---
layout: docs
title: "3.1 macOS Finder 좌측 사이드바 마운트"
---

# 3.1 macOS Finder 좌측 사이드바 마운트

`JinyDrive.app`은 Apple 공식 **`NSFileProviderReplicatedExtension`** (`JinyDriveFileProvider.appex`)을 내장하고 있어 커널 확장 없이 Finder에 네이티브 통합됩니다.

## 주요 동작
- **Finder 좌측 `위치` 사이드바 자동 표시:** 서버와 페어링되면 `~/Library/CloudStorage/JinyDrive-<서버이름>`으로 마운트되고 Finder 좌측 `위치`에 즉시 나타납니다.
- **실시간 양방향 동기화:** Finder에서 새 폴더를 만들거나 파일을 드래그·저장·삭제하면 서버 원본 폴더에 즉시 반영됩니다.
- **상단 메뉴바 실시간 상태 아이콘:**
  - 초록(연결됨) / 파랑(동기화·전송 중) / 주황(충돌 또는 오프라인 주의) / 회색(연결 없음)
  - 메뉴바 팝오버에서 연결된 각 서버(`맥1`, `윈도우1`, `맥2`)의 **`Finder`** 바로 열기, **`지금 동기화`**, **`캐시 비우기`** 제공.
- **App Group 공유 DB:** `JinyDrive.app`과 `JinyDriveFileProvider.appex`가 `7837Y59K5X.group.com.jinydrive.shared` 컨테이너의 SQLite WAL DB(`sqlite3_busy_timeout(5000)`)를 안전하게 공유합니다.
