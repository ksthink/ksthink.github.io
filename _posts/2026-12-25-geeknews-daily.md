---
layout: post
title: "[뉴스] GeekNews 데일리 요약: 2026년 12월 25일 — anacron에 숨은 백도어와 AirDrop 제로클릭 공격"
date: 2026-12-25
slug: geeknews-daily-2026-12-25
tags: [GeekNews, 기술뉴스, 데일리요약, 보안, Rust, PostgreSQL]
published: true
---

오늘 GeekNews에서는 1년 가까이 anacron 업스트림 코드에 숨어 있다 Google 보안팀에 발견된 백도어가 가장 먼저 눈에 띄었다. 크리스마스 카드 PDF 한 장으로 아이폰을 장악한 AirDrop 제로클릭 공격, 함수 단위 최적화와 trim-paths를 안정화한 Rust 1.101.0, PostgreSQL에 Firebase식 실시간 쿼리 구독을 더하는 Kyber, 파산한 SkyMall의 IP 주소가 Starlink로 넘어간 경로를 추적한 글까지 다섯 개를 정리한다.

## 1. 2025년 12월부터 anacron 업스트림에 숨어 있던 백도어 발견

Google 보안팀이 Debian 패키지를 감사하다 anacron 2.3-46부터 2.3-53까지에 숨어 있던 백도어를 찾아냈다고 oss-security 메일링 리스트에 알렸다. 백도어는 2025년 12월에 올라온 Debian 버그 #1120956을 고치는 커밋 2ae4c002에 들어 있었고, 버그를 신고한 사람과 수정 커밋을 쓴 사람이 같았다. 이 커밋은 anacron의 파일 해시를 검사하는 기능을 새로 넣는 척하면서, 오류 메시지 속 예시 문자열에 특정 페이로드의 SHA-256 해시를 숨겨 두었다. /tmp에 정해진 이름의 4KB 파일이 있고 그 해시가 숨겨진 값과 맞으면, 메일 발송 코드를 거쳐 그 파일을 root 권한으로 실행한다. 로그 출력 반복 조건도 바꿔 놓아, 실제로 root로 작업을 실행하고도 "Normal exit (0 jobs run)"만 남기고 정상 종료했다. 보안팀은 해시를 바꿔 root 실행을 재현했지만 공격자의 실제 페이로드가 무엇인지는 밝히지 못했고, 추가 코드를 받아 오는 초기 로더일 것으로 추정했다.

**왜 중요한가:** xz 사태처럼 정상적인 버그 수정으로 위장한 공급망 공격이 또 나왔다는 점에서, 작은 시스템 유틸리티의 업스트림 변경도 검토가 필요하다는 경고다.

