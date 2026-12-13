---
layout: docs
title: "2.2 Windows 서버 운영 (Microsoft Store MSIX)"
---

# 2.2 Windows 서버 운영 (Microsoft Store MSIX)

Windows용 **JinyDrive Server**는 **.NET 8 + WinUI 3 + MSIX** 기반으로 Microsoft Store 공식 배포에 맞춰 설계되었으며, `x64`와 `ARM64`(Surface Pro / Snapdragon X) 아키텍처를 모두 지원합니다.

## 핵심 구성 요소
- **WinUI 3 Fluent 대시보드 (`JinyDriveServer.exe`):** Windows 11 Mica UI 6탭 컨트롤러 + `StartupTask` 로그인 자동 시작.
- **콘솔 데몬 (`jinydrive-serverd.exe`):** Named Pipe IPC(`\\.\pipe\jinydrive_ctrl_*`) 연동으로 헤드리스 서버 운영 지원.
- **전송 계층:** Windows 11 내장 MsQuic(`System.Net.Quic`, QUIC+TLS 1.3 ALPN `jinydrive-v1`) + TCP 자동 폴백.
- **절전 방지:** `SetThreadExecutionState(ES_CONTINUOUS | ES_SYSTEM_REQUIRED)`로 화면만 끄고 서버 유지.

## 콘솔 데몬 실행 예시

```powershell
# Windows 서버를 '윈도우1' 이름으로 실행
jinydrive-serverd.exe run --name "윈도우1"

# 공유 폴더 추가 및 페어링 코드 발급
jinydrive-serverd.exe share add D:\Projects --alias "Projects"
jinydrive-serverd.exe pair
```
