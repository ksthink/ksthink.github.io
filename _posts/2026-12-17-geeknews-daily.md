---
layout: post
title: "[뉴스] GeekNews 데일리 요약: 2026년 12월 17일 — Redis 침해 사고, iOS 카메라 권한 우회, PR 없는 협업"
date: 2026-12-17
slug: geeknews-daily-2026-12-17
tags: [GeekNews, 기술뉴스, 데일리요약, 보안, AI, 개발문화]
published: true
---

오늘 GeekNews에서는 탈취된 GitHub 토큰으로 시작돼 고객 데이터베이스 26개의 백업이 유출된 Redis의 침해 사고 공개가 가장 먼저 눈에 띄었다. 카메라 접근을 거부당한 앱이 Apple 측정 앱의 권한으로 실시간 영상을 받을 수 있었던 iOS 취약점, Google이 공개한 실시간 음성·영상 대화 모델 Gemini Live 1과 Gemini Live Duplex 1, 풀 리퀘스트 없이 에이전트 대화 스레드로 협업하는 Zed의 Delta 팀, 그리고 1년 새 채용 공고가 400% 늘었다는 현장 배치 엔지니어(FDE)까지 다섯 개를 정리한다.

## 1. Redis, 침해 사고 공개…고객 데이터베이스 26개의 백업 8.4MB 탈취

Redis가 자사 개발 시스템 침해 사고의 경위를 공개했다. Redis에 따르면 공격자는 12월 13일 소프트웨어 테스트 결과 관리 서비스에 접근해 저장된 인증 정보를 읽었고, 다음 날 탈취한 GitHub 토큰으로 공개·내부 저장소에 악성 워크플로를 추가해 빌드와 테스트 시스템에서 무단으로 코드를 실행했다. 악성 워크플로는 공개 저장소 9개에서 발견됐으며, 그중에는 Redis Search와 RedisJSON, Redis Time Series 프로젝트도 포함됐다. 공격자는 Redis 관리 스토리지에서 고객 데이터베이스 26개의 백업 8.4MB를 가져갔는데, 이는 서드파티 서비스를 통해 구매한 입문형 요금제에 한정되며 Redis는 해당 소유자 전원에게 직접 통지했다고 밝혔다. Redis는 토큰을 폐기하고 저장소 208개에서 GitHub Actions를 비활성화했으며, 지금까지 검토한 기록에서 패키지나 컨테이너 이미지 변조는 확인되지 않았지만 릴리스 검증은 아직 진행 중이라고 전했다. APT와 RPM 서명 키를 교체한 만큼, packages.redis.io를 쓰는 사용자는 다음 설치나 업데이트 전에 기존 키를 지우고 새 키를 설정해야 한다.

**왜 중요한가:** CI 파이프라인에 남은 토큰 하나가 공개 오픈소스 저장소와 고객 데이터까지 이어지는 공급망 공격의 전형을 보여 주며, 서명 키 교체처럼 사용자 쪽에서 해야 할 조치도 남겼다.