- [GeekNews](https://news.hada.io/topic?id=39652) · [원문 (oss-security)](https://www.openwall.com/lists/oss-security/2026/12/24/12)

## 2. AirDrop으로 크리스마스 카드 한 장 보내 아이폰을 장악한 제로클릭 공격

보안 연구팀 Calif가 iOS 27.3에서 AirDrop을 기본값인 '연락처만'으로 설정해도 사용자 조작 없이 아이폰을 장악하는 공격을 시연했다. TLS 인증서를 Apple의 인증서 객체로 바꾸는 함수가 첫 인증서를 해석하지 못해도 처리를 이어 가면서, 핸드셰이크 서명을 검증한 공개 키와 신원 확인에 쓴 인증서가 서로 달라질 수 있었던 것이 출발점이다. 그 결과 아이폰은 노트북을 같은 Apple 계정의 기기로 오인했고, 확인 창 없이 크리스마스 카드 PDF를 받아 5초 안에 자동으로 열었다. 연구팀은 여기에 PDF 뷰어 취약점, 샌드박스 탈출, 커널 익스플로잇을 이어 붙였지만 이 세 단계의 세부 내용은 공개하지 않았다. Apple은 iOS 27.3.1에서 CVE-2026-114015로 고쳤지만, 같은 계정의 패치되지 않은 기기에서 AirDrop 개인 키를 빼내면 패치된 기기도 공격받을 수 있다고 한다. Calif는 같은 계정의 모든 기기를 업데이트하고, 업데이트할 수 없는 기기는 AirDrop을 '수신 끔'으로 바꾸며, 예상하지 못한 AirDrop 요청은 받지 말라고 권고했다.

**왜 중요한가:** 원래 사용자가 열어야 작동하던 문서 공격을 저절로 열리게 만들어 '제로클릭'으로 바꾼 사례로, 기기 한 대만 업데이트해서는 안전하지 않다는 점을 보여 준다.

- [GeekNews](https://news.hada.io/topic?id=39665) · [원문 (Calif)](https://calif.io/research/airdrop)

## 3. Rust 1.101.0 출시

Rust 1.101.0이 나왔다. Cargo에 기본 빌드 프로필을 정하는 설정이 생겨 대부분의 빌드 명령은 build.profile을, cargo install은 install.profile을 따르며, Rust 팀은 dev 프로필의 빌드 시간을 줄이는 방안도 검토하고 있다. #[optimize(size)], #[optimize(speed)], #[optimize(none)] 속성이 안정화돼 함수마다 크기 우선, 속도 우선, 디버깅용 최적화 해제를 따로 고를 수 있다. 빌드 결과물에 남는 절대 경로를 지워 사용자 이름 노출을 막고 빌드 재현성을 높이는 trim-paths 설정도 안정화됐다. Git 의존성을 가져올 때는 시스템의 git CLI를 기본으로 써서 기존 SSH 설정과 인증 방식을 더 잘 따르며, 앞으로는 git이 필수가 될 예정이다. 배타적 참조로만 안쪽 필드에 접근하게 해 추가 런타임 비용 없이 나머지 필드를 스레드 사이에서 공유하게 하는 SyncView 래퍼도 추가됐다.

**왜 중요한가:** 함수 단위 최적화와 경로 정리, Git 인증 개선처럼 실제 배포와 디버깅에서 자주 부딪히던 불편을 한꺼번에 덜어 준 릴리스다.

- [GeekNews](https://news.hada.io/topic?id=39671) · [원문 (Rust Blog)](https://blog.rust-lang.org/2026/12/24/Rust-1.101.0/)

## 4. Kyber — PostgreSQL에 Firebase식 실시간 쿼리 구독을 더하는 확장

Zod를 만든 Colin McDonnell이 SELECT 쿼리 결과의 변화를 Firebase처럼 차이만 흘려보내는 PostgreSQL 확장 Kyber를 내놓았다. 처음 구독하면 전체 결과를 받고, 그 뒤로는 added, changed, removed 이벤트만 받는다. 별도 동기화 서버나 폴링, LISTEN/NOTIFY 없이 쿼리가 읽은 행 키와 인덱스 범위를 기록한 뒤 WAL을 분석해, 결과에 영향이 없는 쓰기는 건너뛴다. 조인, 집계, CTE, 윈도 함수를 지원하고, 구독자마다 행 수준 보안(RLS) 정책을 적용하며 같은 조건의 구독은 실행 결과를 공유한다. 프로젝트 자체 벤치마크에서 1,000행 리더보드의 순위 하나가 바뀔 때 전송량은 Kyber 222B, Supabase 511B, Convex 8.1KB, Neon Realtime 116.8KB였다. 현재 시각처럼 데이터 변화 없이 결과가 바뀌는 쿼리는 지원하지 않으며, PostgreSQL 14~19를 지원하고 MIT 라이선스다.

**왜 중요한가:** 실시간 기능을 위해 별도 서비스를 붙이지 않고 PostgreSQL 안에서 해결하는 접근이라, Supabase 같은 Postgres 기반 스택에서도 비교해 볼 만하다.

- [GeekNews](https://news.hada.io/topic?id=39651) · [원문 (kybersql.com)](https://kybersql.com/)

## 5. SkyMall의 IP 주소는 어디로 갔을까

파산한 SkyMall의 IPv4 주소 2,048개가 결국 모두 Starlink로 넘어간 경로를 추적한 글이다. 글쓴이는 다섯 개 지역 인터넷 등록기관(RIR)의 이전 기록을 SQLite에 모아 조회하는 CLI 도구 ipstory로 Enron의 IP 주소를 쫓다가 SkyMall의 흔적을 발견했다. 2015년 파산한 SkyMall의 주소 블록 204.48.8.0/21은 2021년 5월 11일 파산 기업의 잔여 자산을 사들이는 Oak Point Partners로 넘어갔고, 48일 뒤 SpaceX Services로 전량 이전됐다. Oak Point와 관련된 이전 기록은 124건으로, Borders와 Montgomery Ward 같은 파산 기업들이 포함돼 있었다. Toys "R" Us, Sears, Kmart의 주소 393,216개도 중간 법인을 거쳐 Amazon으로 넘어갔다. 글쓴이는 이름이 같아도 무관한 기관일 수 있고, 주소 개수가 같아도 실제 대역은 다를 수 있으니 기록을 직접 읽어 봐야 한다고 강조했다.

**왜 중요한가:** 고갈된 IPv4 주소가 파산 자산으로 거래되며 큰 클라우드·통신 기업으로 모이는 흐름을 실제 기록으로 보여 준다.

- [GeekNews](https://news.hada.io/topic?id=39673) · [원문 (quin.fyi)](https://quin.fyi/posts/skymall.html)

---

*이 글은 [GeekNews](https://news.hada.io)에 올라온 오늘의 소식 가운데 다섯 개를 골라 요약한 데일리 다이제스트다. 각 항목의 자세한 내용과 토론은 GeekNews와 원문 링크에서 확인할 수 있다.*
