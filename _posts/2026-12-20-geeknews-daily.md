---
layout: post
title: "[뉴스] GeekNews 데일리 요약: 2026년 12월 20일 — 가짜 면접에서 시작된 1Password 침해와 OpenAI의 BSD 증명 주장"
date: 2026-12-20
slug: geeknews-daily-2026-12-20
tags: [GeekNews, 기술뉴스, 데일리요약, 보안, AI, 개발도구]
published: true
---

오늘 GeekNews에서는 가짜 채용 면접에서 시작된 1Password의 침해 사고와 그 뒤 내린 사내 Linux 기기 중단 결정이 가장 먼저 눈에 띄었다. 데스크톱 앱이 얼마나 Electron을 떠나고 있는지 세는 추적 사이트, OpenAI가 버치–스위너턴-다이어 추측의 계수 부분을 증명했다는 주장, Go 프로세스 안에서 Linux를 띄우는 go-linux, GNOME에서 드디어 기본 터미널을 고를 수 있게 된 소식까지 다섯 개를 정리한다.

## 1. 1Password, 가짜 면접에서 시작된 침해 뒤 사내 Linux 기기 중단

1Password가 최근 침해 사고의 경위를 공개하면서 회사 업무용 Linux 기기를 더 이상 쓰지 않겠다고 밝혔다. 사건은 11월 14일 한 개발자가 가짜 채용 담당자가 낸 코딩 과제를 개인 컴퓨터에서 실행하면서 시작됐다. 공격자는 그 컴퓨터에서 보안 도구가 깔려 있지 않던 회사 Linux 기기로 SSH 접속해 GitHub 토큰을 훔쳤고, 11월 17일부터 비공개 저장소를 내려받았다. 검토 없이 배포 태그를 만들 수 있는 구조 탓에 악성 코드가 실제 서비스에서 24분 동안 실행됐다. 미국 고객의 이름과 이메일, 메타데이터, 일부 복구·초대 토큰이 유출됐지만 금고(vault)에 접근한 흔적은 없다고 회사는 설명했다. 1Password는 관련 코드를 6자리 숫자에서 10자리 영숫자로 바꾸고, 사내 Linux 기기를 없애고 원격 접속을 막는 등 조치를 내놓았으며 CrowdStrike가 검증을 맡았다. 수법은 북한 연계로 알려진 'Contagious Interview' 공격과 비슷하지만 회사는 공격자를 특정하지 않았다.

**왜 중요한가:** 비밀번호 관리 회사도 개발자 한 명의 개인 컴퓨터와 검토 없는 배포 경로 하나로 뚫릴 수 있다는 점에서, 채용을 미끼로 한 공격과 배포 통제의 중요성을 다시 보여 준다.

