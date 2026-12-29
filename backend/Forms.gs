/**
 * 「소프트웨어와 생활」 웹 교과서 — 구글 설문지 만들기 (Google Apps Script)
 *
 * 이 파일은 저절로 만들어진다. 문항을 고치려면 사이트의 src/data/forms.js 를 고치고
 * `node backend/build-forms.mjs` 를 실행한다.
 *
 * 쓰는 법 (설치 안내.md 의 "활동 기록 설문지"):
 *  1. 풀이 기록 시트의 Apps Script 프로젝트에 "Forms" 라는 스크립트 파일을 더하고 이 내용을 붙여 넣는다.
 *  2. 함수 고르는 칸에서 makeForms 를 골라 실행한다. 권한을 묻는 창에서 허용한다.
 *     첫 시간 설문 1개와 활동 기록 설문지(src/data/forms.js 의 records 수만큼)가 내 드라이브의 과목 폴더(수업 > 과목)에 생긴다.
 *  3. 시간이 모자라 다 만들지 못하면 실행 기록에 "다시 실행"이라고 나온다. 한 번 더 실행하면 이어서 만든다.
 *  4. 웹 앱을 새 버전으로 배포한다. 사이트의 수업 안내와 해당 소단원의 마지막 차시 끝에 설문지 단추가 나타난다.
 *
 * 이미 만든 설문지는 다시 만들지 않는다. 하나를 새로 만들려면 교사용 쪽 "설문지 연결"에서 그 연결을 지우고 다시 실행한다.
 *
 * 그 밖의 함수
 *  - syncForms   : 이미 만든 설문지의 문항을 이 파일의 문항으로 바꿔 넣는다(주소는 그대로). 응답을 받기 전에만 쓴다.
 *  - makeSummary : 학기 말에 모든 활동 기록을 학생별로 모은 "학생별 모음" 시트를 만든다.
 *  - listForms   : 설문지의 응답 주소와 편집 주소를 실행 기록에 적는다.
 *  - moveFormsToFolder : 이미 만든 설문지와 응답 시트를 과목 폴더(내 드라이브 > 수업 > 과목)로 옮긴다. 새로 만드는 것은 처음부터 그 폴더에 생긴다.
 * 학교(SCHOOLS)는 Code.gs 의 것을 쓴다.
 */

