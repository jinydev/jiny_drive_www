---
layout: docs
title: "4.3 CLI 자동화 가이드 (jinydrive-cli)"
---

# 4.3 CLI 자동화 가이드 (`jinydrive-cli`)

macOS와 Windows 모두 동일한 명령 체계를 갖는 **`jinydrive-cli`**를 제공해 백업 스크립트나 자동화 파이프라인에 바로 통합할 수 있습니다.

## 주요 명령어

```bash
# 1. 맥1 및 윈도우1 페어링
jinydrive-cli pair 192.168.0.10:55001 --pin 123456
jinydrive-cli pair 192.168.0.20:55002 --pin 654321

# 2. 연결된 서버 및 공유 폴더 ID 확인
jinydrive-cli servers
jinydrive-cli shares "맥1"
jinydrive-cli shares "윈도우1"

# 3. 서버 간 양방향 동기화 실행 (macOS ⇄ Windows 완전 호환)
jinydrive-cli sync-servers "맥1" <맥1_공유ID> "윈도우1" <윈도우1_공유ID> --bidirectional

# 4. 단방향 백업 실행
jinydrive-cli sync-servers "맥1" <맥1_공유ID> "맥2" <맥2_공유ID> --one-way
```
