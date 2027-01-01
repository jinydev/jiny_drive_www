---
layout: docs
title: "3.2 Windows 파일 탐색기 Cloud Files 마운트"
---

# 3.2 Windows 파일 탐색기 Cloud Files 마운트

Windows용 **JinyDrive Client (Microsoft Store MSIX)**는 OneDrive와 동일한 Windows 10/11 공식 **Cloud Files API (`cldapi.dll` + `StorageProviderSyncRootManager`)**를 사용합니다.

<section class="jd-doc-section" markdown="1">

## 주요 동작 방식

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/visuals/2d/2d_windows_server.jpg' | relative_url }}" alt="Windows 파일 탐색기 Cloud Files API 좌측 사이드바 마운트" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

MSIX 패키지 선언(`windows.cloudFiles`)을 통해 Windows 탐색기에 서버별 가상 드라이브를 자동 등록하고, 온디맨드 스트리밍과 양방향 업로드를 네이티브로 처리합니다.

</div>

<article class="jd-doc-article" markdown="1">

### 탐색기 좌측 사이드바 독립 등록 & 즉시 해제

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/visuals/2d/2d_explorer_mount.jpg' | relative_url }}" alt="Windows 파일 탐색기 좌측에 서버별 Sync Root 독립 등록" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

- **서버별 독립 마운트:** 페어링된 서버마다 `%USERPROFILE%\JinyDrive\<서버이름>`을 Sync Root로 등록해 탐색기 좌측 탐색 창에 **`JinyDrive - 맥1`**, **`JinyDrive - 윈도우1`**이 독립 표시됩니다.
- **즉시 등록 해제:** 연결 해제 또는 서버 `REVOKED` 시 `StorageProviderSyncRootManager.Unregister`로 탐색기 항목을 깔끔하게 제거합니다.

</div>
</div>

</article>

<article class="jd-doc-article" markdown="1">

### 온디맨드 스트리밍 하이드레이션 & 자동 업로드

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/visuals/2d/2d_win_cloud_hydration.jpg' | relative_url }}" alt="FETCH_DATA 온디맨드 청크 스트리밍과 FileSystemWatcher 자동 업로드" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

- **온디맨드 스트리밍 (`FETCH_DATA`):** 클라우드 전용 플레이스홀더 파일을 열면 1MB 청크 단위로 SHA-256 검증 다운로드를 수행합니다.
- **로컬 변경 자동 업로드:** 탐색기에서 생성·수정한 파일은 `FileSystemWatcher`가 감지해 서버에 자동 업로드합니다.

</div>
</div>

</article>

</section>