const FORM_DEFS = [
  {
    "id": "survey",
    "title": "[소프트웨어와 생활] 첫 시간 설문: 나를 소개해요",
    "desc": "한 학기 수업을 준비하는 데 쓰는 설문이에요. 점수와 관계없어요. 답은 선생님만 봐요.",
    "items": [
      {
        "t": "t",
        "q": "이름"
      },
      {
        "t": "t",
        "q": "진로 희망 분야",
        "help": "아직 정하지 못했다면 \"미정\"이라고 적어요."
      },
      {
        "t": "c",
        "q": "파이썬으로 프로그램을 만들어 본 경험",
        "opts": [
          "거의 없음",
          "수업에서 따라 해 본 정도",
          "혼자서 무언가 만들어 봄"
        ]
      },
      {
        "t": "c",
        "q": "아두이노나 오렌지보드 같은 보드를 써 본 경험",
        "opts": [
          "없음",
          "수업에서 조금",
          "혼자서 작품을 만들어 봄"
        ]
      },
      {
        "t": "s",
        "q": "프로그래밍에 대한 자신감",
        "low": "아직 어렵다",
        "high": "자신 있다"
      },
      {
        "t": "k",
        "q": "이 과목에서 가장 기대되는 단원 (여러 개 골라도 돼요)",
        "opts": [
          "세상을 변화시키는 소프트웨어",
          "피지컬 컴퓨팅 작품 만들기(오렌지보드)",
          "데이터로 사회 현상 분석하기",
          "시뮬레이션 만들기",
          "소프트웨어 스타트업 프로젝트"
        ]
      },
      {
        "t": "p",
        "q": "소프트웨어로 해결해 보고 싶은 생활 속 문제",
        "help": "거창하지 않아도 돼요. 예: 교실이 너무 더울 때 알려 주는 장치, 급식 줄이 짧은 시간 알기"
      },
      {
        "t": "p",
        "q": "선생님께 하고 싶은 말",
        "help": "수업에서 배려가 필요한 점이 있으면 여기에 적어도 좋아요.",
        "req": false
      }
    ]
  },
  {
    "id": "d03",
    "title": "[소프트웨어와 생활] Ⅰ-01-2 활동 기록",
    "name": "Ⅰ-01-2",
    "desc": "한 활동을 구체적으로 적어요. 잘 쓴 글보다 실제로 한 것, 바꿔 본 값, 막힌 곳이 적힌 기록이 좋은 기록이에요.",
    "items": [
      {
        "t": "p",
        "q": "\"소프트웨어 쓰기 전과 후\"에서 내가 고른 소프트웨어와, 바뀐 점 두 가지를 적어요.",
        "help": "시간·비용·할 수 있는 일·사람의 역할 가운데 두 가지로 적어요."
      },
      {
        "t": "p",
        "q": "모둠이 분석한 소프트웨어에 들어 있는 특징(자동화·연결화·지능화)과 그렇게 본 까닭을 적어요."
      },
      {
        "t": "p",
        "q": "그 소프트웨어의 좋아진 점과 생각해 볼 점, 생각해 볼 점을 줄일 방법을 적어요."
      },
      {
        "t": "p",
        "q": "[문제 해결] 막혔던 곳과, 그것을 어떻게 풀었는지 적어요.",
        "help": "증상 → 확인한 것 → 원인 → 고친 것 순서로 적으면 좋아요. 막힌 곳이 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[스스로 더 한 것] 안내된 것보다 더 해 보았거나 내 생각대로 바꿔 본 것을 적어요.",
        "help": "무엇을, 왜 바꿨고, 결과가 어땠는지 적어요. 예: 도전 문제의 조건을 바꿔 다른 데이터로도 확인해 봤다. 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[함께 한 일] 짝이나 모둠 활동에서 내가 맡은 일, 친구를 도왔거나 도움을 받은 일을 적어요.",
        "help": "누구와 무엇을 했는지 구체적으로 적어요. 예: 짝의 코드에서 들여쓰기가 어긋난 줄을 찾아 줬다. 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[할 수 있게 된 것] 새로 알게 된 것이나 할 수 있게 된 것을 한두 문장으로 적어요.",
        "help": "\"~을 알게 되었다\", \"~을 할 수 있게 되었다\"처럼 적어요."
      },
      {
        "t": "s",
        "q": "배운 내용을 얼마나 이해했나요?",
        "low": "거의 이해하지 못했다",
        "high": "친구에게 설명할 수 있다"
      },
      {
        "t": "p",
        "q": "더 알고 싶은 것이나 선생님께 하고 싶은 말이 있으면 적어요.",
        "req": false
      }
    ]
  },
  {
    "id": "d05",
    "title": "[소프트웨어와 생활] Ⅰ-02-2 활동 기록",
    "name": "Ⅰ-02-2",
    "desc": "한 활동을 구체적으로 적어요. 잘 쓴 글보다 실제로 한 것, 바꿔 본 값, 막힌 곳이 적힌 기록이 좋은 기록이에요.",
    "items": [
      {
        "t": "p",
        "q": "소프트웨어 관점으로 분석한 우리 학교(동네) 문제와, 모을 데이터·쓸 도구·도입 후 모습을 적어요."
      },
      {
        "t": "p",
        "q": "모둠이 예측한 2040년의 모습과, 근거로 삼은 지금의 기술 두 가지를 적어요.",
        "help": "예측 → 근거 → 조건 순서로 적으면 좋아요."
      },
      {
        "t": "c",
        "q": "우리 모둠의 예측은 어느 사회에 가장 가까웠나요?",
        "opts": [
          "초지능 사회",
          "초연결 사회",
          "초융합 사회"
        ]
      },
      {
        "t": "p",
        "q": "[문제 해결] 막혔던 곳과, 그것을 어떻게 풀었는지 적어요.",
        "help": "증상 → 확인한 것 → 원인 → 고친 것 순서로 적으면 좋아요. 막힌 곳이 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[스스로 더 한 것] 안내된 것보다 더 해 보았거나 내 생각대로 바꿔 본 것을 적어요.",
        "help": "무엇을, 왜 바꿨고, 결과가 어땠는지 적어요. 예: 도전 문제의 조건을 바꿔 다른 데이터로도 확인해 봤다. 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[함께 한 일] 짝이나 모둠 활동에서 내가 맡은 일, 친구를 도왔거나 도움을 받은 일을 적어요.",
        "help": "누구와 무엇을 했는지 구체적으로 적어요. 예: 짝의 코드에서 들여쓰기가 어긋난 줄을 찾아 줬다. 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[할 수 있게 된 것] 새로 알게 된 것이나 할 수 있게 된 것을 한두 문장으로 적어요.",
        "help": "\"~을 알게 되었다\", \"~을 할 수 있게 되었다\"처럼 적어요."
      },
      {
        "t": "s",
        "q": "배운 내용을 얼마나 이해했나요?",
        "low": "거의 이해하지 못했다",
        "high": "친구에게 설명할 수 있다"
      },
      {
        "t": "p",
        "q": "더 알고 싶은 것이나 선생님께 하고 싶은 말이 있으면 적어요.",
        "req": false
      }
    ]
  },
  {
    "id": "d07",
    "title": "[소프트웨어와 생활] Ⅰ-03-2 활동 기록",
    "name": "Ⅰ-03-2",
    "desc": "한 활동을 구체적으로 적어요. 잘 쓴 글보다 실제로 한 것, 바꿔 본 값, 막힌 곳이 적힌 기록이 좋은 기록이에요.",
    "items": [
      {
        "t": "p",
        "q": "내 관심 분야에서 찾은 소프트웨어 융합 사례와, 합쳐진 지식·기술, 생긴 새 가치를 적어요. 출처도 적어요."
      },
      {
        "t": "p",
        "q": "대기 오염을 푸는 세 방법 가운데 우리 학교 주변에 먼저 쓸 방법과 그 까닭을 적어요. 다른 방법의 한계도 하나 적어요."
      },
      {
        "t": "p",
        "q": "소프트웨어 융합에 필요한 역량 가운데 이 과목에서 키우고 싶은 것과 그 까닭을 적어요."
      },
      {
        "t": "p",
        "q": "[진로와 관심] 지금까지 배운 것 가운데 내 진로나 관심 분야와 이어지는 것이 있다면 적어요.",
        "help": "어떤 내용이 어떤 분야와 어떻게 이어지는지 적어요. 이 수업을 계기로 더 찾아보거나 읽은 것이 있으면 함께 적어요.",
        "req": false
      },
      {
        "t": "p",
        "q": "[문제 해결] 막혔던 곳과, 그것을 어떻게 풀었는지 적어요.",
        "help": "증상 → 확인한 것 → 원인 → 고친 것 순서로 적으면 좋아요. 막힌 곳이 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[스스로 더 한 것] 안내된 것보다 더 해 보았거나 내 생각대로 바꿔 본 것을 적어요.",
        "help": "무엇을, 왜 바꿨고, 결과가 어땠는지 적어요. 예: 도전 문제의 조건을 바꿔 다른 데이터로도 확인해 봤다. 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[함께 한 일] 짝이나 모둠 활동에서 내가 맡은 일, 친구를 도왔거나 도움을 받은 일을 적어요.",
        "help": "누구와 무엇을 했는지 구체적으로 적어요. 예: 짝의 코드에서 들여쓰기가 어긋난 줄을 찾아 줬다. 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[할 수 있게 된 것] 새로 알게 된 것이나 할 수 있게 된 것을 한두 문장으로 적어요.",
        "help": "\"~을 알게 되었다\", \"~을 할 수 있게 되었다\"처럼 적어요."
      },
      {
        "t": "s",
        "q": "배운 내용을 얼마나 이해했나요?",
        "low": "거의 이해하지 못했다",
        "high": "친구에게 설명할 수 있다"
      },
      {
        "t": "p",
        "q": "더 알고 싶은 것이나 선생님께 하고 싶은 말이 있으면 적어요.",
        "req": false
      }
    ]
  },
  {
    "id": "d09",
    "title": "[소프트웨어와 생활] Ⅱ-01-2 활동 기록",
    "name": "Ⅱ-01-2",
    "desc": "한 활동을 구체적으로 적어요. 잘 쓴 글보다 실제로 한 것, 바꿔 본 값, 막힌 곳이 적힌 기록이 좋은 기록이에요.",
    "items": [
      {
        "t": "p",
        "q": "분석한 피지컬 컴퓨팅 시스템 하나를 입력·처리·출력으로 적어요."
      },
      {
        "t": "k",
        "q": "오늘까지 해낸 것 (모두 골라요)",
        "opts": [
          "보드와 포트 고르기",
          "L 불빛 깜박이기",
          "delay 로 빠르기 바꾸기",
          "브레드보드에 LED 연결해 9번 핀으로 깜박이기",
          "도전: SOS"
        ]
      },
      {
        "t": "p",
        "q": "delay 값을 어떻게 바꿨고 깜박임이 어떻게 달라졌는지, 만난 오류가 있었다면 고친 방법을 적어요."
      },
      {
        "t": "p",
        "q": "[문제 해결] 막혔던 곳과, 그것을 어떻게 풀었는지 적어요.",
        "help": "증상 → 확인한 것 → 원인 → 고친 것 순서로 적으면 좋아요. 막힌 곳이 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[스스로 더 한 것] 안내된 것보다 더 해 보았거나 내 생각대로 바꿔 본 것을 적어요.",
        "help": "무엇을, 왜 바꿨고, 결과가 어땠는지 적어요. 예: 도전 문제의 조건을 바꿔 다른 데이터로도 확인해 봤다. 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[함께 한 일] 짝이나 모둠 활동에서 내가 맡은 일, 친구를 도왔거나 도움을 받은 일을 적어요.",
        "help": "누구와 무엇을 했는지 구체적으로 적어요. 예: 짝의 코드에서 들여쓰기가 어긋난 줄을 찾아 줬다. 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[할 수 있게 된 것] 새로 알게 된 것이나 할 수 있게 된 것을 한두 문장으로 적어요.",
        "help": "\"~을 알게 되었다\", \"~을 할 수 있게 되었다\"처럼 적어요."
      },
      {
        "t": "s",
        "q": "배운 내용을 얼마나 이해했나요?",
        "low": "거의 이해하지 못했다",
        "high": "친구에게 설명할 수 있다"
      },
      {
        "t": "p",
        "q": "더 알고 싶은 것이나 선생님께 하고 싶은 말이 있으면 적어요.",
        "req": false
      }
    ]
  },
  {
    "id": "d12",
    "title": "[소프트웨어와 생활] Ⅱ-02-3 활동 기록",
    "name": "Ⅱ-02-3",
    "desc": "한 활동을 구체적으로 적어요. 잘 쓴 글보다 실제로 한 것, 바꿔 본 값, 막힌 곳이 적힌 기록이 좋은 기록이에요.",
    "items": [
      {
        "t": "p",
        "q": "신호등 스케치에서 바꾸거나 더한 것(시간, 깜박이는 초록, 시리얼 명령)과 결과를 적어요."
      },
      {
        "t": "p",
        "q": "스마트 가로등의 기준값과, 그 값을 정한 근거(밝을 때·어두울 때 잰 값)를 적어요.",
        "help": "예: 교실 불빛 300 안팎, 손으로 덮으면 850 안팎 → 기준값 575"
      },
      {
        "t": "p",
        "q": "주차 차단기를 시험하며 찾은 불편한 점과 고칠 방법을 적어요."
      },
      {
        "t": "p",
        "q": "[문제 해결] 막혔던 곳과, 그것을 어떻게 풀었는지 적어요.",
        "help": "증상 → 확인한 것 → 원인 → 고친 것 순서로 적으면 좋아요. 막힌 곳이 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[스스로 더 한 것] 안내된 것보다 더 해 보았거나 내 생각대로 바꿔 본 것을 적어요.",
        "help": "무엇을, 왜 바꿨고, 결과가 어땠는지 적어요. 예: 도전 문제의 조건을 바꿔 다른 데이터로도 확인해 봤다. 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[함께 한 일] 짝이나 모둠 활동에서 내가 맡은 일, 친구를 도왔거나 도움을 받은 일을 적어요.",
        "help": "누구와 무엇을 했는지 구체적으로 적어요. 예: 짝의 코드에서 들여쓰기가 어긋난 줄을 찾아 줬다. 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[할 수 있게 된 것] 새로 알게 된 것이나 할 수 있게 된 것을 한두 문장으로 적어요.",
        "help": "\"~을 알게 되었다\", \"~을 할 수 있게 되었다\"처럼 적어요."
      },
      {
        "t": "s",
        "q": "배운 내용을 얼마나 이해했나요?",
        "low": "거의 이해하지 못했다",
        "high": "친구에게 설명할 수 있다"
      },
      {
        "t": "p",
        "q": "더 알고 싶은 것이나 선생님께 하고 싶은 말이 있으면 적어요.",
        "req": false
      }
    ]
  },
  {
    "id": "d14",
    "title": "[소프트웨어와 생활] Ⅱ-03-2 활동 기록",
    "name": "Ⅱ-03-2",
    "desc": "한 활동을 구체적으로 적어요. 잘 쓴 글보다 실제로 한 것, 바꿔 본 값, 막힌 곳이 적힌 기록이 좋은 기록이에요.",
    "items": [
      {
        "t": "p",
        "q": "3색 LED로 만든 색 가운데 하나의 이름과 (R, G, B) 값을 적어요."
      },
      {
        "t": "p",
        "q": "우리 미디어 아트 악기의 이름과 주제, 입력(센서)과 출력(소리·빛)을 적어요."
      },
      {
        "t": "p",
        "q": "이 작품에서 소프트웨어가 한 일(소프트웨어가 없으면 할 수 없는 표현)을 적어요."
      },
      {
        "t": "p",
        "q": "[문제 해결] 막혔던 곳과, 그것을 어떻게 풀었는지 적어요.",
        "help": "증상 → 확인한 것 → 원인 → 고친 것 순서로 적으면 좋아요. 막힌 곳이 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[스스로 더 한 것] 안내된 것보다 더 해 보았거나 내 생각대로 바꿔 본 것을 적어요.",
        "help": "무엇을, 왜 바꿨고, 결과가 어땠는지 적어요. 예: 도전 문제의 조건을 바꿔 다른 데이터로도 확인해 봤다. 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[함께 한 일] 짝이나 모둠 활동에서 내가 맡은 일, 친구를 도왔거나 도움을 받은 일을 적어요.",
        "help": "누구와 무엇을 했는지 구체적으로 적어요. 예: 짝의 코드에서 들여쓰기가 어긋난 줄을 찾아 줬다. 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[할 수 있게 된 것] 새로 알게 된 것이나 할 수 있게 된 것을 한두 문장으로 적어요.",
        "help": "\"~을 알게 되었다\", \"~을 할 수 있게 되었다\"처럼 적어요."
      },
      {
        "t": "s",
        "q": "배운 내용을 얼마나 이해했나요?",
        "low": "거의 이해하지 못했다",
        "high": "친구에게 설명할 수 있다"
      },
      {
        "t": "p",
        "q": "더 알고 싶은 것이나 선생님께 하고 싶은 말이 있으면 적어요.",
        "req": false
      }
    ]
  },
  {
    "id": "d16",
    "title": "[소프트웨어와 생활] Ⅱ-04-2 활동 기록",
    "name": "Ⅱ-04-2",
    "desc": "한 활동을 구체적으로 적어요. 잘 쓴 글보다 실제로 한 것, 바꿔 본 값, 막힌 곳이 적힌 기록이 좋은 기록이에요.",
    "items": [
      {
        "t": "p",
        "q": "우리 웨어러블 작품의 사용자와 그 사람의 요구, 핵심 기능과 추가 기능을 적어요."
      },
      {
        "t": "p",
        "q": "내가 맡은 역할과, 시험하며 찾은 문제를 어떻게 고쳤는지 적어요."
      },
      {
        "t": "p",
        "q": "받은 피드백 가운데 반영하고 싶은 것과 그 방법을 적어요."
      },
      {
        "t": "p",
        "q": "[진로와 관심] 지금까지 배운 것 가운데 내 진로나 관심 분야와 이어지는 것이 있다면 적어요.",
        "help": "어떤 내용이 어떤 분야와 어떻게 이어지는지 적어요. 이 수업을 계기로 더 찾아보거나 읽은 것이 있으면 함께 적어요.",
        "req": false
      },
      {
        "t": "p",
        "q": "[문제 해결] 막혔던 곳과, 그것을 어떻게 풀었는지 적어요.",
        "help": "증상 → 확인한 것 → 원인 → 고친 것 순서로 적으면 좋아요. 막힌 곳이 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[스스로 더 한 것] 안내된 것보다 더 해 보았거나 내 생각대로 바꿔 본 것을 적어요.",
        "help": "무엇을, 왜 바꿨고, 결과가 어땠는지 적어요. 예: 도전 문제의 조건을 바꿔 다른 데이터로도 확인해 봤다. 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[함께 한 일] 짝이나 모둠 활동에서 내가 맡은 일, 친구를 도왔거나 도움을 받은 일을 적어요.",
        "help": "누구와 무엇을 했는지 구체적으로 적어요. 예: 짝의 코드에서 들여쓰기가 어긋난 줄을 찾아 줬다. 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[할 수 있게 된 것] 새로 알게 된 것이나 할 수 있게 된 것을 한두 문장으로 적어요.",
        "help": "\"~을 알게 되었다\", \"~을 할 수 있게 되었다\"처럼 적어요."
      },
      {
        "t": "s",
        "q": "배운 내용을 얼마나 이해했나요?",
        "low": "거의 이해하지 못했다",
        "high": "친구에게 설명할 수 있다"
      },
      {
        "t": "p",
        "q": "더 알고 싶은 것이나 선생님께 하고 싶은 말이 있으면 적어요.",
        "req": false
      }
    ]
  },
  {
    "id": "d18",
    "title": "[소프트웨어와 생활] Ⅲ-01-2 활동 기록",
    "name": "Ⅲ-01-2",
    "desc": "한 활동을 구체적으로 적어요. 잘 쓴 글보다 실제로 한 것, 바꿔 본 값, 막힌 곳이 적힌 기록이 좋은 기록이에요.",
    "items": [
      {
        "t": "p",
        "q": "찾아본 데이터의 이름·제공 기관·이용 조건과, 그 데이터를 누가 어디에 쓸 수 있는지 적어요."
      },
      {
        "t": "p",
        "q": "내가 세운 분석 계획을 네 단계(문제 이해 → 데이터 준비 → 시각화 및 해석 → 활용 방안)로 적어요."
      },
      {
        "t": "c",
        "q": "데이터 분석 네 단계 가운데 가장 어렵게 느껴지는 단계는?",
        "opts": [
          "문제 이해",
          "데이터 준비(수집·전처리)",
          "시각화 및 해석",
          "활용 방안 탐색"
        ]
      },
      {
        "t": "p",
        "q": "[문제 해결] 막혔던 곳과, 그것을 어떻게 풀었는지 적어요.",
        "help": "증상 → 확인한 것 → 원인 → 고친 것 순서로 적으면 좋아요. 막힌 곳이 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[스스로 더 한 것] 안내된 것보다 더 해 보았거나 내 생각대로 바꿔 본 것을 적어요.",
        "help": "무엇을, 왜 바꿨고, 결과가 어땠는지 적어요. 예: 도전 문제의 조건을 바꿔 다른 데이터로도 확인해 봤다. 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[함께 한 일] 짝이나 모둠 활동에서 내가 맡은 일, 친구를 도왔거나 도움을 받은 일을 적어요.",
        "help": "누구와 무엇을 했는지 구체적으로 적어요. 예: 짝의 코드에서 들여쓰기가 어긋난 줄을 찾아 줬다. 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[할 수 있게 된 것] 새로 알게 된 것이나 할 수 있게 된 것을 한두 문장으로 적어요.",
        "help": "\"~을 알게 되었다\", \"~을 할 수 있게 되었다\"처럼 적어요."
      },
      {
        "t": "s",
        "q": "배운 내용을 얼마나 이해했나요?",
        "low": "거의 이해하지 못했다",
        "high": "친구에게 설명할 수 있다"
      },
      {
        "t": "p",
        "q": "더 알고 싶은 것이나 선생님께 하고 싶은 말이 있으면 적어요.",
        "req": false
      }
    ]
  },
  {
    "id": "d19",
    "title": "[소프트웨어와 생활] Ⅲ-02 활동 기록",
    "name": "Ⅲ-02",
    "desc": "한 활동을 구체적으로 적어요. 잘 쓴 글보다 실제로 한 것, 바꿔 본 값, 막힌 곳이 적힌 기록이 좋은 기록이에요.",
    "items": [
      {
        "t": "p",
        "q": "빙하 데이터 전처리에서 한 일 두 가지와, 각각 하지 않았다면 생겼을 문제를 적어요."
      },
      {
        "t": "p",
        "q": "그래프에서 찾은 전체 경향과 특이점(숫자 포함), 그 뜻을 적어요.",
        "help": "예: 1979년 ○○ → 2026년 ○○, 가장 작은 해 ○○년"
      },
      {
        "t": "p",
        "q": "분석 결과를 행동으로 잇는 방안(개인·학교·사회)을 하나 적어요."
      },
      {
        "t": "p",
        "q": "[문제 해결] 막혔던 곳과, 그것을 어떻게 풀었는지 적어요.",
        "help": "증상 → 확인한 것 → 원인 → 고친 것 순서로 적으면 좋아요. 막힌 곳이 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[스스로 더 한 것] 안내된 것보다 더 해 보았거나 내 생각대로 바꿔 본 것을 적어요.",
        "help": "무엇을, 왜 바꿨고, 결과가 어땠는지 적어요. 예: 도전 문제의 조건을 바꿔 다른 데이터로도 확인해 봤다. 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[함께 한 일] 짝이나 모둠 활동에서 내가 맡은 일, 친구를 도왔거나 도움을 받은 일을 적어요.",
        "help": "누구와 무엇을 했는지 구체적으로 적어요. 예: 짝의 코드에서 들여쓰기가 어긋난 줄을 찾아 줬다. 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[할 수 있게 된 것] 새로 알게 된 것이나 할 수 있게 된 것을 한두 문장으로 적어요.",
        "help": "\"~을 알게 되었다\", \"~을 할 수 있게 되었다\"처럼 적어요."
      },
      {
        "t": "s",
        "q": "배운 내용을 얼마나 이해했나요?",
        "low": "거의 이해하지 못했다",
        "high": "친구에게 설명할 수 있다"
      },
      {
        "t": "p",
        "q": "더 알고 싶은 것이나 선생님께 하고 싶은 말이 있으면 적어요.",
        "req": false
      }
    ]
  },
  {
    "id": "d20",
    "title": "[소프트웨어와 생활] Ⅲ-03 활동 기록",
    "name": "Ⅲ-03",
    "desc": "한 활동을 구체적으로 적어요. 잘 쓴 글보다 실제로 한 것, 바꿔 본 값, 막힌 곳이 적힌 기록이 좋은 기록이에요.",
    "items": [
      {
        "t": "p",
        "q": "모기 데이터에서 범위가 섞인 문제를 어떻게 찾고(어떤 출력에서) 어떻게 고쳤는지 적어요."
      },
      {
        "t": "p",
        "q": "그래프로 찾은 모기가 늘고 줄어드는 시기와 장소별 차이를 적어요. 연습용 데이터인지 실제 데이터인지도 밝혀요."
      },
      {
        "t": "p",
        "q": "이 결과를 모기 물림 예방에 활용하는 방안을 적어요."
      },
      {
        "t": "p",
        "q": "[문제 해결] 막혔던 곳과, 그것을 어떻게 풀었는지 적어요.",
        "help": "증상 → 확인한 것 → 원인 → 고친 것 순서로 적으면 좋아요. 막힌 곳이 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[스스로 더 한 것] 안내된 것보다 더 해 보았거나 내 생각대로 바꿔 본 것을 적어요.",
        "help": "무엇을, 왜 바꿨고, 결과가 어땠는지 적어요. 예: 도전 문제의 조건을 바꿔 다른 데이터로도 확인해 봤다. 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[함께 한 일] 짝이나 모둠 활동에서 내가 맡은 일, 친구를 도왔거나 도움을 받은 일을 적어요.",
        "help": "누구와 무엇을 했는지 구체적으로 적어요. 예: 짝의 코드에서 들여쓰기가 어긋난 줄을 찾아 줬다. 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[할 수 있게 된 것] 새로 알게 된 것이나 할 수 있게 된 것을 한두 문장으로 적어요.",
        "help": "\"~을 알게 되었다\", \"~을 할 수 있게 되었다\"처럼 적어요."
      },
      {
        "t": "s",
        "q": "배운 내용을 얼마나 이해했나요?",
        "low": "거의 이해하지 못했다",
        "high": "친구에게 설명할 수 있다"
      },
      {
        "t": "p",
        "q": "더 알고 싶은 것이나 선생님께 하고 싶은 말이 있으면 적어요.",
        "req": false
      }
    ]
  },
  {
    "id": "d21",
    "title": "[소프트웨어와 생활] Ⅲ-04 활동 기록",
    "name": "Ⅲ-04",
    "desc": "한 활동을 구체적으로 적어요. 잘 쓴 글보다 실제로 한 것, 바꿔 본 값, 막힌 곳이 적힌 기록이 좋은 기록이에요.",
    "items": [
      {
        "t": "p",
        "q": "물가 데이터에서 행과 열을 바꾸고 숫자로 바꾼 까닭을 적어요."
      },
      {
        "t": "p",
        "q": "실제 데이터(지표누리 또는 국가통계포털)에서 알게 된 물가 변화 하나를 숫자와 함께 적어요."
      },
      {
        "t": "p",
        "q": "데이터 분석 결과를 알릴 때 지켜야 할 점을 Ⅲ단원에서 한 분석의 예를 들어 적어요."
      },
      {
        "t": "p",
        "q": "[진로와 관심] 지금까지 배운 것 가운데 내 진로나 관심 분야와 이어지는 것이 있다면 적어요.",
        "help": "어떤 내용이 어떤 분야와 어떻게 이어지는지 적어요. 이 수업을 계기로 더 찾아보거나 읽은 것이 있으면 함께 적어요.",
        "req": false
      },
      {
        "t": "p",
        "q": "[문제 해결] 막혔던 곳과, 그것을 어떻게 풀었는지 적어요.",
        "help": "증상 → 확인한 것 → 원인 → 고친 것 순서로 적으면 좋아요. 막힌 곳이 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[스스로 더 한 것] 안내된 것보다 더 해 보았거나 내 생각대로 바꿔 본 것을 적어요.",
        "help": "무엇을, 왜 바꿨고, 결과가 어땠는지 적어요. 예: 도전 문제의 조건을 바꿔 다른 데이터로도 확인해 봤다. 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[함께 한 일] 짝이나 모둠 활동에서 내가 맡은 일, 친구를 도왔거나 도움을 받은 일을 적어요.",
        "help": "누구와 무엇을 했는지 구체적으로 적어요. 예: 짝의 코드에서 들여쓰기가 어긋난 줄을 찾아 줬다. 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[할 수 있게 된 것] 새로 알게 된 것이나 할 수 있게 된 것을 한두 문장으로 적어요.",
        "help": "\"~을 알게 되었다\", \"~을 할 수 있게 되었다\"처럼 적어요."
      },
      {
        "t": "s",
        "q": "배운 내용을 얼마나 이해했나요?",
        "low": "거의 이해하지 못했다",
        "high": "친구에게 설명할 수 있다"
      },
      {
        "t": "p",
        "q": "더 알고 싶은 것이나 선생님께 하고 싶은 말이 있으면 적어요.",
        "req": false
      }
    ]
  },
  {
    "id": "d23",
    "title": "[소프트웨어와 생활] Ⅳ-02 활동 기록",
    "name": "Ⅳ-02",
    "desc": "한 활동을 구체적으로 적어요. 잘 쓴 글보다 실제로 한 것, 바꿔 본 값, 막힌 곳이 적힌 기록이 좋은 기록이에요.",
    "items": [
      {
        "t": "p",
        "q": "급식실(또는 내가 고른 상황) 시뮬레이션 모델의 객체, 규칙, 일부러 뺀 것을 적어요."
      },
      {
        "t": "p",
        "q": "감염 확산 맛보기에서 사람 수를 바꿨을 때의 결과와, 이 모델이 현실과 다른 점을 적어요."
      },
      {
        "t": "p",
        "q": "우리 모둠이 구상한 시뮬레이션 프로그램의 목적(예측·실험·게임)과 네 단계 계획을 적어요."
      },
      {
        "t": "p",
        "q": "[문제 해결] 막혔던 곳과, 그것을 어떻게 풀었는지 적어요.",
        "help": "증상 → 확인한 것 → 원인 → 고친 것 순서로 적으면 좋아요. 막힌 곳이 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[스스로 더 한 것] 안내된 것보다 더 해 보았거나 내 생각대로 바꿔 본 것을 적어요.",
        "help": "무엇을, 왜 바꿨고, 결과가 어땠는지 적어요. 예: 도전 문제의 조건을 바꿔 다른 데이터로도 확인해 봤다. 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[함께 한 일] 짝이나 모둠 활동에서 내가 맡은 일, 친구를 도왔거나 도움을 받은 일을 적어요.",
        "help": "누구와 무엇을 했는지 구체적으로 적어요. 예: 짝의 코드에서 들여쓰기가 어긋난 줄을 찾아 줬다. 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[할 수 있게 된 것] 새로 알게 된 것이나 할 수 있게 된 것을 한두 문장으로 적어요.",
        "help": "\"~을 알게 되었다\", \"~을 할 수 있게 되었다\"처럼 적어요."
      },
      {
        "t": "s",
        "q": "배운 내용을 얼마나 이해했나요?",
        "low": "거의 이해하지 못했다",
        "high": "친구에게 설명할 수 있다"
      },
      {
        "t": "p",
        "q": "더 알고 싶은 것이나 선생님께 하고 싶은 말이 있으면 적어요.",
        "req": false
      }
    ]
  },
  {
    "id": "d25",
    "title": "[소프트웨어와 생활] Ⅳ-03-2 활동 기록",
    "name": "Ⅳ-03-2",
    "desc": "한 활동을 구체적으로 적어요. 잘 쓴 글보다 실제로 한 것, 바꿔 본 값, 막힌 곳이 적힌 기록이 좋은 기록이에요.",
    "items": [
      {
        "t": "p",
        "q": "코흐의 눈송이를 알지오매스로 그린 방법(함수, 재귀, 멈추는 조건)과 결과에서 보인 자기 닮음을 적어요."
      },
      {
        "t": "p",
        "q": "점의 수를 바꿔 가며 구한 원주율과, 점의 수와 정확도의 관계를 적어요."
      },
      {
        "t": "p",
        "q": "몬티홀 문제에 대한 내 처음 예상과 시뮬레이션 결과를 견주어 적어요."
      },
      {
        "t": "p",
        "q": "[문제 해결] 막혔던 곳과, 그것을 어떻게 풀었는지 적어요.",
        "help": "증상 → 확인한 것 → 원인 → 고친 것 순서로 적으면 좋아요. 막힌 곳이 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[스스로 더 한 것] 안내된 것보다 더 해 보았거나 내 생각대로 바꿔 본 것을 적어요.",
        "help": "무엇을, 왜 바꿨고, 결과가 어땠는지 적어요. 예: 도전 문제의 조건을 바꿔 다른 데이터로도 확인해 봤다. 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[함께 한 일] 짝이나 모둠 활동에서 내가 맡은 일, 친구를 도왔거나 도움을 받은 일을 적어요.",
        "help": "누구와 무엇을 했는지 구체적으로 적어요. 예: 짝의 코드에서 들여쓰기가 어긋난 줄을 찾아 줬다. 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[할 수 있게 된 것] 새로 알게 된 것이나 할 수 있게 된 것을 한두 문장으로 적어요.",
        "help": "\"~을 알게 되었다\", \"~을 할 수 있게 되었다\"처럼 적어요."
      },
      {
        "t": "s",
        "q": "배운 내용을 얼마나 이해했나요?",
        "low": "거의 이해하지 못했다",
        "high": "친구에게 설명할 수 있다"
      },
      {
        "t": "p",
        "q": "더 알고 싶은 것이나 선생님께 하고 싶은 말이 있으면 적어요.",
        "req": false
      }
    ]
  },
  {
    "id": "d27",
    "title": "[소프트웨어와 생활] Ⅳ-04-2 활동 기록",
    "name": "Ⅳ-04-2",
    "desc": "한 활동을 구체적으로 적어요. 잘 쓴 글보다 실제로 한 것, 바꿔 본 값, 막힌 곳이 적힌 기록이 좋은 기록이에요.",
    "items": [
      {
        "t": "p",
        "q": "공의 낙하 시뮬레이션에서 반복할 때마다 속도와 위치를 어떻게 바꾸는지, 바꿔 본 변수와 결과를 적어요."
      },
      {
        "t": "p",
        "q": "공식으로 계산한 값과 시뮬레이션 결과를 견주고, dt에 따라 어떻게 달라졌는지 적어요."
      },
      {
        "t": "p",
        "q": "밀집도(입자 수)에 따른 감염 확산 실험 결과와, 그것으로 설명할 수 있는 예방 수칙을 적어요."
      },
      {
        "t": "p",
        "q": "[문제 해결] 막혔던 곳과, 그것을 어떻게 풀었는지 적어요.",
        "help": "증상 → 확인한 것 → 원인 → 고친 것 순서로 적으면 좋아요. 막힌 곳이 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[스스로 더 한 것] 안내된 것보다 더 해 보았거나 내 생각대로 바꿔 본 것을 적어요.",
        "help": "무엇을, 왜 바꿨고, 결과가 어땠는지 적어요. 예: 도전 문제의 조건을 바꿔 다른 데이터로도 확인해 봤다. 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[함께 한 일] 짝이나 모둠 활동에서 내가 맡은 일, 친구를 도왔거나 도움을 받은 일을 적어요.",
        "help": "누구와 무엇을 했는지 구체적으로 적어요. 예: 짝의 코드에서 들여쓰기가 어긋난 줄을 찾아 줬다. 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[할 수 있게 된 것] 새로 알게 된 것이나 할 수 있게 된 것을 한두 문장으로 적어요.",
        "help": "\"~을 알게 되었다\", \"~을 할 수 있게 되었다\"처럼 적어요."
      },
      {
        "t": "s",
        "q": "배운 내용을 얼마나 이해했나요?",
        "low": "거의 이해하지 못했다",
        "high": "친구에게 설명할 수 있다"
      },
      {
        "t": "p",
        "q": "더 알고 싶은 것이나 선생님께 하고 싶은 말이 있으면 적어요.",
        "req": false
      }
    ]
  },
  {
    "id": "d28",
    "title": "[소프트웨어와 생활] Ⅳ-05 활동 기록",
    "name": "Ⅳ-05",
    "desc": "한 활동을 구체적으로 적어요. 잘 쓴 글보다 실제로 한 것, 바꿔 본 값, 막힌 곳이 적힌 기록이 좋은 기록이에요.",
    "items": [
      {
        "t": "p",
        "q": "내 시뮬레이션 프로젝트의 문제와 모델(객체, 규칙, 가정)을 적어요."
      },
      {
        "t": "p",
        "q": "조건을 바꿔 실행한 결과와 모델 평가(현실과 비슷한 점, 다른 점과 까닭)를 적어요."
      },
      {
        "t": "p",
        "q": "결과를 근거로 한 문제 해결 제안과, 받은 피드백으로 고치고 싶은 점을 적어요."
      },
      {
        "t": "p",
        "q": "[진로와 관심] 지금까지 배운 것 가운데 내 진로나 관심 분야와 이어지는 것이 있다면 적어요.",
        "help": "어떤 내용이 어떤 분야와 어떻게 이어지는지 적어요. 이 수업을 계기로 더 찾아보거나 읽은 것이 있으면 함께 적어요.",
        "req": false
      },
      {
        "t": "p",
        "q": "[문제 해결] 막혔던 곳과, 그것을 어떻게 풀었는지 적어요.",
        "help": "증상 → 확인한 것 → 원인 → 고친 것 순서로 적으면 좋아요. 막힌 곳이 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[스스로 더 한 것] 안내된 것보다 더 해 보았거나 내 생각대로 바꿔 본 것을 적어요.",
        "help": "무엇을, 왜 바꿨고, 결과가 어땠는지 적어요. 예: 도전 문제의 조건을 바꿔 다른 데이터로도 확인해 봤다. 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[함께 한 일] 짝이나 모둠 활동에서 내가 맡은 일, 친구를 도왔거나 도움을 받은 일을 적어요.",
        "help": "누구와 무엇을 했는지 구체적으로 적어요. 예: 짝의 코드에서 들여쓰기가 어긋난 줄을 찾아 줬다. 없었다면 \"없음\"이라고 적어요."
      },
      {
        "t": "p",
        "q": "[할 수 있게 된 것] 새로 알게 된 것이나 할 수 있게 된 것을 한두 문장으로 적어요.",
        "help": "\"~을 알게 되었다\", \"~을 할 수 있게 되었다\"처럼 적어요."
      },
      {
        "t": "s",
        "q": "배운 내용을 얼마나 이해했나요?",
        "low": "거의 이해하지 못했다",
        "high": "친구에게 설명할 수 있다"
      },
      {
        "t": "p",
        "q": "더 알고 싶은 것이나 선생님께 하고 싶은 말이 있으면 적어요.",
        "req": false
      }
    ]
  }
];

