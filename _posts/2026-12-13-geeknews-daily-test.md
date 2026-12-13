---
layout: post
title: "[뉴스] GeekNews 데일리 요약: 2026년 12월 13일 — AI가 쓴 abc 추측 증명, MediaTek Wi-Fi 취약점, 난수로 채운 논문 데이터 (테스트)"
date: 2026-12-13
slug: geeknews-daily-2026-12-13-test
tags: [GeekNews, 기술뉴스, 데일리요약, AI, 보안, 데이터베이스]
published: true
---

오늘 GeekNews에서는 OpenAI가 내부 AI 모델로 abc 추측 증명을 만들고 Lean 형식 증명까지 함께 공개했다는 소식이 가장 먼저 눈에 띄었다. MediaTek의 독점 Wi-Fi AP 드라이버에서 비밀번호 없이 WPA2·WPA3 인증을 우회할 수 있는 취약점, 수백 편의 논문이 난수 생성기 출력을 측정값처럼 보고했다는 Blacklight의 분석, 버그 수정과 의존성 업데이트에만 집중하겠다고 밝힌 TensorFlow 2.22, 그리고 Postgres 집계 쿼리를 DuckDB로 대신 처리하는 읽기 복제본 Mason까지 다섯 개를 정리한다.

## 1. OpenAI, abc 추측 증명 논문과 Lean 형식 증명 공개

OpenAI가 내부 AI 모델로 만든 abc 추측 증명 논문을 공개하고, 기계가 검증할 수 있는 Lean 코드도 GitHub에 함께 올렸다. GeekNews 요약에 따르면 이번 결과는 원래 추측보다 강한 형태로, 명시적인 상한과 최적 상수를 구하는 알고리즘까지 포함한다. Hacker News 토론에서는 전체 Lean 증명이 mathlib를 빼고 약 10만 줄이며, 그중 abc 부분이 약 2만 7천 줄이라는 설명이 나왔다. 한편으로는 LLM이 만들고 사람이 충분히 검토하지 않았다면, 형식 검증을 통과하더라도 문제 자체를 잘못 옮겼을 수 있다는 우려도 제기됐다. OpenAI가 과거 증명 주장을 철회한 적이 있다는 점을 들어 수학자들의 검토를 지켜봐야 한다는 신중론도 있었다. 직접적인 응용은 적지만, Lean처럼 자동으로 검증되는 수학 증명이 AI 연구소들의 주요 경쟁 무대가 되고 있다는 해석이 많았다.

**왜 중요한가:** 형식 검증 도구와 결합한 AI가 수학계의 오랜 난제에 실제로 도전하는 단계에 들어섰으며, 그 결과를 어떻게 검증하고 신뢰할지가 새로운 과제가 됐다.

