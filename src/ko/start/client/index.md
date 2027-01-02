---
layout: docs
title: "클라이언트 매뉴얼 (Client)"
---

# 클라이언트 매뉴얼 (Client)

**JinyDrive 클라이언트**는 서버의 대용량 원본을 로컬 디스크에 모두 복사하지 않고, macOS **Finder**와 Windows **파일 탐색기** 좌측 사이드바에 클라우드 가상 드라이브로 마운트합니다. OneDrive·iCloud Drive처럼 평상시에는 클라우드 전용으로 디스크 공간을 아끼고, 필요할 때만 실시간 스트리밍하거나 원하는 기간 동안만 이 기기에 유지한 뒤 자동으로 클라우드 전용으로 복귀시킬 수 있습니다.

<section class="jd-doc-section" markdown="1">

## 1. 주요 기능 한눈에 보기

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/screenshots/ko/cli_01_dashboard.webp' | relative_url }}" alt="macOS Finder 및 Windows 파일 탐색기 좌측 사이드바 가상 마운트" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

OS 기본 파일 탐색기와 네이티브로 결합되어 별도의 웹 브라우저나 FTP 앱 없이 평소 작업하던 흐름 그대로 대용량 서버 파일을 다룹니다.

</div>

<article class="jd-doc-article" markdown="1">

### OS 탐색기 네이티브 마운트 & 홈 폴더 링크 (`~/JinyDrive`)

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/cli_02_files.webp' | relative_url }}" alt="macOS Finder 위치 마운트와 ~/JinyDrive 홈 폴더 링크" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

- **통합 3단계 OS 계층 (`JinyDrive > 서버 이름 > 공유 폴더`):** macOS `NSFileProviderReplicatedExtension`(Finder 좌측 통합 `JinyDrive`)과 Windows Cloud Files API(탐색기 좌측 **OneDrive 바로 아래**, Store MSIX & 독립형 `.exe` 모두 지원)가 1:1 동일한 폴더 구조를 제공합니다.
- **짧은 홈 경로 (`~/JinyDrive` · `%USERPROFILE%\JinyDrive`):** 터미널·IDE·앱에서 바로 접근하며, 서버 가상 별칭을 변경해도 링크가 깨지지 않습니다. 일반 연결 해제 시 로컬 작업 파일이 안전하게 보존됩니다(타 서버 루트와 완전 격리).

</div>
</div>

</article>

<article class="jd-doc-article" markdown="1">

### 우클릭 오프라인 유지 · 기간 지정 자동 클라우드 전환

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/cli_15_files_custom_pin_sheet.webp' | relative_url }}" alt="기간 지정 오프라인 유지와 만료 시 자동 클라우드 전환" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

- **우클릭 원클릭 제어 (macOS Finder · Windows 탐색기 모두):** Finder와 Windows 파일 탐색기(MSIX · 독립형 EXE 모두) 우클릭 메뉴에서 `항상 이 기기에 유지`, `일정 기간 이 기기에 유지`, `클라우드 전용으로 전환(공간 확보)`, `지금 동기화`를 즉시 실행합니다.
- **자동 공간 회수:** 24시간 · 7일 · 30일 · 90일 · 직접 지정(`1~365일` / 만료 일시) 보관 후 만료 시 자동으로 클라우드 전용으로 복귀합니다(미동기화 수정 파일은 절대 보호).

</div>
</div>

</article>

<article class="jd-doc-article" markdown="1">

### 실시간 대시보드 · 고속 검색 · 충돌 해결 센터

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/cli_14_files_search.webp' | relative_url }}" alt="실시간 대시보드, FTS5 검색 및 Optimistic Locking 충돌 해결 센터" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

- **대시보드 & 파일 브라우저:** 연결 상태·응답 지연(ms)·TLS Pinning 모니터링, 서버 FTS5 고속 검색, 드래그 앤 드롭 업로드·이동, 서버 간 교차 복사를 지원합니다.
- **충돌 해결 & 안전 보호:** Optimistic Locking 기반 충돌 사본 자동 분기와 미연결(고아) Finder 드라이브 백업 후 안전 제거를 제공합니다.

</div>
</div>

</article>

</section>

<section class="jd-doc-section" markdown="1">

## 2. 플랫폼별 클라이언트 지원 기능 비교

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/visuals/2d/2d_mobile_sync.jpg' | relative_url }}" alt="macOS, Windows, iOS, iPadOS, Android 5대 플랫폼 무료 클라이언트 비교" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

모든 클라이언트 앱은 5대 플랫폼에서 **개인 1대 서버 연결 기준 영구 무료($0)**(다중 서버 2대+ 유료 확장)로 제공되며, **7개 언어 네이티브 UI**로 동일한 서버(`맥1`, `윈도우1`, `맥2`)에 동시 연결할 수 있습니다.

- **macOS (`JinyDrive.app` · App Store / DMG)**
  - **OS 통합 방식:** Finder 통합 `JinyDrive > 서버 > 공유` + `~/JinyDrive`
  - **온디맨드 열람:** 1MB 청크 · Quick Look · macOS 패키지(`.pages`/`.key`) 지원
  - **오프라인 유지:** Finder 우클릭 · 24시간~365일 자동 공간 회수
  - **이전 & 멀티 서버:** 암호화 `.jinydrive-handoff` 이전 · 복수 서버 ⇄ 동기화
- **Windows (`JinyDrive` · MSIX & 독립형 EXE)**
  - **OS 통합 방식:** 탐색기 OneDrive 바로 아래 `JinyDrive > 서버 > 공유` (`%USERPROFILE%\JinyDrive`)
  - **온디맨드 열람:** `FETCH_DATA` 실시간 하이드레이션 · 실시간 `WatchChanges`
  - **오프라인 유지:** 탐색기 우클릭 계층 메뉴 · 24시간~365일 자동 회수 (15초 스위퍼)
  - **이전 & 멀티 서버:** 암호화 `.jinydrive-handoff` 이전 · 복수 서버 ⇄ 동기화
- **iOS / iPadOS**
  - **OS 통합 방식:** Apple 기본 파일(Files) 앱 네이티브 통합
  - **온디맨드 열람:** 로컬 미디어 스트림 프록시
  - **오프라인 유지:** 폴더·파일 오프라인 저장
  - **이전 & 멀티 서버:** 복수 서버 자유 전환
- **Android**
  - **OS 통합 방식:** 전용 브라우저 + SAF(Storage Access Framework) 연동
  - **온디맨드 열람:** 온디맨드 스트리밍 열람
  - **오프라인 유지:** 오프라인 저장 · 사진 자동 백업
  - **이전 & 멀티 서버:** 복수 서버 자유 전환

</div>

</section>

<section class="jd-doc-section" markdown="1">

## 3. 클라이언트 가이드 목차

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/screenshots/ko/cli_09_menubar.webp' | relative_url }}" alt="클라이언트 상세 가이드 목차" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

운영체제별 탐색기 마운트 방법과 기간 지정 오프라인 유지·충돌 해결 가이드를 확인하세요.

- [3.1 macOS Finder 좌측 사이드바 마운트 & 홈 폴더 링크](./01-macOS-Finder-마운트.md)
- [3.2 Windows 파일 탐색기 Cloud Files 마운트](./02-Windows-탐색기-마운트.md)
- [3.3 오프라인 유지(기간 지정) · 로컬 캐시 · 충돌 해결 센터](./03-오프라인핀-캐시-충돌해결.md)

</div>

</section>

{% include screenshot_gallery.html scope="client" lang="ko" %}