// 문항이 바뀌면 이 값이 달라진다. syncForms 가 "이번 판으로 이미 바꾼 설문지"를 가려내는 데 쓴다.
const FORMS_VERSION = '45eab74f9b';

const FORMS_SHEET_NAME = '소프트웨어와 생활 설문 응답';

// [사용자 2026-12-24] 설문지와 응답 시트를 만들 때 내 드라이브 맨 위가 아니라 과목 폴더에 넣는다.
// 스크립트 속성 forms_folder(폴더 ID)가 있으면 그 폴더, 없으면 내 드라이브 > 수업 > 이름이 아래 값으로 시작하는 폴더.
// 폴더를 찾지 못하면 전처럼 내 드라이브 맨 위에 둔다(실행 기록에 알림). 옮겨도 주소는 그대로다.
const FORMS_FOLDER_PATH = ['수업', '2027 소프트웨어'];
let formsFolderCache_ = undefined;

function formsFolder_() {
  if (formsFolderCache_ !== undefined) return formsFolderCache_;
  formsFolderCache_ = null;
  const id = PropertiesService.getScriptProperties().getProperty('forms_folder');
  if (id) {
    try { formsFolderCache_ = DriveApp.getFolderById(id); return formsFolderCache_; } catch (err) { Logger.log('forms_folder 의 폴더를 열지 못했어요: ' + err); }
  }
  let cur = DriveApp.getRootFolder();
  for (let i = 0; i < FORMS_FOLDER_PATH.length; i++) {
    const want = FORMS_FOLDER_PATH[i];
    let found = null;
    const exact = cur.getFoldersByName(want);
    if (exact.hasNext()) found = exact.next();
    else {
      const all = cur.getFolders();
      while (all.hasNext()) { const f = all.next(); if (f.getName().indexOf(want) === 0) { found = f; break; } }
    }
    if (!found) { Logger.log('폴더 "' + FORMS_FOLDER_PATH.slice(0, i + 1).join(' > ') + '"를 찾지 못해 내 드라이브 맨 위에 둬요. 스크립트 속성 forms_folder 에 폴더 ID를 넣어도 돼요.'); return null; }
    cur = found;
  }
  formsFolderCache_ = cur;
  return cur;
}

