---
layout: docs
title: "2.4 연결 기기 권한(ACL) & 즉시 회수"
---

# 2.4 페어링 보안 · 접속 허용 기간 · 권한(ACL) & 즉시 회수

JinyDrive 서버는 외부 계정이나 중앙 인증 서버 없이 **1회용 6자리 PIN/QR 페어링 + 관리자 수동 승인(접속 허용 기간 지정) + Ed25519 공개키 서명**으로 기기를 신뢰하고, 공유 폴더 단위 세분화 권한(ACL), 만료 자동 회수 및 즉시 회수(`REVOKED`)를 제공합니다.

<section class="jd-doc-section" markdown="1">

## 1. Zero-Trust 페어링 보안 절차

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/screenshots/ko/srv_16_devices_empty.webp' | relative_url }}" alt="Zero-Trust 1회용 6자리 PIN 및 QR 코드 페어링 보안" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

페어링 코드는 5분 유효 1회용 티켓으로 동작하며, 브루트포스 차단과 소유 증명(PoP) 검증, 서버 관리자의 최종 수동 승인을 모두 통과해야 연결이 열립니다.

1. **5분 유효 1회용 티켓 발급 (`+ 새 기기 연결 (QR/PIN)` / `jinydrive-serverd pair`):** 암호학적 난수로 생성된 **6자리 PIN**과 **256비트 토큰**이 포함된 `jinydrive://pair?v=1&data=...` QR 코드를 발급합니다. 첫 유효 연결 요청 접수 시 즉시 소모됩니다.
2. **브루트포스 차단 & 소유 증명(PoP) · 리플레이 격리:** PIN과 토큰은 **상수 시간(Constant-Time) 비교**로 검증되며 **5회 오입력** 시 티켓이 즉시 폐기(`RATE_LIMITED`)됩니다. 활성 티켓이 없을 때는 리플레이 메모리를 할당하지 않으며 `PairRequest`·`CheckPairStatus`·인증 RPC 리플레이 맵을 완전히 분리해 DoS를 차단합니다.
3. **승인 대기 큐 & `CheckPairStatus` 소유 증명(PoP):** 대기 요청은 최대 16건 보관되며, `PairRequest`와 `CheckPairStatus` 모두 Ed25519 소유 증명 서명과 타임스탬프(±60초)·리플레이 검증을 통과해야 응답합니다.
4. **관리자 명시적 승인 및 접속 허용 기간 지정 (`승인` / `연결 승인`):** **`연결 기기 & 권한`** 탭(주황 배지/알림 배너) 또는 CLI(`jinydrive-serverd approve <request-id> [--readonly] [--expires-hours <N> | --expires-days <N>]`)에서 관리자가 **접속 허용 기간(`무기한`, `1시간`, `24시간`, `7일`, `30일`, `90일`, `1~365일 직접 지정`)**을 선택해 승인해야 접근 권한이 부여됩니다.

</div>

</section>

<section class="jd-doc-section" markdown="1">

## 2. 클라이언트 접속 허용 기간 설정 & 자동 만료 회수

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/screenshots/ko/srv_18_devices_custom_expiry_sheet.webp' | relative_url }}" alt="기기 연결 승인 시 접속 허용 기간 설정 및 만료 시 자동 회수" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

외부 협력사, 단기 프로젝트 팀원, 임시 출장용 노트북처럼 **특정 기간 동안만 서버 접근을 허용**해야 할 때, 관리자가 만료 일정을 일일이 기억해 수동으로 회수할 필요 없이 **서버가 자동으로 접근을 차단하고 세션을 절단**합니다. *(macOS 서버 · Windows 서버 100% 동일 지원)*

