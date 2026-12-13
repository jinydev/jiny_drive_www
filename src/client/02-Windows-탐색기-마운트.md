---
layout: docs
title: "3.2 Windows 파일 탐색기 Cloud Files 마운트"
---

# 3.2 Windows 파일 탐색기 Cloud Files 마운트

Windows용 **JinyDrive Client (Microsoft Store MSIX)**는 OneDrive와 동일한 Windows 10/11 공식 **Cloud Files API (`cldapi.dll` + `StorageProviderSyncRootManager`)**를 사용합니다.

## 주요 동작
- **탐색기 좌측 사이드바 독립 등록:** 페어링된 서버마다 `%USERPROFILE%\JinyDrive\<서버이름>`을 Sync Root로 등록해 탐색기 좌측 탐색 창에 **`JinyDrive - 맥1`**, **`JinyDrive - 윈도우1`**이 독립 표시됩니다.
- **온디맨드 스트리밍 하이드레이션 (`FETCH_DATA`):** 클라우드 전용 플레이스홀더 파일을 열면 1MB 청크 단위로 SHA-256 검증 다운로드를 수행합니다.
- **로컬 변경 자동 업로드:** 탐색기에서 생성·수정한 파일은 `FileSystemWatcher`가 감지해 서버에 자동 업로드합니다.
- **즉시 등록 해제:** 연결 해제 또는 서버 `REVOKED` 시 `StorageProviderSyncRootManager.Unregister`로 탐색기 항목을 깔끔하게 제거합니다.