function toFolder_(fileId) {
  const folder = formsFolder_();
  if (!folder) return false;
  try { DriveApp.getFileById(fileId).moveTo(folder); return true; } catch (err) { Logger.log('폴더로 옮기지 못했어요: ' + err); return false; }
}

/** 이미 만든 설문지와 응답 시트를 과목 폴더로 옮긴다. 여러 번 실행해도 된다. 주소는 그대로라서 다시 배포하지 않아도 된다. */
function moveFormsToFolder() {
  const props = PropertiesService.getScriptProperties();
  const folder = formsFolder_();
  if (!folder) return;
  let n = 0;
  FORM_DEFS.forEach(function (def) {
    const raw = props.getProperty('form_' + def.id);
    if (!raw) return;
    const f = JSON.parse(raw);
    if (!f.edit) { Logger.log(def.id + ': 직접 넣은 주소라서 건너뜀.'); return; }
    try { if (toFolder_(FormApp.openByUrl(f.edit).getId())) n += 1; } catch (err) { Logger.log(def.id + ': ' + err); }
  });
  const sheetId = props.getProperty('forms_sheet');
  if (sheetId && toFolder_(sheetId)) n += 1;
  Logger.log('"' + folder.getName() + '" 폴더로 ' + n + '개를 옮겼어요.');
}