- **승인 시 선택 프리셋**: `무기한 (제한 없음)` · `1시간` · `24시간 (1일)` · `7일` · `30일` · `90일` · `직접 지정 (1~365일)` 중 선택해 승인합니다.
- **승인 후 실시간 변경**: 활성 기기 카드의 **`허용 기간`** 버튼(macOS 메뉴 / Windows 다이얼로그) 또는 CLI `set-expiry`로 언제든 기간을 연장·단축하거나 무기한으로 전환할 수 있습니다.
- **이중 Fail-Closed 차단**: ① 모든 인증 RPC·`TouchDevice`·`WatchChanges` 푸시에서 만료 시각을 즉시 검사하고, ② **15초 주기 백그라운드 만료 스위퍼**가 만료 기기를 원자적으로 `REVOKED`로 전환합니다.
- **만료 시 자동 연쇄 정리**: 대상 기기에 최우선 `REVOKED` 푸시 전송(150ms 플러시 유예) → 소켓 강제 절단 → 진행 중 업로드 세션/임시 `.part` 제거 → 클라이언트 캐시·탐색기 도메인 자동 제거 순으로 정리됩니다.
- **경합 안전성 (Race-Free)**: 관리자가 만료 직전 기간을 연장한 경우, 조건부 원자 SQL(`WHERE access_expires_at_ms <= now`)로 연장된 기기가 오회수되는 현상을 원천 방지합니다.

```bash
# macOS / Windows 서버 CLI — 기한부 승인 및 사후 연장/무기한 전환
jinydrive-serverd approve <request-id> --expires-days 7
jinydrive-serverd approve <request-id> --readonly --expires-hours 24

# 등록 기기 목록 및 남은 허용 기간 조회
jinydrive-serverd devices

# 활성 기기의 접속 허용 기간 연장 또는 무기한 전환
jinydrive-serverd set-expiry <device-id> --days 30
jinydrive-serverd set-expiry <device-id> --unlimited
```

</div>

</section>

<section class="jd-doc-section" markdown="1">

## 3. 기기 × 공유 폴더 세분화 ACL 매트릭스

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/screenshots/ko/srv_03_devices.webp' | relative_url }}" alt="공유 폴더별 읽기/쓰기, 읽기 전용, 접근 차단 ACL 권한 매트릭스" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

승인된 기기마다 공유 폴더별로 독립된 접근 권한을 부여할 수 있으며, 변경 즉시 DB에 저장되고 연결된 클라이언트에 **`ACL_CHANGED`** Push 이벤트가 실시간 전송됩니다.

- **`READ_WRITE` (읽기/쓰기)**
  - **허용 범위:** 읽기·탐색·검색 허용 / 업로드·수정·삭제 허용
  - **클라이언트 동작:** Finder / 파일 탐색기에서 자유롭게 열람·편집·업로드·삭제할 수 있습니다.
- **`READ` (읽기 전용)**
  - **허용 범위:** 읽기·탐색·검색 허용 / 업로드·수정·삭제 차단
  - **클라이언트 동작:** 읽기 전용으로 표시되며 쓰기·수정·삭제 요청 시 서버가 `FORBIDDEN`으로 거부합니다.
- **`NONE` (접근 차단)**
  - **허용 범위:** 읽기·탐색·검색 차단 / 업로드·수정·삭제 차단
  - **클라이언트 동작:** 해당 기기의 `ListShares` 목록 및 탐색기에서 완전히 숨겨집니다.

</div>

<article class="jd-doc-article" markdown="1">

### GUI · CLI 실시간 권한 전환 & Cross-Share 격리

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/srv_20_activity_security_filter.webp' | relative_url }}" alt="GUI와 CLI에서의 실시간 ACL 변경 및 IDOR 방어" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

- **GUI 변경:** macOS·Windows 서버 **`연결 기기 & 권한`** 탭의 각 기기 카드 아래 폴더별 선택기에서 즉시 전환합니다.
- **Cross-Share IDOR · 매 청크/커밋 서버 측 검증 & Push 격리:** 모든 파일·검색·다운로드·업로드(`InitUpload`/`UploadChunk`/`CommitUpload`)·삭제 RPC는 서버 측에서 매 요청마다 쓰기 ACL, 대상 `itemId`의 `shareId` 소속, 업로드 세션 기기 소유권을 재검증합니다. `WatchChanges` 실시간 알림도 읽기 권한이 있는 기기에만 선별 전송됩니다.