- [GeekNews](https://news.hada.io/topic?id=39325) · [원문 (The Register)](https://www.theregister.com/security/2026/12/18/1password-to-ditch-corporate-linux-devices-after-bogus-job-interview-led-to-breach/5317662)

## 2. Are we over Electron yet? — Electron을 떠난 앱을 세는 사이트

'Are we over Electron yet?'은 데스크톱 앱들이 Electron을 얼마나 떠나고 있는지 추적하는 사이트다. 지금까지 294개 앱을 살폈고, 그 가운데 93개(31.6%)가 Electron을 떠났으며 66개는 네이티브 UI로 옮겼다. Teams는 WebView2로, Plexamp는 Tauri로 갈아탔다. Unity Hub 4는 Rust와 GPUI로 다시 만들어 시작 속도가 약 10배 빨라졌고 Windows 내려받기 크기도 248MB에서 58MB로 줄었다. Discord도 Rust와 GPUI 기반의 Phoenix를 Nitro 사용자에게 먼저 내놓았지만 기본 앱은 아직 Electron이다. 반면 VS Code, Slack, Notion, Figma는 웹 코드 공유와 유지보수 부담 때문에 Electron에 남아 있고, Chatbox나 yt-dlp GUI처럼 다시 Electron으로 돌아온 앱도 있다. draw.io를 WebKit으로 시험했더니 메모리를 1,006MB 써서 Electron의 634MB보다 오히려 많았다는 기록도 함께 실렸다.

**왜 중요한가:** 'Electron은 무겁다'는 통념을 실제 이전 사례와 수치로 확인할 수 있어, 데스크톱 앱 기술을 고르는 팀에게 현실적인 비교 자료가 된다.

- [GeekNews](https://news.hada.io/topic?id=39344) · [원문 (areweoverelectronyet.com)](https://areweoverelectronyet.com)

## 3. OpenAI, 버치–스위너턴-다이어 계수 추측을 증명했다고 주장

OpenAI가 유리수체 위의 모든 타원곡선에 대해 E(Q)의 계수가 L(E,s)가 s=1에서 사라지는 차수와 같다는 버치–스위너턴-다이어(BSD) 계수 추측을 증명했다고 주장하는 논문을 냈다. 1980년대 Gross–Zagier와 Kolyvagin의 연구로 계수가 0이나 1인 경우는 풀렸지만, 일반적인 경우는 약 40년 동안 미해결로 남아 있었다. 주장하는 결과는 앤드루 와일스가 쓴 클레이 밀레니엄 문제(상금 100만 달러) 공식 서술과 맞아떨어지며, 이보다 강한 선행계수 공식은 별개의 문제로 남는다. 수정된 논문은 미국 태평양 시간 12월 19일에 반영됐고 분량은 893쪽에서 896쪽으로 늘었다. 계수에 관한 진술은 Lean으로 형식화한 파일도 함께 내려받을 수 있다. 다만 수학자들의 검증은 아직 이뤄지지 않았고, Hacker News 댓글에서는 기존 방법과 접근이 다르다는 점이 지적됐다.

**왜 중요한가:** 검증을 통과한다면 AI가 밀레니엄 문제급 난제의 핵심 부분을 푼 첫 사례가 되는 만큼, 앞으로 수학계의 검토 결과를 지켜볼 만하다.

- [GeekNews](https://news.hada.io/topic?id=39342) · [원문 (alphaXiv)](https://www.alphaxiv.org/abs/2612.birch-and-swinnerton-dyer-rank-conjecture)

## 4. go-linux — Go 프로세스 안에서 Linux를 띄우는 라이브러리

go-linux는 linux.New 한 줄로 Go 프로세스 안에서 Linux를 부팅하는 라이브러리로, goccy가 공개했다. 인스턴스마다 자체 커널과 파일 시스템, 네트워크를 가지며 macOS와 Linux에서 데몬이나 root 권한, 하이퍼바이저, cgo 없이 돌아간다. ARM64 CPU 에뮬레이터와 Linux 커널을 WebAssembly로 컴파일한 뒤 다시 Go 코드로 변환하는 방식으로 만들었다. linux/arm64 OCI 이미지를 //go:embed로 넣어 쓸 수 있고, 기본 설정에서는 호스트의 파일과 네트워크에 접근할 수 없다. 초기화를 마친 PostgreSQL 같은 프로세스 상태를 스냅숏으로 저장해 두었다가 되살리는 기능도 있다. Apple M5에서 처음 부팅은 23ms, 스냅숏 복원은 2~3ms 걸렸다고 한다. 라이브러리는 MIT 라이선스이고, 함께 들어가는 커널과 BusyBox는 GPL-2.0-only다.

**왜 중요한가:** 별도 가상 머신 없이 Go 코드 안에 격리된 Linux 환경을 넣을 수 있어, 테스트나 샌드박스 실행 환경을 훨씬 가볍게 꾸릴 길을 연다.

- [GeekNews](https://news.hada.io/topic?id=39331) · [원문 (GitHub)](https://github.com/goccy/go-linux)

## 5. 이제 GNOME에서 기본 터미널을 바꿀 수 있다

GNOME Settings에 시스템 전체에서 쓸 기본 터미널 에뮬레이터를 고르는 기능이 병합됐다. 바탕이 된 것은 GNOME과 KDE 개발자들이 여러 차례 검토하고 고쳐 승인한 Terminal Intent 명세이며, 이를 지원하는 코드가 GLib 2.91.0 개발 버전에 들어갔다. 설정 화면의 드롭다운에는 다른 기본 앱 항목처럼 아이콘이 붙어 터미널을 쉽게 구분할 수 있다. GNOME Shell에서 Alt+F2로 여는 명령 실행 대화상자도 Terminal Intent를 지원하게 돼, Ctrl을 누른 채 실행하면 결과를 터미널에서 볼 수 있다. 터미널 Ptyxis는 이미 새 명세를 지원하고, GNOME Console과 GNOME Files의 지원 코드는 아직 검토 중이다. 커스텀 GNOME OS 이미지와 Ptyxis 나이틀리 버전으로 미리 시험해 볼 수 있으며, 이 작업이 끝나면 다른 인텐트 구현으로 넘어갈 예정이다.

**왜 중요한가:** 오랫동안 불편으로 꼽혀 온 기본 터미널 선택이 GNOME과 KDE가 함께 승인한 표준으로 풀리면서, Linux 데스크톱 간 상호운용성이 한 걸음 나아갔다.

- [GeekNews](https://news.hada.io/topic?id=39345) · [원문 (GNOME Blogs)](https://blogs.gnome.org/ignapk/2026/12/07/flatpak-stf-finalizing-terminal-intent/)

---

*이 글은 [GeekNews](https://news.hada.io)에 올라온 오늘의 소식 가운데 다섯 개를 골라 요약한 데일리 다이제스트다. 각 항목의 자세한 내용과 토론은 GeekNews와 원문 링크에서 확인할 수 있다.*