/** 아직 만들지 않은 설문지를 만든다. 여러 번 실행해도 된다. */
function makeForms() {
  const props = PropertiesService.getScriptProperties();
  const started = Date.now();
  let made = 0;
  let left = 0;
  FORM_DEFS.forEach(function (def) {
    if (props.getProperty('form_' + def.id)) return;
    if (Date.now() - started > 4 * 60 * 1000) { left += 1; return; } // 실행 시간 한도(6분) 전에 멈춘다
    const info = makeForm_(def, props);
    props.setProperty('form_' + def.id, JSON.stringify(info));
    props.setProperty('synced_' + def.id, FORMS_VERSION);
    made += 1;
    Logger.log('만듦: ' + def.title);
  });
  if (left > 0) Logger.log('★ 시간이 모자라 ' + left + '개가 남았어요. makeForms 를 다시 실행하세요.');
  else Logger.log('끝. 이번에 ' + made + '개를 만들었어요. 웹 앱을 새 버전으로 배포하면 사이트에 단추가 나타나요.');
  listForms();
}

/** 만든 설문지의 주소를 실행 기록에 적는다. */
function listForms() {
  const props = PropertiesService.getScriptProperties();
  FORM_DEFS.forEach(function (def) {
    const raw = props.getProperty('form_' + def.id);
    if (!raw) { Logger.log(def.id + '  (아직 없음)  ' + def.title); return; }
    const f = JSON.parse(raw);
    Logger.log(def.id + '  ' + def.title + '\n   응답: ' + f.url + '\n   편집: ' + (f.edit || '-'));
  });
  const sheetId = props.getProperty('forms_sheet');
  if (sheetId) Logger.log('응답 시트: https://docs.google.com/spreadsheets/d/' + sheetId + '/edit');
}

