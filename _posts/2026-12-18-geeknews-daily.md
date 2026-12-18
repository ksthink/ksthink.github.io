---
layout: post
title: "[뉴스] GeekNews 데일리 요약: 2026년 12월 18일 — 1Password 자동 완성 유출, Mistral 5 공개, Google 검색의 로그인 벽"
date: 2026-12-18
slug: geeknews-daily-2026-12-18
tags: [GeekNews, 기술뉴스, 데일리요약, 보안, AI, 개발도구]
published: true
---

오늘 GeekNews에서는 사용자가 아무것도 클릭하지 않아도 웹페이지가 1Password에 저장된 이메일 주소와 카드 번호 일부를 알아낼 수 있었다는 취약점 분석이 가장 먼저 눈에 띄었다. GPU 한 장으로 돌릴 수 있는 Mistral의 오픈 웨이트 모델 Mistral 5 Nano와 Flash, 데스크톱 검색 결과 4페이지부터 로그인을 요구하기 시작한 Google, Electron을 걷어 내고 Rust 기반 Rune으로 다시 만든 OpenCode 2.6.0, 그리고 AI 에이전트와 과학자들이 함께 세운 생물학 가설을 공개한 Anthropic의 Claude Conjectures까지 다섯 개를 정리한다.

## 1. 1Password 자동 완성 기능에서 이름, 이메일, 카드 번호 일부 유출 가능

보안 기업 Terra의 연구원 Oren Yomtov는 1Password 브라우저 확장 프로그램에서 사용자가 자동 완성 메뉴를 클릭하지 않아도 웹페이지가 저장된 개인정보를 알아낼 수 있는 취약점을 공개했다. 연구진에 따르면 자동 완성 메뉴는 웹페이지가 내부를 볼 수 없는 닫힌 섀도 루트 안에 그려지지만, 입력값과 일치하는 항목이 줄어들수록 메뉴 높이가 줄어드는 변화는 감추지 못했다. 보관함 잠금이 풀려 있으면 웹페이지가 이 높이 변화를 관찰해 저장된 문자열을 한 글자씩 추론할 수 있었고, 테스트 보관함에서 카드 3장의 앞뒤 4자리와 이메일 주소 하나를 알아내는 데 30초가 채 걸리지 않았다고 연구진은 밝혔다. 1Password는 카드 번호를 12월 1일 배포한 8.12.48.25에서, 이름을 12월 15일 배포한 8.12.50.20에서 각각 수정했지만, 연구진의 재검증에서 이메일 주소는 기본 설정에서 여전히 추론할 수 있었다. 연구진은 확장 프로그램을 업데이트한 뒤 자동 완성 추천 설정에서 이메일과 사용자 이름을 후보로 표시하는 옵션을 직접 끄라고 권고했다.

**왜 중요한가:** 화면에 그려지는 크기 변화만으로도 격리된 정보가 새어 나갈 수 있다는 점에서, 브라우저 확장 프로그램 기반 비밀번호 관리자의 보안 모델이 가진 한계를 드러낸다.

