---
layout: docs
title: "2.1 macOS 서버 운영 (Intel · Apple Silicon)"
---

# 2.1 macOS 서버 운영 (Intel · Apple Silicon)

`JinyDriveServer.app`과 `jinydrive-serverd`는 단일 Pure Swift 6 코드베이스로 빌드된 **Universal Binary (`arm64` + `x86_64`)**입니다.

## Intel Mac 운영 ↔ Apple Silicon 테스트 100% 동일 코드
- **단일 바이너리:** `lipo -info` 기준 `x86_64`와 `arm64`가 함께 포함되어 구형 Intel Mac(운영 서버)과 최신 Apple Silicon Mac 모두에서 Rosetta 없이 네이티브 실행됩니다.
- **열·팬 소음 제어:** 백그라운드 2단계 SHA-256 해싱 워커 수를 CPU 코어 수의 절반(`1~4`개)으로 자동 스로틀링합니다.

## 6탭 관리 대시보드 & 메뉴바 컨트롤러
1. **개요:** 실행/정지/재시작, PID, 업타임, LAN IP, `_jinydrive._udp` 포트, `ServerID` 확인.
2. **공유 폴더:** 로컬/외장 폴더 추가, 별칭 변경, 재인덱싱, Finder 열기, 해제.
3. **연결 기기 & 권한:** QR/6자리 PIN 발급, 요청 승인/거절, 기기×폴더 ACL 매트릭스, 즉시 회수.
4. **콘솔 모니터:** `jinydrive-serverd` 실시간 표준출력 모니터링.
5. **활동 로그:** 파일 변경·인증·외장 디스크 분리 감사 로그.
6. **설정:** 서버 이름(예: `맥1`), 포트, 로그인 자동 시작, 절전 방지(`IOPMAssertion`), 휴지통 정책.

## 콘솔 데몬 주요 명령어

```bash
# 서버 실행 (이름 지정)
jinydrive-serverd run --name "맥1"

# 상태 확인 / 공유 폴더 추가 / 페어링 코드 발급
jinydrive-serverd status
jinydrive-serverd share add ~/Documents/Work --alias "Work"
jinydrive-serverd pair
jinydrive-serverd pending
jinydrive-serverd approve <request-id>
```