const SID_HELP = '예: 20101';

function sidHelp_(sid) {
  sid.setHelpText(SID_HELP);
  try {
    sid.setValidation(FormApp.createTextValidation().setHelpText('학번을 숫자로 적어요. ' + SID_HELP).requireTextMatchesPattern('^[0-9]{5}$').build());
  } catch (err) { /* 검사를 걸지 못해도 설문지는 쓸 수 있다 */ }
}

function addItems_(form, def) {
  def.items.forEach(function (it) {
    const req = it.req !== false;
    let item;
    if (it.t === 'p') item = form.addParagraphTextItem();
    else if (it.t === 't') item = form.addTextItem();
    else if (it.t === 'c') item = form.addMultipleChoiceItem().setChoiceValues(it.opts);
    else if (it.t === 'k') item = form.addCheckboxItem().setChoiceValues(it.opts);
    else if (it.t === 's') item = form.addScaleItem().setBounds(1, 5).setLabels(it.low || '', it.high || '');
    else return;
    item.setTitle(it.q).setRequired(req);
    if (it.help) item.setHelpText(it.help);
  });
}

/**
 * 이미 만든 설문지의 문항을 이 파일의 문항으로 바꿔 넣는다. 설문지 주소와 사이트 연결은 그대로다.
 * "학교"와 "학번" 문항은 남기고(학번의 도움말만 고친다) 나머지 문항을 지운 뒤 새로 넣는다.
 * ★ 학생 응답을 받기 시작한 뒤에는 실행하지 않는다. 지운 문항에 달린 응답은 설문지에서 사라진다.
 *    그래서 응답이 하나라도 있는 설문지는 건너뛴다(시험 삼아 넣은 응답은 설문지의 "응답" 탭에서 먼저 지운다).
 */