</div>
</div>

<div class="jd-doc-article-wide" markdown="1">

```powershell
# Windows 서버 CLI에서 특정 기기의 공유 폴더 권한 실시간 변경
jinydrive-serverd.exe acl <device-id> <share-id> READ
jinydrive-serverd.exe acl <device-id> <share-id> NONE
```

</div>

</article>

</section>

<section class="jd-doc-section" markdown="1">

## 4. 즉시 회수 (`REVOKED`) & 목록 삭제

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/screenshots/ko/srv_17_devices_revoked.webp' | relative_url }}" alt="원격 REVOKED 접근 회수와 클라이언트 자동 정리" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

분실된 노트북이나 접근을 종료할 기기에서 서버 관리자가 **`접근 회수 (Revoke)`**(또는 CLI `jinydrive-serverd.exe revoke <device-id>`)를 실행하면 서버 차단부터 클라이언트 자동 정리까지 연쇄 동작합니다.

1. **제어 평면 최우선 차단 & 즉시 소켓 절단:** 해당 기기 공개키 상태를 `REVOKED`로 전환하고, 대량 `CHANGE_NOTIFICATION` 버스트보다 최우선 순위인 제어 큐로 `REVOKED` 이벤트를 전송(150ms 플러시 유예)한 뒤 모든 활성 QUIC/TCP 연결을 즉시 강제 절단(`QuicStream.Abort`)합니다.
2. **클라이언트 자동 보안 삭제:** 클라이언트가 `REVOKED`를 감지하는 즉시 등록된 서버 프로필, 로컬 캐시·오프라인 유지 파일, 서버 간 동기화 규칙(진행 중 작업 즉시 취소), macOS **Finder 통합 도메인** 내 해당 서버 폴더 / Windows **탐색기 Sync Root**를 자동 제거합니다.
3. **목록 정리 및 안전한 재페어링:** Windows 서버에서는 `REVOKED` 기기의 **`목록에서 삭제`**(`remove-device`)로 기록을 정리할 수 있으며, 추후 동일 기기를 다시 연결할 때 새 PIN/QR 승인으로 충돌 없이 안전하게 갱신됩니다.

</div>

</section>

<section class="jd-doc-section" markdown="1">

## 5. 클라이언트 주도 연결 해제 (`UnpairDevice` 자동 정리)

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/screenshots/ko/cli_13_dashboard_paused_update.webp' | relative_url }}" alt="클라이언트 주도 UnpairDevice 연결 해제와 로컬 작업 파일 보존" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

사용자가 클라이언트 앱(`캐시 및 설정 → 연결 해제`)이나 `jinydrive-cli disconnect`로 서버 연결을 해제하면, 로컬 프로필을 지우기 전에 먼저 Ed25519 서명된 **`UnpairDevice`** RPC를 서버에 전송합니다.

- **서버 기기 목록 자동 삭제:** 서버는 서명된 본인 기기의 레코드, ACL 권한, 진행 중이던 업로드 세션을 DB에서 즉시 삭제하고 활성 연결을 정리하며, 서버 대시보드의 **연결 기기 목록을 실시간으로 갱신**합니다.
- **클라이언트 작업 파일 보존 (macOS · Windows):** 일반 연결 해제 시 macOS `~/JinyDrive`와 Windows `%USERPROFILE%\JinyDrive`에 다운로드·수정하던 로컬 파일이 안전하게 보존되며, 다른 활성 서버의 동기화 루트는 절대 침범하거나 덮어쓰지 않습니다.
- **오프라인 폴백:** 서버가 꺼져 있거나 네트워크에 연결되어 있지 않아도 클라이언트의 로컬 연결 해제와 파일 보존은 중단 없이 완료됩니다.

</div>

</section>
