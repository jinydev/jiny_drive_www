---
layout: docs
title: "고객 지원 및 문제 해결 (Support & FAQ)"
---

# 고객 지원 및 문제 해결

JinyDrive 설치, 방화벽 설정, OS 탐색기 마운트, 라이선스 복원과 관련된 자주 묻는 해결 방법을 안내합니다. 해결되지 않는 문제는 언제든 **support@jiny.app** 으로 문의해 주세요.

<section class="jd-doc-section" markdown="1">

## 1. LAN에서 서버가 자동으로 보이지 않을 때

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/visuals/2d/2d_firewall_ports.jpg' | relative_url }}" alt="Windows 방화벽 포트 허용 및 수동 LAN IP 연결 문제 해결" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

Windows 방화벽 규칙이나 공용 Wi-Fi의 클라이언트 격리 설정으로 자동 탐색이 차단된 경우 아래 두 가지 방법으로 1분 안에 해결할 수 있습니다.

1. **Windows 서버 방화벽 확인:** `JinyDrive Server`의 **`개요`** 또는 **`연결 기기 & 권한`** 탭에서 **`방화벽 허용`** 버튼을 클릭해 UDP/TCP **`24860`** 및 UDP **`24861`** 인바운드 규칙을 허용하세요.
2. **동일 서브넷 / 공용 Wi-Fi 격리 확인:** 카페·회사 Wi-Fi의 AP Isolation이나 VLAN 분리 환경에서는 멀티캐스트가 차단될 수 있습니다. 서버 **`개요`** 탭에 표시된 `LAN IP`와 포트(예: `192.168.0.10:24860`)를 클라이언트 연결 창에 직접 입력해 연결하세요.

</div>

</section>

<section class="jd-doc-section" markdown="1">

## 2. macOS Finder 좌측 사이드바에 JinyDrive가 안 보일 때

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/visuals/2d/2d_finder_ext_toggle.jpg' | relative_url }}" alt="macOS 파일 제공업체 확장 활성화 및 Finder 사이드바 표시" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

macOS 보안 정책상 최초 설치 시 파일 제공업체(File Provider) 확장을 사용자가 1회 켜야 Finder 좌측 `위치`에 표시됩니다.

1. **`시스템 설정 > 일반 > 로그인 항목 및 확장 프로그램 > 파일 제공업체`**에서 **`JinyDrive`** 스위치가 켜져 있는지 확인하세요.
2. 서버와 최소 1개 이상 페어링을 완료하면 Finder 좌측 **`위치`** 섹션과 홈 폴더 **`~/JinyDrive`** 링크가 자동으로 등록됩니다.

</div>

</section>

<section class="jd-doc-section" markdown="1">

## 3. 라이선스 복원 및 PC 교체

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/visuals/2d/2d_license_pass.jpg' | relative_url }}" alt="Mac App Store, Microsoft Store 및 독립 설치판 라이선스 복원 및 PC 이전" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

기기를 교체하거나 OS를 재설치한 경우에도 구매하신 Basic · Pro · Pro 평생회원 라이선스를 손쉽게 복원·이전할 수 있습니다.

| 배포 채널 | 복원 / 이전 방법 |
| :--- | :--- |
| **Mac App Store** | 새 Mac에서 동일한 Apple ID로 로그인 후 앱 내 `구매 복원` 실행 |
| **Microsoft Store (MSIX)** | 새 Windows PC에서 동일한 Microsoft 계정으로 로그인 후 `라이선스 상태 새로고침` 클릭 |
| **Windows 독립 설치판 (Standalone)** | 기존 PC `설정 > 시리얼 키 입력 / 관리`에서 `이 PC에서 해제` 실행 후 새 PC에서 동일 키 재입력 |

</div>

</section>

<section class="jd-doc-section" markdown="1">

## 4. 직접 문의

<figure class="jd-doc-section-media">
<img src="{{ '/assets/img/visuals/2d/2d_support_help_desk.jpg' | relative_url }}" alt="JinyDrive 고객 지원 및 기술 문의 안내" loading="lazy">
</figure>

<div class="jd-doc-section-intro" markdown="1">

- **이메일 지원:** [support@jiny.app](mailto:support@jiny.app)
- **문서 제보 / 빠른 확인:** 문의 시 사용 중인 OS 버전(예: macOS 15 / Windows 11 24H2), 배포 채널(Store / 독립형), 서버 `콘솔 모니터` 로그를 함께 보내주시면 가장 빠르게 안내해 드립니다.

</div>

</section>