function syncForms() {
  const props = PropertiesService.getScriptProperties();
  const started = Date.now();
  let done = 0;
  let left = 0;
  let skipped = 0;
  FORM_DEFS.forEach(function (def) {
    const raw = props.getProperty('form_' + def.id);
    if (!raw) { Logger.log(def.id + ': 아직 만들지 않았어요. makeForms 를 실행하세요.'); return; }
    if (props.getProperty('synced_' + def.id) === FORMS_VERSION) return; // 이번 판으로 이미 바꿨다
    if (Date.now() - started > 4 * 60 * 1000) { left += 1; return; }
    const f = JSON.parse(raw);
    if (!f.edit) { Logger.log(def.id + ': 직접 넣은 주소라서 건너뜀'); skipped += 1; return; }
    const form = FormApp.openByUrl(f.edit);
    if (form.getResponses().length > 0) { Logger.log('★ ' + def.id + ': 응답이 있어서 건너뜀. 응답을 지운 뒤 다시 실행하거나 설문지에서 직접 고치세요.'); skipped += 1; return; }
    const items = form.getItems();
    const keep = items.length >= 1 && items[0].getTitle() === '학번' ? 1
      : (items.length >= 2 && items[0].getTitle() === '학교' && items[1].getTitle() === '학번' ? 2 : 0);
    if (!keep) {
      Logger.log('★ ' + def.id + ': 맨 앞 문항이 "학번"(또는 "학교", "학번")이 아니라서 건너뜀(직접 고친 설문지로 보여요).');
      skipped += 1;
      return;
    }
    form.setTitle(def.title);
    form.setDescription(def.desc);
    sidHelp_(items[keep - 1].asTextItem());
    for (let i = items.length - 1; i >= keep; i -= 1) form.deleteItem(items[i]);
    addItems_(form, def);
    props.setProperty('synced_' + def.id, FORMS_VERSION);
    done += 1;
    Logger.log('바꿈: ' + def.title);
  });
  if (left > 0) Logger.log('★ 시간이 모자라 ' + left + '개가 남았어요. syncForms 를 다시 실행하세요.');
  else Logger.log('끝. 이번에 ' + done + '개를 바꿨고 ' + skipped + '개를 건너뛰었어요. 주소가 그대로라서 다시 배포하지 않아도 돼요.');
}

/**
 * 학기 말에: 모든 활동 기록 응답을 학생별로 모은 시트 "학생별 모음"을 응답 시트 파일 안에 만든다.
 * 한 줄 = 학생 한 명이 한 문항에 쓴 답. 학교·학번으로 걸러 읽으면 한 학생의 한 학기 기록이 차례로 보인다.
 * 여러 번 실행해도 된다(그때마다 새로 만든다). 응답을 고치지 않는다.
 */