- [GeekNews](https://news.hada.io/topic?id=39141) · [원문 (Redis)](https://redis.io/blog/security-incident-redis-development-systems-122026/)

## 2. iOS에서 '허용 안 함'을 눌러도 카메라 접근을 막지 못했던 버그

보안 연구자가 dbg.re에 공개한 CVE-2026-86990은 카메라 권한을 거부당한 앱이 Apple 측정(Measure) 앱의 권한을 이용해 실시간 카메라 영상을 받을 수 있었던 취약점이다. 연구자에 따르면 원인은 카메라 데몬이 모든 앱의 카메라 소스를 하나의 전역 목록에서 찾으면서, 요청한 앱이 그 소스의 소유자인지 확인하지 않은 데 있었다. 특수 권한 없이 샌드박스에서 실행된 개념 증명 앱은 자체 카메라 권한이 계속 거부 상태인데도 측정 앱의 소스를 통해 프레임을 받았고, 테스트한 iPad에서는 영상이 수신되는 동안에도 녹색 카메라 표시등이 꺼져 있었다. 연구자는 2026년 8월 15일 Apple에 신고했고, Apple은 10월 26일 iOS·iPadOS 27.2 등에서 식별자와 요청 앱의 감사 토큰을 함께 확인하도록 고쳤다. 연구자는 Apple Security Bounty로 2만 달러를 받았으며, 취약점은 12월 15일 공개됐다.

**왜 중요한가:** 사용자가 믿는 권한 거부와 카메라 표시등이 모두 우회될 수 있었다는 점에서, 운영체제 내부 서비스의 소유권 검증 하나가 개인정보 보호의 마지막 방어선이 될 수 있음을 보여 준다.

- [GeekNews](https://news.hada.io/topic?id=39140) · [원문 (dbg.re)](https://dbg.re/posts/cve-2026-86990-cmcapture-camera-permission-bypass/)

## 3. Google, Gemini Live 1과 전이중 대화 모델 Gemini Live Duplex 1 공개

Google이 실시간 음성·영상 대화 모델 Gemini Live 1과 Gemini Live Duplex 1을 공개했다. Gemini Live 1은 70개 이상 언어와 2,000개 이상 음성을 지원하는 대규모 음성 에이전트용 모델로, Sierra의 Tau-Bench 3.0 Voice에서 작업 완료율이 이전 모델의 79.2%에서 88.0%로 올랐다고 Google은 밝혔다. Gemini Live Duplex 1은 Google의 첫 전이중(full-duplex) 대화 모델로, 사용자 영상과 음성, 모델 자신의 출력 음성을 세 개의 스트림으로 병렬 처리해 말하는 도중에도 맞장구를 치거나 끼어들 수 있다. Google에 따르면 Duplex 1은 Artificial Analysis Speech-to-Speech Index에서 종합 1위, Gemini Live 1은 3위를 기록했고, Duplex 1은 주로 영어에 최적화돼 있다. 두 모델 모두 Google AI Studio와 Live Interactions API에서 쓸 수 있으며, 캐시된 입력 토큰에 95% 할인을 적용하고 생성 음성에는 SynthID 워터마크를 넣는다.

**왜 중요한가:** 차례를 주고받던 음성 AI가 사람처럼 동시에 듣고 말하는 단계로 넘어가면서, 음성 에이전트의 대화 품질과 비용 구조가 함께 바뀔 전망이다.

- [GeekNews](https://news.hada.io/topic?id=39142) · [원문 (Google)](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/)

## 4. Zed의 Delta 팀, 풀 리퀘스트를 없애고 장점만 남기다

Zed가 개발한 AI 코딩 협업 도구 Delta의 팀은 GitHub에 공개한 오픈소스 저장소를 제외하고 수개월째 풀 리퀘스트(PR) 없이 협업하고 있다고 밝혔다. 팀은 기존 PR 절차에서 가장 가치 있는 두 단계인 동료와의 변경 논의, 자동 검사 통과 후 병합만 남겼다. 에이전트와 작업하던 대화 스레드에서 동료를 @멘션하면 그대로 코드 리뷰가 시작되고, 리뷰어는 작성자의 답을 기다리지 않고 에이전트에게 구현 이유와 검토한 대안을 직접 물을 수 있다. 다른 팀원이 중단된 작업을 이어받으면 에이전트가 진행 상황을 설명하고, 양쪽 코드가 만들어진 대화를 참고해 병합 충돌을 해결한 뒤 CI 확인과 최종 병합까지 맡는다. 팀은 사람이 설계를 논의하고 에이전트가 진행 정리와 충돌 해결, CI 감시, 병합을 담당하는 방식으로 역할을 나눴다고 설명했다.

**왜 중요한가:** 에이전트가 코드 작성의 맥락을 대화로 남기는 환경에서는 PR과 브랜치 같은 기존 협업 도구의 형태 자체가 바뀔 수 있다는 점을 실제 팀의 사례로 보여 준다.

- [GeekNews](https://news.hada.io/topic?id=39149) · [원문 (Delta)](https://delta.dev/blog/pull-requests-the-good-parts)

## 5. AI 시대, 현장 배치 엔지니어(FDE) 채용 공고가 400% 늘어난 이유

Lenny's Podcast에서 Lenny Rachitsky가 AI 스타트업 Serval의 초기 FDE인 Jack Gaul을 인터뷰하며 현장 배치 엔지니어(Forward Deployed Engineer)라는 직무를 조명했다. Lenny의 채용 시장 조사에 따르면 몇 년 전 전 세계 40~50개에 불과하던 FDE 채용 공고는 최근 1년간 400% 늘어 약 1,500개에 이르렀다. 수요가 늘어난 이유로는 최신 AI 기술과 대기업이 실제로 쓰는 기술 사이의 격차가 크다는 점과 함께, 기존 솔루션 엔지니어의 직함을 FDE로 바꾸는 기업이 늘었다는 점이 꼽혔다. Serval은 창업 이후 전통적인 PM을 한 명도 채용하지 않고 현장 전략가와 엔지니어, 핵심 개발팀 리더에게 제품 의사결정을 분산했으며, 고객과 대화하는 도중 AI 코딩 에이전트로 프로토타입을 만들어 바로 보여 주기도 한다. 구현 비용이 낮아지면서 무엇을 만들지 않을지 판단하고 요청을 거절할 줄 아는 능력이 더 중요해졌다는 것이 Jack Gaul의 설명이다.

**왜 중요한가:** 코드 작성이 쉬워질수록 고객 문제를 직접 듣고 무엇을 만들지 판단하는 엔지니어의 가치가 커지며, 엔지니어링과 제품 사이에 새로운 경력 경로가 열리고 있다.

- [GeekNews](https://news.hada.io/topic?id=39150) · [원문 (YouTube)](https://www.youtube.com/watch?v=Xa6rrKzNTIg)

---

*이 글은 [GeekNews](https://news.hada.io)에 올라온 오늘의 소식 가운데 다섯 개를 골라 요약한 데일리 다이제스트다. 각 항목의 자세한 내용과 토론은 GeekNews와 원문 링크에서 확인할 수 있다.*