- [GeekNews](https://news.hada.io/topic?id=39194) · [원문 (Terra Security)](https://www.terra.security/blog/1leak-1password-autofill-leak)

## 2. Mistral 5 Nano와 Flash 공개, GPU 한 장으로 구동하는 오픈 웨이트 모델

Mistral이 NVIDIA와 함께 개발한 오픈 웨이트 MoE 모델 Mistral 5 Nano와 Flash를 프리뷰로 공개했다. Mistral에 따르면 Nano는 전체 950억 개, 활성 70억 개 매개변수로 NVIDIA Hopper GPU 한 대에서 실행할 수 있고, Flash는 전체 4,220억 개, 활성 240억 개 매개변수로 Artificial Analysis Intelligence Index 40.4점을 기록했다. 두 모델 모두 Artificial Analysis 지능 지수에서 오픈 웨이트 모델 상위 5위 안에 들었으며, Nano는 사이버 방어 과제에서 28배 큰 모델과 오픈 모델 공동 1위를 했다고 Mistral은 밝혔다. 예비 평가에서 악성 사이버 요청 거부율은 97.7~100%였으며, 외부 레드팀 평가 결과는 1월 초에 공개할 예정이다. 가중치는 Hugging Face에서 받을 수 있지만, 라이선스는 MIT를 수정한 "Mistral Ecosystem Open-Weight 5"로 모델 호스팅 업체나 모델로 큰 수익을 내는 대기업의 사용을 제한한다.

**왜 중요한가:** 최상위권 오픈 웨이트 모델을 GPU 한 장으로 자체 인프라에서 돌릴 수 있게 되면서, 데이터를 밖으로 보내기 어려운 기업의 선택지가 넓어지고 있다.

- [GeekNews](https://news.hada.io/topic?id=39191) · [원문 (Mistral AI)](https://mistral.ai/news/mistral-5/)

## 3. Google 데스크톱 검색, 결과 4페이지부터 로그인 요구

Search Engine Roundtable의 Barry Schwartz에 따르면 Google은 12월 16일부터 데스크톱에서 로그아웃 상태로 검색할 때 결과 4페이지로 넘어가면 로그인을 요구하기 시작했다. 로그인하지 않아도 검색어마다 상위 30개 결과는 볼 수 있지만, 그 이후로는 "사람인지 확인하고 더 많은 결과를 보려면 로그인하세요"라는 안내가 뜬다. 이 때문에 로그아웃 상태로 검색 결과를 수집하던 SEO 순위 추적 도구 일부가 31~100위 데이터를 갱신하지 못했고, AccuRanker와 Keyword.com은 한동안 마지막으로 확인한 순위를 그대로 표시했다. Google은 Android Authority에 대규모 자동 수집 같은 스팸과 서비스 악용을 막기 위한 조치라고 설명했다. 원문은 Google이 검색 결과를 긁어 가는 AI 봇을 겨냥했을 가능성을 제기하며, 2025년 결과 100개 요청 기능 제한과 SerpApi와의 법적 분쟁도 함께 언급했다.

**왜 중요한가:** 검색 결과를 자동으로 수집해 온 SEO 도구와 AI 서비스 생태계가 영향을 받으며, 누구나 로그인 없이 쓰던 웹 검색의 범위가 점점 좁아지고 있음을 보여 준다.

- [GeekNews](https://news.hada.io/topic?id=39193) · [원문 (Search Engine Roundtable)](https://www.seroundtable.com/google-search-login-30-results-42783.html)

## 4. OpenCode 2.6.0, Electron 대신 Rune으로 네이티브 데스크톱과 웹 UI 구현

AI 코딩 도구 OpenCode가 2.6.0에서 데스크톱 앱과 내장 웹 UI의 런타임을 Electron과 SolidJS에서 Rust 기반 Rune으로 바꿨다. OpenCode는 자체 측정 기준으로 속도가 최대 100배 빨라졌고, 앱을 시작할 때 Chromium을 실행하지 않으며 설치 파일도 최대 40% 작아졌다고 밝혔다. GUI 플러그인 런타임은 Psychoscript로 바뀌어 별도 빌드 없이 JavaScript로 개발할 수 있지만, 기존 Electron 기반 GUI 플러그인은 수정해야 한다. 기본 하위 에이전트 중첩 깊이는 1단계에서 2단계로 늘었고, Claude 100만 토큰 모델의 자동 압축 시점은 약 85만 토큰에서 약 36만 7,200토큰으로 앞당겨졌다. SQLite 마이그레이션은 이전 버전으로 되돌릴 수 없고 웹 UI는 WebAssembly JSPI를 요구하는 등 호환성 조건도 함께 바뀌었다.

**왜 중요한가:** AI 코딩 도구가 Electron에서 벗어나 가벼운 네이티브 런타임으로 옮겨 가는 흐름을 보여 주며, 업그레이드하는 개발자는 되돌릴 수 없는 마이그레이션과 플러그인 변경을 미리 챙겨야 한다.

- [GeekNews](https://news.hada.io/topic?id=39184) · [원문 (OpenCode)](https://opencode.ai/changelog/v2.6.0)

## 5. Claude Conjectures, AI와 과학자들이 함께 세운 생물학 가설 공개

Anthropic이 자사 과학자들과 Claude가 함께 세운 생물학 가설 270건을 Claude Conjectures라는 공개 카탈로그로 내놓았다. Anthropic에 따르면 두 달 동안 수천 개의 Claude 에이전트가 공개 유전체와 단백질 구조 데이터를 탐색해 잠재적 발견 수만 건을 찾았고, 다른 에이전트의 문헌 검토와 재현을 거친 뒤 연구팀 과학자가 가치 있다고 판단한 후보만 추측으로 채택했다. 각 항목은 실험으로 확증되지 않은 추측이며 일부는 틀렸거나 이미 알려진 내용일 수 있다고 Anthropic은 밝혔고, 자체 실험실에서는 RNA의 안내로 DNA를 자르는 새 효소 계열 가능성 등 4건에 대해 예비 증거를 확보했다고 전했다. 학술·비영리 연구실이 가설을 검증하도록 최대 1억 달러를 지원하며, 과제당 현금 12만 달러와 Claude 크레딧 10만 달러를 지급하고 6개월 안에 성공과 실패를 모두 공개하도록 했다. 긱뉴스 댓글에서는 가설 선정 과정이 공개되지 않아 성능을 판단하기 어렵다는 회의론도 나왔다.

**왜 중요한가:** AI가 가설을 대량으로 만들고 사람이 걸러 실험실에 넘기는 방식이 실제 연구비와 검증 절차로 이어졌다는 점에서, AI를 활용한 과학 연구의 새로운 협업 모델을 시험하는 사례다.

- [GeekNews](https://news.hada.io/topic?id=39190) · [원문 (Anthropic)](https://www.anthropic.com/conjectures)

---

*이 글은 [GeekNews](https://news.hada.io)에 올라온 오늘의 소식 가운데 다섯 개를 골라 요약한 데일리 다이제스트다. 각 항목의 자세한 내용과 토론은 GeekNews와 원문 링크에서 확인할 수 있다.*