function makeSummary() {
  const props = PropertiesService.getScriptProperties();
  const sheetId = props.getProperty('forms_sheet');
  if (!sheetId) { Logger.log('응답 시트가 없어요.'); return; }
  const ss = SpreadsheetApp.openById(sheetId);
  const idOf = function (url) { const m = String(url || '').match(/\/forms\/d\/([^/]+)/); return m ? m[1] : ''; };
  const byForm = {};
  FORM_DEFS.forEach(function (def, order) {
    const raw = props.getProperty('form_' + def.id);
    if (!raw) return;
    const id = idOf(JSON.parse(raw).edit);
    if (id) byForm[id] = { name: def.id === 'survey' ? '첫 시간 설문' : (def.name || def.id), order: order };
  });
  const rows = [];
  ss.getSheets().forEach(function (sh) {
    const info = byForm[idOf(sh.getFormUrl())];
    if (!info || sh.getLastRow() < 2) return;
    const values = sh.getDataRange().getDisplayValues();
    const stamps = sh.getRange(1, 1, sh.getLastRow(), 1).getValues();   // 응답한 시각(날짜 값)
    const head = values[0];
    const cSchool = head.indexOf('학교');
    const cSid = head.indexOf('학번');
    if (cSid < 0) return;
    for (let r = 1; r < values.length; r += 1) {
      for (let c = 1; c < head.length; c += 1) {
        if (c === cSchool || c === cSid || !head[c]) continue;
        const answer = values[r][c];
        if (answer === '') continue;
        const school = cSchool >= 0 && values[r][cSchool] ? values[r][cSchool] : schoolOf_(stamps[r][0]);
        rows.push([school, values[r][cSid], info.order, info.name, head[c], answer, values[r][0]]);
      }
    }
  });
  rows.sort(function (a, b) { return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : a[2] - b[2]; });
  const NAME = '학생별 모음';
  let out = ss.getSheetByName(NAME);
  if (out) out.clear(); else out = ss.insertSheet(NAME, 0);
  const head = ['학교', '학번', '회차', '문항', '답', '쓴 시각'];
  out.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold');
  out.setFrozenRows(1);
  if (rows.length) {
    out.getRange(2, 1, rows.length, head.length).setValues(rows.map(function (r) { return [r[0], r[1], r[3], r[4], r[5], r[6]]; }));
    out.getRange(2, 5, rows.length, 1).setWrap(true);
  }
  out.setColumnWidth(4, 320);
  out.setColumnWidth(5, 520);
  const oldFilter = out.getFilter();
  if (oldFilter) oldFilter.remove();
  out.getRange(1, 1, Math.max(rows.length, 1) + 1, head.length).createFilter();
  Logger.log('"' + NAME + '" 시트에 ' + rows.length + '줄을 모았어요: https://docs.google.com/spreadsheets/d/' + sheetId + '/edit');
}

/** 응답한 날짜로 "와우고 2027-1" 같은 학교(+학기) 값을 만든다. 사이트의 src/data/config.js termOf() 와 같은 규칙. */
function schoolOf_(when) {
  const d = when instanceof Date ? when : new Date(when);
  const name = String(SCHOOLS[0]).replace(/\s*\d{4}-[12]$/, '');
  if (isNaN(d.getTime())) return name;
  const m = d.getMonth() + 1;
  let year = d.getFullYear();
  let sem = 1;
  if (m >= 8) sem = 2;
  else if (m === 1) { year -= 1; sem = 2; }
  if (year < 2027) { year = 2027; sem = 1; }
  return name + ' ' + year + '-' + sem;
}

/**
 * 이미 만든 설문지에서 "학교" 문항을 지운다(학생에게 보이지 않게). 한 번만 실행하면 된다.
 * 그 문항에 달린 응답 값은 설문지에서 사라진다(응답 시트에 이미 적힌 값은 남는다). 학번 미리 채우기는 그대로다.
 */
function removeSchoolItem() {
  const props = PropertiesService.getScriptProperties();
  FORM_DEFS.forEach(function (def) {
    const raw = props.getProperty('form_' + def.id);
    if (!raw) return;
    const f = JSON.parse(raw);
    if (!f.edit) { Logger.log(def.id + ': 직접 넣은 주소라서 건너뜀. 설문지에서 직접 지우세요.'); return; }
    const form = FormApp.openByUrl(f.edit);
    let n = 0;
    form.getItems().forEach(function (it) { if (it.getTitle() === '학교') { form.deleteItem(it); n += 1; } });
    f.school = '';
    props.setProperty('form_' + def.id, JSON.stringify(f));
    Logger.log(def.title + ': "학교" 문항 ' + n + '개를 지웠어요.');
  });
  Logger.log('끝. 주소가 그대로라서 다시 배포하지 않아도 돼요.');
}

function makeForm_(def, props) {
  const form = FormApp.create(def.title);
  toFolder_(form.getId());
  form.setDescription(def.desc);
  // 학교 계정에서는 "같은 기관 사용자만"과 "이메일 수집"이 기본으로 켜질 수 있다. 세 학교 학생이 학번만으로 쓰도록 끈다.
  try { form.setRequireLogin(false); } catch (err) { /* 개인 계정에는 이 설정이 없다 */ }
  try { form.setCollectEmail(false); } catch (err) { /* 무시 */ }
  try { form.setAllowResponseEdits(true); } catch (err) { /* 무시 */ }
  try { form.setShowLinkToRespondAgain(false); } catch (err) { /* 무시 */ }
  try { form.setConfirmationMessage('기록했어요. 고칠 것이 있으면 아래 "응답 수정"으로 고칠 수 있어요.'); } catch (err) { /* 무시 */ }

  // "학교" 문항은 넣지 않는다(2026-12-12). 학기는 응답한 날짜로 알 수 있다(makeSummary 가 날짜로 "학교" 값을 만든다).
  const sid = form.addTextItem().setTitle('학번').setRequired(true);
  sidHelp_(sid);
  addItems_(form, def);

  // 학번을 미리 채우는 주소에서 문항의 entry 이름을 알아낸다.
  let base = form.getPublishedUrl();
  let schoolEntry = '';
  let sidEntry = '';
  try {
    const pre = form.createResponse()
      .withItemResponse(sid.createResponse('00000'))
      .toPrefilledUrl();
    const parts = pre.split('?');
    base = parts[0];
    (parts[1] || '').split('&').forEach(function (kv) {
      const i = kv.indexOf('=');
      if (i < 0) return;
      const k = kv.slice(0, i);
      const v = decodeURIComponent(kv.slice(i + 1).replace(/\+/g, ' '));
      if (k.indexOf('entry.') !== 0) return;
      if (v === '00000') sidEntry = k;
    });
  } catch (err) { Logger.log('미리 채우기 주소를 만들지 못했어요(' + def.id + '): ' + err); }

  // 응답을 한 파일의 시트로 모은다(설문지마다 탭 하나).
  try {
    let sheetId = props.getProperty('forms_sheet');
    if (!sheetId) {
      sheetId = SpreadsheetApp.create(FORMS_SHEET_NAME).getId();
      toFolder_(sheetId);
      props.setProperty('forms_sheet', sheetId);
    }
    form.setDestination(FormApp.DestinationType.SPREADSHEET, sheetId);
  } catch (err) { Logger.log('응답 시트에 잇지 못했어요(' + def.id + '). 응답은 설문지 안에 그대로 쌓여요: ' + err); }

  return { url: base, school: schoolEntry, sid: sidEntry, edit: form.getEditUrl(), title: def.title };
}
