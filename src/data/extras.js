// 차시 끝 "더 해 보기"의 내용(소프트웨어와 생활). 학생이 차시마다 스스로 고른다(틀은 정보·데이터 과학과 같음).
// - 기본 다지기: 카드(설명 + 예시 + 바로 풀어 보는 작은 연습). 코드 차시는 구문 카드, 코드가 없는 차시는 개념 카드(kind: '개념').
// - 심화 도전: 수업 내용을 넓히는 과제 하나. 학생이 사이트에 글·코드로 내면 기록 서버의 "심화제출" 시트에 쌓인다.
// - 심화 도전마다 CH_HELP[쪽] = { hints: [단계별 힌트 1~3개], example: 예시(HTML) }. 힌트는 그 차시까지 배운 것만 쓴다.
// 소단원을 만들 때 함께 채운다. 카드의 연습은 채점 문항 수(questions.json)에 들어가지 않는다.
//
// SYNTAX[id] = { title, body(HTML 조금), code, q, answer(여러 답은 |), explain, kind? }
// PAGE_SYNTAX[쪽] = [카드 id…]   CHALLENGE[쪽] = { title, task(HTML), starter?(코드), check(교사용 볼 점) }

// 심화 도전 입력 칸 위의 안내(과목마다 실행 환경이 달라서 여기에 둔다)
export const CH_NOTE = '실행해 본 코드와 결과(시리얼 모니터 값, 코랩 출력, 시뮬레이션 화면 설명)를 붙여 넣어도 돼요.';

export const SYNTAX = {};
export const PAGE_SYNTAX = {};
export const CHALLENGE = {};
export const CH_HELP = {};