- [GeekNews](https://news.hada.io/topic?id=38865) · [원문 (GitHub)](https://github.com/openai/math/blob/main/preprints/The-abc-conjecture-December-11-2026/paper.pdf)

## 2. MediaTek AP 드라이버, WPA2/WPA3 인증 우회와 SAE 키 복구 취약점

MediaTek의 독점 AP 드라이버 mt_wifi에서 Wi-Fi 비밀번호 없이 인증을 우회하고, 세션 키를 복구하고, 라우터를 재부팅시킬 수 있는 취약점들이 oss-security 메일링 리스트를 통해 공개됐다. 공개 내용에 따르면 WPS 요소 처리와 이전 인증 상태가 남아 있는 문제를 악용하면 WPA3 전용 네트워크와 WPA2-PSK 네트워크에 접속할 수 있으며, 이는 WPS가 꺼져 있어도 가능하다. 또한 WPA3 SAE에 쓰이는 32비트 난수 생성기의 상태를 약 10초 만에 전부 탐색할 수 있어, 캡처한 인증 과정만으로 비밀번호 없이 세션 키를 복구할 수 있다고 설명했다. PMF 우회를 통한 클라이언트 연결 해제, 인증 완료 전 평문 프레임 주입, 라우터 재부팅 등 문제도 함께 보고됐다. 보고자는 조사한 펌웨어에 주요 취약점 수정이 반영되어 있지 않았다며, 실질적인 대안으로 OpenWrt와 오픈소스 mt76 드라이버로 전환할 것을 제시했다.

**왜 중요한가:** 수많은 가정용·소규모 사무실 라우터에 쓰이는 칩셋 드라이버에서 WPA3의 보안 약속 자체가 무너질 수 있어, 펌웨어 업데이트가 더딘 기기일수록 위험이 오래 남는다.

- [GeekNews](https://news.hada.io/topic?id=38870) · [원문 (oss-security)](https://www.openwall.com/lists/oss-security/2026/12/12/5)

## 3. 수백 편의 논문이 난수 생성기 출력을 측정 데이터로 보고

연구 검증 프로젝트 Blacklight가 100만 편 이상 논문의 원자료를 검사해, 측정값으로 제시된 수치가 난수 생성기 출력과 일치하는 논문 약 500편을 공개했다. Blacklight는 같은 시드에서 같은 수열이 나오는 난수 생성기의 재현성을 이용했으며, 시뮬레이션처럼 정당하게 난수를 쓴 사례는 제외했다고 밝혔다. 공개된 논문들은 본문과 보충 자료 어디에도 시뮬레이션 데이터라는 설명이 없었다. 사례로 PLOS One의 2026년 논문 속 산소 섭취량 수치가 시드 42를 쓴 NumPy 출력과 소수점 이하 14자리까지 일치했고, Nature의 2021년 논문에 실린 방향각 78개는 MATLAB 정규 난수 출력과 소수점 이하 4자리까지 일치했다. Blacklight는 이런 수치가 들어간 경위와 의도는 확인하지 못했다고 단서를 달면서도, 해당 비율이 지난 1년간 두 배로 늘었다며 AI 도구가 데이터 조작을 쉽게 만든 결과일 수 있다고 봤다.

**왜 중요한가:** 원자료를 공개해야 이런 자동 검증이 가능하다는 점에서, 연구 데이터 공개가 과학의 신뢰성을 지키는 기본 장치라는 사실을 다시 보여 준다.

- [GeekNews](https://news.hada.io/topic?id=38869) · [원문 (Blacklight)](https://blacklight.science/posts/papers-report-rng-data)

## 4. TensorFlow 2.22 출시, 앞으로는 버그 수정과 의존성 업데이트에 집중

Google이 TensorFlow 2.22를 출시하며 이번 릴리스부터 개발 역량을 치명적인 버그 수정과 의존성 업데이트에 집중하겠다고 밝혔다. 2.22는 Python 3.14를 공식 지원하고, NVIDIA의 tensorflow-cuda13 패키지를 포함하며, cuDNN 9.10/9.12와 Intel oneDNN v3.14.1로 연산 라이브러리를 업데이트했다. Google은 보안 취약점과 치명적 버그에 빠르게 대응하고 새 Python 버전 같은 의존성을 지원하기 위해 마이너·패치 버전을 계속 낼 계획이라고 전했다. 커뮤니티가 보내는 치명적 버그 수정 기여도 계속 검토한다. 다만 새로운 생성형 AI 작업에는 Keras 3, JAX, TorchTPU의 최신 버전을 검토하라고 권했고, TensorFlow Lite 사용자에게는 LiteRT로 옮길 것을 권장했다.

**왜 중요한가:** 한때 딥러닝의 표준이던 프레임워크가 사실상 유지보수 단계에 들어간 만큼, TensorFlow 기반 시스템을 운영하는 팀은 장기 이전 계획을 세울 필요가 있다.

- [GeekNews](https://news.hada.io/topic?id=38874) · [원문 (Google Developers Blog)](https://developers.googleblog.com/whats-new-in-tensorflow-222/)

## 5. Mason, Postgres 집계 쿼리를 DuckDB로 빠르게 처리하는 읽기 복제본

Embeddable이 Postgres 읽기 복제본을 대신하는 오픈소스 도구 Mason을 공개했다. Mason은 사용자가 고른 테이블과 열을 DuckDB의 컬럼형 저장소로 복제하고, 들어오는 쿼리를 내장 Postgres로 분석해 DuckDB용으로 바꿔 실행한다. 정확히 같은 답을 낼 수 없는 쿼리는 실행하지 않고 그 이유를 설명하며, 원본 데이터베이스에는 읽기만 한다. 갱신 방식은 수동 동기화, 1초에서 24시간 간격의 주기적 폴링, 논리 복제 중에서 고를 수 있다. 저장소에 공개된 벤치마크에서는 3,000만 행·8개 클라이언트 기준 p95 응답이 Postgres 258초, Mason 4.53초로 57배 빨랐지만, 기본 키로 한 건을 찾는 쿼리는 79배 느렸다. 6,571개 비교 쿼리 가운데 92%가 Postgres와 같은 답을 냈고 7%는 거부, 1%는 다른 답을 냈다고 밝혔으며, 아직 1.0 이전 버전이라 설정 이름 등이 바뀔 수 있다고 적었다.

**왜 중요한가:** 기존 드라이버와 BI 도구를 그대로 쓰면서 대시보드용 집계만 컬럼형 엔진으로 떼어 낼 수 있어, 별도 데이터 웨어하우스를 들이기 부담스러운 팀에 현실적인 선택지가 된다.

- [GeekNews](https://news.hada.io/topic?id=38881) · [원문 (GitHub)](https://github.com/embeddable-hq/mason-data#speed)

---

*이 글은 [GeekNews](https://news.hada.io)에 올라온 오늘의 소식 가운데 다섯 개를 골라 요약한 데일리 다이제스트다. 각 항목의 자세한 내용과 토론은 GeekNews와 원문 링크에서 확인할 수 있다.*
