---
layout: docs
title: "4.3 CLI 자동화 가이드 (jinydrive-cli)"
---

# 4.3 CLI 자동화 가이드 (`jinydrive-cli`)

macOS와 Windows 모두 동일한 명령 체계를 갖는 **`jinydrive-cli`**를 제공해 백업 스크립트, `cron`/`launchd`, Windows 작업 스케줄러, CI 파이프라인에 바로 통합할 수 있습니다.

<section class="jd-doc-section" markdown="1">

## 1. 페어링 · 서버 조회 · 자동 동기화 명령어

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/screenshots/ko/srv_05_console.webp' | relative_url }}" alt="jinydrive-cli 자동화 백업 파이프라인과 서버 간 동기화 스크립트" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

GUI를 열지 않고도 터미널이나 PowerShell에서 여러 서버를 페어링하고 양방향·단방향 동기화를 즉시 실행할 수 있습니다.

</div>

<article class="jd-doc-article" markdown="1">

### 서버 페어링 및 공유 폴더 ID 조회

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/cli_03_pairing.webp' | relative_url }}" alt="CLI에서 6자리 PIN으로 다중 서버 페어링" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

서버의 `IP:24860` 주소와 6자리 PIN으로 CLI 클라이언트를 페어링한 뒤, 등록된 서버 목록과 각 공유 폴더 ID를 조회합니다.

</div>
</div>

<div class="jd-doc-article-wide" markdown="1">

```bash
# 1. 맥1 및 윈도우1 페어링 (기본 포트 24860)
jinydrive-cli pair 192.168.0.10:24860 --pin 123456
jinydrive-cli pair 192.168.0.20:24860 --pin 654321

# 2. 연결된 서버 및 공유 폴더 ID 확인
jinydrive-cli servers
jinydrive-cli shares "맥1"
jinydrive-cli shares "윈도우1"
```

</div>

</article>

<article class="jd-doc-article" markdown="1">

### 서버 간 양방향 · 단방향 동기화 실행

<div class="jd-doc-article-grid">
<figure class="jd-doc-article-media">
<img src="{{ '/assets/img/screenshots/ko/cli_04_multisync.webp' | relative_url }}" alt="CLI 명령어로 macOS와 Windows 서버 간 양방향 및 단방향 자동 동기화" loading="lazy">
</figure>
<div class="jd-doc-article-body" markdown="1">

`--bidirectional` 또는 `--one-way` 플래그로 macOS와 Windows 서버 간 증분 동기화를 1줄 명령어로 수행합니다. SHA-256 일치 파일은 자동으로 스킵됩니다.

</div>
</div>

<div class="jd-doc-article-wide" markdown="1">

```bash
# 3. 서버 간 양방향 동기화 실행 (macOS ⇄ Windows 완전 호환, 3-way 충돌 보존)
jinydrive-cli sync-servers "맥1" <맥1_공유ID> "윈도우1" <윈도우1_공유ID> --bidirectional

# 4. 단방향 백업 실행 (덮어쓰기 전 대상 자동 백업 · 야간 크론/작업 스케줄러 추천)
jinydrive-cli sync-servers "맥1" <맥1_공유ID> "맥2" <맥2_공유ID> --one-way
```

</div>

</article>

<article class="jd-doc-article" markdown="1">

### LAN 탐색 · 오프라인 핀 · 암호화 마이그레이션(`.jinydrive-handoff`) 명령어

<div class="jd-doc-article-wide" markdown="1">

- **`jinydrive-cli discover`**: 동일 LAN의 JinyDrive 서버를 mDNS + UDP `24861` 프로브로 즉시 탐색합니다.
- **`jinydrive-cli pin <서버> <공유ID> <항목ID> [--days 7]`**: 지정 항목을 기간 지정(또는 무기한) 오프라인 로컬 유지 대상으로 고정합니다.
- **`jinydrive-cli unpin` / `expire-pins` / `evict`**: 오프라인 유지 해제, 만료 항목 즉시 정리 및 미고정 로컬 캐시 비우기를 실행합니다.
- **`jinydrive-cli handoff-export <출력.jinydrive-handoff>`**: Ed25519 신원·서버 목록·TLS 핀을 암호화(PBKDF2 600k + AES-256-GCM)해 내보냅니다.
- **`jinydrive-cli handoff-import <파일.jinydrive-handoff>`**: 암호화된 `.jinydrive-handoff` 패키지로 새 PC에 재페어링 없이 연결 정보를 복원합니다.
- **`jinydrive-cli disconnect <서버>`**: 서버에 `UnpairDevice` 전송 후 안전하게 연결을 해제합니다(로컬 작업 파일 보존).

</div>

</article>

</section>
