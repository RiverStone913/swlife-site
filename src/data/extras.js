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

export const SYNTAX = {
  'c-pc-system': {
    kind: '개념', title: '입력 → 처리 → 출력',
    body: '피지컬 컴퓨팅 시스템은 현실의 정보를 감지하는 <b>센서</b>(입력), 신호를 받아 판단하는 <b>마이크로컨트롤러</b>(처리), 빛·소리·움직임으로 반응하는 <b>액추에이터</b>(출력)로 이루어져요. 같은 부품이라도 프로그램을 바꾸면 다르게 움직여요.',
    q: 'LED, 부저, 서보모터를 묶어 부르는 말은?', answer: '액추에이터',
    explain: '현실에 빛·소리·움직임을 내보내는 출력 장치예요.',
  },
  's-setup-loop': {
    title: 'setup() 과 loop()',
    body: '<b>setup()</b>은 전원을 켜면 처음에 한 번, <b>loop()</b>는 그다음부터 계속 되풀이해요. 핀의 쓰임 정하기, 시리얼 시작은 setup()에, 켜고 끄기·센서 읽기는 loop()에 써요. 명령 끝에는 <code>;</code>을 붙여요.',
    code: 'void setup() {\n  pinMode(13, OUTPUT);   // 한 번만\n}\nvoid loop() {\n  digitalWrite(13, HIGH); // 계속\n}',
    q: 'Serial.begin(9600); 은 setup() 과 loop() 가운데 어디에 쓰나요?', answer: 'setup|setup()',
    explain: '통신은 처음에 한 번만 시작하면 돼요.',
  },
  's-digital-out': {
    title: 'pinMode · digitalWrite · delay',
    body: '<code>pinMode(핀, OUTPUT)</code>으로 출력으로 정하고, <code>digitalWrite(핀, HIGH)</code>로 켜고 <code>LOW</code>로 꺼요. <code>delay(1000)</code>은 1000밀리초(1초) 기다려요. 핀 번호에는 <code>const int LED = 9;</code>처럼 이름을 붙여 두면 고치기 쉬워요.',
    code: 'const int LED = 9;\nvoid setup() { pinMode(LED, OUTPUT); }\nvoid loop() {\n  digitalWrite(LED, HIGH); delay(500);\n  digitalWrite(LED, LOW);  delay(500);\n}',
    q: '0.3초 기다리려면 delay( ) 안에 얼마를 쓰나요?', answer: '300',
    explain: '단위가 밀리초라 0.3초는 300이에요.',
  },
  'c-breadboard': {
    kind: '개념', title: '브레드보드와 LED',
    body: '브레드보드 가운데는 <b>세로 다섯 구멍</b>이 하나로 이어져 있어요. LED는 다리가 <b>긴 쪽이 +</b>, 짧은 쪽이 −이고, 너무 큰 전기가 흐르지 않게 <b>330Ω 저항</b>을 함께 연결해요. 회로는 늘 <b>USB를 뽑고</b> 바꿔요.',
    q: 'LED의 + 쪽 다리는 긴 쪽일까요, 짧은 쪽일까요?', answer: '긴|긴 쪽|긴쪽|길다',
    explain: '거꾸로 꽂으면 켜지지 않아요.',
  },
  's-for': {
    title: 'for 문으로 되풀이하기',
    body: '정해진 횟수만큼 되풀이할 때 써요. <code>for (int i = 0; i &lt; 3; i++)</code>는 i를 0에서 시작해, 3보다 작은 동안, 한 번 돌 때마다 1씩 늘려요. 파이썬의 <code>for i in range(3):</code>와 같아요.',
    code: 'for (int i = 0; i < 3; i++) {\n  digitalWrite(LED, HIGH); delay(300);\n  digitalWrite(LED, LOW);  delay(300);\n}',
    q: 'for (int i = 0; i < 5; i++) 는 몇 번 되풀이하나요?', answer: '5|5번|다섯 번',
    explain: 'i가 0, 1, 2, 3, 4일 때 모두 다섯 번이에요.',
  },
  's-serial': {
    title: '시리얼 모니터로 글자 주고받기',
    body: '<code>Serial.begin(9600)</code>으로 시작하고, <code>Serial.println(값)</code>으로 PC에 보내요. PC에서 보낸 글자는 <code>Serial.available() &gt; 0</code>일 때 <code>Serial.read()</code>로 하나씩 읽어요. 글자는 작은따옴표로 <code>\'g\'</code>처럼 써요.',
    code: "if (Serial.available() > 0) {\n  char c = Serial.read();\n  if (c == 'g') digitalWrite(GREEN, HIGH);\n}",
    q: '시리얼 모니터의 속도(보드레이트)는 스케치의 Serial.begin( ) 값과 같아야 할까요? (예/아니요)', answer: '예|네|같아야|o|O',
    explain: '속도가 다르면 글자가 깨져 보여요.',
  },
  's-analog-in': {
    title: 'analogRead 와 기준값',
    body: '<code>analogRead(A0)</code>는 센서 값을 <b>0~1023</b>으로 읽어요. 교과서의 조도 센서 회로(5V → 센서 → A0 → 10kΩ → GND)는 <b>어두울수록 값이 작아요</b>. 교과서는 기준값을 512로 두지만, 밝을 때와 어두울 때 값을 직접 재고 그 사이를 기준값으로 정해 <code>if (value &lt; LIMIT)</code>처럼 견줘요.',
    code: 'int value = analogRead(A0);\nif (value < 512) {\n  digitalWrite(LED, HIGH);  // 어두우면 켜기\n} else {\n  digitalWrite(LED, LOW);\n}',
    q: '밝을 때 280, 어두울 때 820이 나왔어요. 기준값으로 알맞은 것은? (100 / 550 / 1000)', answer: '550',
    explain: '두 값의 가운데쯤이 알맞아요.',
  },
  's-map': {
    title: 'map 과 analogWrite',
    body: '<code>map(값, 원래최소, 원래최대, 새최소, 새최대)</code>는 한 범위의 값을 다른 범위의 같은 위치로 옮겨요. <code>analogWrite(핀, 0~255)</code>는 ~ 표시 핀(3, 5, 6, 9, 10, 11)에서 세기를 조절해요.',
    code: 'int knob = analogRead(A1);           // 0~1023\nint bright = map(knob, 0, 1023, 0, 255);\nanalogWrite(10, bright);',
    q: 'map(1023, 0, 1023, 0, 180) 의 결과는?', answer: '180',
    explain: '원래 범위의 끝은 새 범위의 끝으로 옮겨져요.',
  },
  's-servo': {
    title: '서보모터와 라이브러리',
    body: '<code>#include &lt;Servo.h&gt;</code>로 라이브러리를 불러와 <code>Servo bar;</code>로 이름을 붙이고, setup()에서 <code>bar.attach(6)</code>, loop()에서 <code>bar.write(각도)</code>로 0~180도를 움직여요.',
    code: '#include <Servo.h>\nServo bar;\nvoid setup() { bar.attach(6); }\nvoid loop() { bar.write(90); }',
    q: '서보모터를 45도로 움직이는 명령은? (bar.write(  );)', answer: 'bar.write(45);|bar.write(45)|45',
    explain: 'write() 괄호 안의 숫자가 각도예요.',
  },
  's-button': {
    title: 'INPUT_PULLUP 버튼',
    body: '<code>pinMode(5, INPUT_PULLUP)</code>로 정하면 저항 없이 버튼을 쓸 수 있어요. 이때 <b>안 누르면 HIGH, 누르면 LOW</b>예요. 그래서 "눌렸으면"은 <code>digitalRead(5) == LOW</code>로 써요.',
    code: 'pinMode(5, INPUT_PULLUP);\n...\nif (digitalRead(5) == LOW) {\n  // 눌렸을 때 할 일\n}',
    q: 'INPUT_PULLUP 버튼을 누르고 있을 때 digitalRead 의 값은? (HIGH/LOW)', answer: 'LOW|low',
    explain: '누르면 GND와 이어져 LOW가 돼요.',
  },
  's-function': {
    title: '함수 만들기',
    body: '자주 쓰는 여러 줄을 한 이름으로 묶어요. <code>void setColor(int red, int green, int blue) { … }</code>처럼 만들고 <code>setColor(255, 0, 0);</code>으로 불러요. 파이썬의 <code>def</code>와 같아요.',
    code: 'void setColor(int r, int g, int b) {\n  analogWrite(9, r); analogWrite(10, g); analogWrite(11, b);\n}\n// 쓰기: setColor(255, 255, 0);  → 노랑',
    q: '빨강과 초록을 모두 255로 켜면 어떤 색이 되나요?', answer: '노랑|노란색|노랑색',
    explain: '빛은 섞을수록 밝아져요. 빨강 + 초록 = 노랑이에요.',
  },
  's-tone': {
    title: 'tone 과 배열',
    body: '<code>tone(핀, 주파수, 길이)</code>로 소리를 내고 <code>noTone(핀)</code>으로 멈춰요. 가운데 도는 262Hz예요. 여러 음을 <code>int notes[8] = {262, 294, …};</code>처럼 <b>배열</b>에 담으면 <code>notes[i]</code>로 차례로 꺼내 쓸 수 있어요(번호는 0부터).',
    code: 'int notes[3] = {262, 330, 392};\nfor (int i = 0; i < 3; i++) {\n  tone(8, notes[i], 250);\n  delay(300);\n}',
    q: 'int notes[8] 배열의 마지막 칸의 번호는?', answer: '7',
    explain: '번호가 0부터 시작하니 여덟 칸의 마지막은 7이에요.',
  },
  's-constrain': {
    title: 'constrain 으로 범위 가두기',
    body: '<code>constrain(값, 최솟값, 최댓값)</code>은 값이 범위를 벗어나면 끝값으로 잘라요. 센서 값을 map()으로 바꾸기 전에 쓰면, 결과가 정한 범위(예: 소리 높이, 밝기 0~255)를 벗어나지 않아요.',
    code: 'value = constrain(value, 250, 800);      // 어둠 250 ~ 밝음 800\nint pitch = map(value, 800, 250, 262, 1047); // 어두울수록 높은 소리',
    q: 'constrain(1000, 250, 800) 의 결과는?', answer: '800',
    explain: '최댓값 800보다 크니 800으로 잘려요.',
  },
  's-neopixel': {
    title: '네오픽셀 기본',
    body: '라이브러리를 설치하고 <code>Adafruit_NeoPixel ring(12, 6, NEO_GRB + NEO_KHZ800);</code>로 만들어요. <code>ring.setPixelColor(i, ring.Color(r, g, b))</code>로 색을 정하고 <b><code>ring.show()</code>를 불러야 실제로 켜져요</b>. <code>clear()</code>는 모두 끄기로 정해요. 밝기는 <code>setBrightness(30~60)</code>로 낮게 써요.',
    code: 'ring.clear();\nfor (int i = 0; i < 4; i++) ring.setPixelColor(i, ring.Color(255, 0, 0));\nring.show();',
    q: '색을 정한 뒤 실제로 LED를 켜는 함수는?', answer: 'show|show()|ring.show()|ring.show();',
    explain: 'setPixelColor 는 정해 두기만 해요.',
  },
  's-edge': {
    title: '버튼이 눌린 순간 알아채기',
    body: '바로 전 상태를 <code>last</code>에 기억해 두고, <b>전에는 HIGH, 지금은 LOW</b>일 때만 반응하면 누르고 있어도 한 번만 바뀌어요. 0, 1, 2를 돌려 쓰려면 <code>mode = (mode + 1) % 3</code>처럼 나머지를 써요.',
    code: 'int now = digitalRead(BTN);\nif (last == HIGH && now == LOW) {\n  mode = (mode + 1) % 3;\n}\nlast = now;',
    q: 'mode 가 2일 때 mode = (mode + 1) % 3 을 하면?', answer: '0',
    explain: '3을 3으로 나눈 나머지는 0이에요.',
  },
  'c-media-art': {
    kind: '개념', title: '미디어 아트와 창작 과정',
    body: '<b>미디어 아트</b>는 영상, 빛, 소리, 센서 같은 기술을 재료로 만드는 예술이에요. 피지컬 컴퓨팅을 더하면 관객에게 반응하는 인터랙티브 작품이 돼요. 창작 과정: 주제 정하기 → 표현 방법 구상 → 센서·액추에이터 고르기 → 회로와 프로그램 → 전시하며 고치기.',
    q: '미디어 아트 창작 과정에서 맨 처음 할 일은? (주제 정하기 / 회로 만들기)', answer: '주제 정하기|주제',
    explain: '관객에게 무엇을 느끼게 할지가 먼저 정해져야 해요.',
  },
  'c-wearable': {
    kind: '개념', title: '웨어러블 장치',
    body: '몸에 입거나 지니고 다니며 쓰는 컴퓨팅 장치예요(스마트 워치, 빛나는 안전 가방). 작고 가볍고, 전원이 오래가고, 착용한 사람에게 불편하지 않아야 해요. 설계는 <b>누가, 언제, 어떤 불편함</b> 때문에 쓰는지에서 출발해요.',
    q: '웨어러블 장치를 설계할 때 가장 먼저 생각할 것은? (사용자 / 부품 가격)', answer: '사용자|사용자의 요구|사용자 요구',
    explain: '쓰는 사람과 상황이 정해져야 필요한 센서와 출력이 정해져요.',
  },
  'c-open-source': {
    kind: '개념', title: '공유와 오픈 소스',
    body: '코드를 공개해 누구나 쓰고 고치고 다시 나눌 수 있게 하는 것을 <b>오픈 소스</b>라고 해요. Servo, NeoPixel 라이브러리도 오픈 소스예요. 남의 코드를 쓸 때는 <b>출처를 밝히고 사용 조건(라이선스)을 지켜요</b>. 좋은 피드백은 구체적이고, 근거가 있고, 고칠 방향을 함께 말해요.',
    q: '공개된 코드를 쓸 때 꼭 밝혀야 하는 것은? (출처 / 내 이름)', answer: '출처',
    explain: '만든 사람과 주소를 밝히는 것이 공유 문화를 지키는 방법이에요.',
  },
  'c-orient': {
    kind: '개념', title: '이 웹 교과서로 배우는 법',
    body: '한 학기 <b>48차시</b> 동안 Ⅰ(세상을 바꾼 소프트웨어) → Ⅱ(오렌지보드로 작품 만들기) → Ⅲ(코랩으로 데이터 분석) → Ⅳ(시뮬레이션) → Ⅴ(소프트웨어 스타트업) 순서로 배워요. 학번으로 들어오면 푼 문제가 선생님께 가고, 차시 끝 <b>더 해 보기</b>에서 기본 다지기와 심화 도전을 골라요. 쓴 메모는 그 PC에만 남으니 끝날 때 PDF로 저장해 클래스룸에 올려요.',
    q: '이 과목은 한 학기에 모두 몇 차시인가요? 수로 적어요.', answer: '48|48차시',
    explain: '한 주에 3차시씩 16주, 모두 48차시예요.',
  },
  'c-sw-def': {
    kind: '개념', title: '하드웨어와 소프트웨어',
    body: '<b>하드웨어</b>는 손으로 만질 수 있는 기계 부분(화면, 키보드, 칩)이고, <b>소프트웨어</b>는 하드웨어에게 무엇을 할지 알려 주는 명령의 묶음과 그 실행에 필요한 데이터·설명서예요. 같은 스마트폰도 어떤 앱을 설치하느냐에 따라 사진기도, 지도도 돼요.',
    q: '프로그램을 실행하는 데 필요한 데이터와 설명서도 소프트웨어에 들어갈까요? (예/아니요)', answer: '예|네|들어간다|o|O',
    explain: '소프트웨어는 프로그램만이 아니라 실행에 필요한 데이터와 설명서까지 모두 가리켜요.',
  },
  'c-sw-kind': {
    kind: '개념', title: '소프트웨어의 종류',
    body: '하드웨어를 관리하고 다른 프로그램의 바탕이 되는 <b>시스템 소프트웨어</b>(운영 체제), 사람의 특정한 일을 돕는 <b>응용 소프트웨어</b>(메신저, 지도), 소프트웨어를 만드는 <b>개발 도구</b>(Arduino IDE, 코랩), 기기를 지키는 <b>보안 소프트웨어</b>, 특정 기계 안에서 그 기계만 제어하는 <b>임베디드 소프트웨어</b>(세탁기 속 프로그램)가 있어요.',
    q: '세탁기나 신호등 안에 들어가 그 기계만 제어하는 소프트웨어는? (○○○ 소프트웨어)', answer: '임베디드|임베디드 소프트웨어',
    explain: 'Ⅱ단원에서 오렌지보드에 올릴 프로그램도 임베디드 소프트웨어예요.',
  },
  'c-sw-feature': {
    kind: '개념', title: '자동화·연결화·지능화',
    body: '규칙대로 스스로 처리하면 <b>자동화</b>(정해진 시간에 켜지는 보일러), 사람과 사물을 네트워크로 이어 정보를 주고받으면 <b>연결화</b>(밖에서 끄는 집 안 조명), 데이터를 학습해 판단·예측·추천하면 <b>지능화</b>(영상 추천)예요. 실제 서비스에는 여러 특징이 함께 들어 있어요.',
    q: '사진을 찍으면 무슨 꽃인지 알려 주는 앱에서 가장 두드러진 특징은?', answer: '지능화',
    explain: '많은 꽃 사진을 학습해 새 사진을 판단하므로 지능화예요.',
  },
  'c-sw-impact': {
    kind: '개념', title: '영향은 두 쪽을 함께 봐요',
    body: '소프트웨어는 일을 빠르고 편리하게 했지만 <b>개인 정보 유출</b>, 보고 싶은 것만 보게 되는 <b>필터 버블</b>, 기기를 쓰기 어려운 사람이 소외되는 <b>디지털 격차</b> 같은 문제도 가져왔어요. 영향을 분석할 때는 누가 편해졌는지와 함께 누가 불편해졌는지, 그 불편을 줄일 방법까지 생각해요.',
    q: '추천 소프트웨어 때문에 비슷한 의견과 정보에만 둘러싸이는 현상을 무엇이라고 하나요?', answer: '필터 버블|필터버블',
    explain: '가끔은 일부러 다른 관점의 글과 영상을 찾아보는 습관이 필요해요.',
  },
  'c-sw-view': {
    kind: '개념', title: '소프트웨어 관점으로 문제 보기',
    body: '문제를 분석할 때 "어떤 <b>데이터</b>를 모을 수 있을까?", "어떤 <b>소프트웨어 도구와 기술</b>을 쓸까?", "어떤 <b>순서</b>로 처리하게 만들까?"를 함께 생각하는 눈이에요. 순서는 ① 문제를 정확히 적기 → ② 모을 데이터 찾기 → ③ 도구와 기술 고르기 → ④ 도입 전과 후 견주기예요.',
    q: '소프트웨어 관점 분석에서 가장 먼저 할 일은? (문제 적기 / 도구 고르기)', answer: '문제 적기|문제|문제를 적기',
    explain: '문제를 정확히 알아야 알맞은 데이터와 도구를 고를 수 있어요.',
  },
  'c-sw-merit': {
    kind: '개념', title: '정확성·효율성·유연성·확장성',
    body: '소프트웨어로 문제를 풀면 늘 같은 규칙으로 처리해 실수를 줄이는 <b>정확성</b>, 반복 작업을 빠르게 대신하는 <b>효율성</b>, 쉽게 고쳐 상황에 맞추는 <b>유연성</b>, 이용자와 데이터가 크게 늘어도 감당하는 <b>확장성</b>을 얻을 수 있어요. 다만 누구의 어떤 정보를 쓰는지도 꼭 따져요.',
    q: '이용자가 100명에서 100만 명으로 늘어도 같은 서비스를 할 수 있는 장점은?', answer: '확장성',
    explain: '규모가 커져도 버티는 성질이 확장성이에요.',
  },
  'c-aicbm': {
    kind: '개념', title: '핵심 기술 AICBM',
    body: '<b>A</b>(인공지능, 학습해 판단·예측), <b>I</b>(사물 인터넷, 센서로 데이터 수집), <b>C</b>(클라우드, 인터넷 너머의 저장·계산), <b>B</b>(빅데이터, 아주 많은 여러 형태의 데이터), <b>M</b>(모바일, 언제 어디서나 쓰는 기기)이에요. 한 서비스 안에서 IoT가 모으고 → Cloud에 저장되고 → Big Data로 쌓이고 → AI가 학습하고 → Mobile로 받아 봐요.',
    q: 'AICBM에서 C는 무엇인가요?', answer: '클라우드|cloud|Cloud',
    explain: '인터넷 너머의 컴퓨터에 데이터를 저장하고 계산하는 기술이에요.',
  },
  'c-hyper': {
    kind: '개념', title: '초지능·초연결·초융합',
    body: '기계가 스스로 배우고 판단하는 <b>초지능</b>, 사람·사물·공간이 모두 네트워크로 이어지는 <b>초연결</b>, 이를 바탕으로 산업의 경계와 가상·현실의 경계가 흐려지며 새 가치가 생기는 <b>초융합</b> 사회로 바뀌고 있어요. 금융과 기술이 합쳐진 <b>핀테크</b>는 초융합의 대표 예예요.',
    q: '금융(Finance)과 기술(Technology)을 합친 말은?', answer: '핀테크|FinTech|fintech',
    explain: '은행에 가지 않고 앱으로 송금·투자·저축 추천까지 받는 서비스예요.',
  },
  'c-fusion': {
    kind: '개념', title: '소프트웨어 융합',
    body: '소프트웨어 기술을 다른 분야의 지식·기술과 합쳐, 한 분야만으로는 어려운 문제를 풀거나 <b>새로운 가치</b>를 만드는 것이에요. 예: 바다 쓰레기를 드론이 찍고(촬영) → 영상 분석으로 분포를 지도로 만들고 → 로봇이 모으고 → 인공지능이 재활용품을 골라요. 네트워크에 연결된 <b>커넥티드 카</b>도 자동차와 소프트웨어의 융합이에요.',
    q: '농부의 재배 경험에 센서와 자동 제어를 합친 농장을 무엇이라고 하나요? (스마트 ○○)', answer: '팜|스마트팜|스마트 팜|농장|스마트 농장',
    explain: '스마트 팜(스마트 농장)은 농업과 소프트웨어 융합의 대표 예예요.',
  },
  'c-fusion-field': {
    kind: '개념', title: '학문 분야의 소프트웨어 융합',
    body: '<b>인문</b>: 많은 문헌을 소프트웨어로 분석하는 디지털 인문학, 문화유산 3D 복원 / <b>사회</b>: 게시글·검색어·이동 데이터로 사회 현상 분석 / <b>과학</b>: 시뮬레이션으로 미리 실험하는 계산 과학 / <b>예술</b>: 관객에 반응하는 미디어 아트. 같은 기술도 어느 분야의 질문에 쓰이느냐에 따라 새 연구 방법이 돼요.',
    q: '많은 고전 문헌을 소프트웨어로 분석하는 연구 분야는? (디지털 ○○○)', answer: '인문학|디지털 인문학|디지털인문학',
    explain: '사람이 평생 읽어도 다 못 읽을 양의 문헌을 한꺼번에 살필 수 있어요.',
  },
  "c-data-value": {
    "kind": "개념",
    "title": "데이터의 가치와 수집",
    "body": "데이터는 많이 모아 분석할 때 <b>판단과 예측의 근거</b>가 돼요(예: 통화·택시 데이터로 정한 심야 버스 노선). 양과 질이 모두 좋아야 믿을 만한 결과가 나와요. 데이터는 설문·관측·실험으로 <b>직접 모으거나</b>, 이미 공개된 <b>공공 데이터</b>(공공데이터포털, 서울 열린데이터광장, 국가통계포털)와 <b>민간 데이터</b>(캐글, 데이콘)를 가져다 써요.",
    "q": "정부나 공공 기관이 만들어 공개한 데이터를 무엇이라고 하나요?",
    "answer": "공공 데이터|공공데이터",
    "explain": "쓸 때는 공공누리 같은 이용 조건을 확인하고 출처를 밝혀요."
  },
  "c-analysis-steps": {
    "kind": "개념",
    "title": "데이터 분석의 네 단계",
    "body": "<b>① 문제 이해</b>(무엇을 왜 알고 싶은지) → <b>② 데이터 준비</b>(수집과 전처리) → <b>③ 시각화 및 해석</b>(그래프로 흐름·관계를 찾고 뜻을 읽기) → <b>④ 활용 방안 탐색</b>(결과를 누가 어디에 쓸지). 시간에 따른 변화는 선, 항목 비교는 막대, 비율은 원, 두 값의 관계는 산점도로 그려요.",
    "q": "수집한 데이터를 분석할 수 있게 다듬는 일을 무엇이라고 하나요?",
    "answer": "전처리|데이터 전처리",
    "explain": "② 데이터 준비 단계에서 해요. 실제 분석에서 가장 많은 시간이 드는 일이에요."
  },
  "c-preprocess": {
    "kind": "개념",
    "title": "결측치 · 중복치 · 이상치",
    "body": "<b>결측치</b>는 비어 있는 값, <b>중복치</b>는 같은 대상이 두 번 이상 적힌 행, <b>이상치</b>는 다른 값과 동떨어진 값이에요. 지우거나 고치기 전에 <b>까닭을 확인</b>해요. 겉보기에 같아도 다른 날의 측정이면 중복이 아니고, 동떨어져도 진짜 값이면 이상치를 그대로 둬요.",
    "q": "하루 걸음 수 7,200 / 8,100 / 81,000 가운데 이상치로 의심되는 값은?",
    "answer": "81000|81,000",
    "explain": "8,100을 잘못 적었을 수 있어요. 확인한 뒤 처리해요."
  },
  "s-pandas-read": {
    "title": "read_csv · info · describe",
    "body": "<code>pd.read_csv(주소 또는 파일)</code>로 CSV를 데이터 프레임으로 불러와요. <code>df.info()</code>는 행 수·열 이름·결측치가 아닌 값의 수·자료형을, <code>df.describe()</code>는 숫자 열의 개수·평균·표준 편차·최솟값·사분위수·최댓값을 보여 줘요. 코랩 셀은 <b>마지막 줄의 결과</b>만 표로 보여요.",
    "code": "import pandas as pd\ndf = pd.read_csv('seaice.csv')\ndf.info()\ndf.describe()",
    "q": "열 이름만 모아 보려면 df.○○○○○○○ 를 쓰나요?",
    "answer": "columns",
    "explain": "df.columns 예요. 열 이름 앞뒤의 빈칸 같은 함정을 찾을 때 써요."
  },
  "s-select": {
    "title": "열 고르기 · 조건으로 행 고르기",
    "body": "<code>df['열']</code>은 한 열, <code>df[['열1', '열2']]</code>는 여러 열이에요. <code>df[df['열'] == 값]</code>처럼 조건을 넣으면 맞는 행만 남아요. 조건 두 개는 \"그리고\" <code>&amp;</code>, \"또는\" <code>|</code>로 잇고 조건마다 괄호로 감싸요. 같은지 견줄 때는 <code>==</code>를 써요.",
    "code": "df = df[(df['hemisphere'] == 'north') & (df['Month'] == 9)]",
    "q": "\"북반구 또는 9월\"처럼 \"또는\"으로 이을 때 쓰는 기호는?",
    "answer": "|",
    "explain": "세로 막대(|)예요. \"그리고\"는 &예요."
  },
  "s-strip-drop": {
    "title": "str.strip · isnull · duplicated · drop",
    "body": "<code>df.columns.str.strip()</code>은 열 이름 앞뒤의 빈칸을 잘라요. <code>df.isnull().sum()</code>은 열마다 결측치 수, <code>df.duplicated().sum()</code>은 똑같은 행 수를 세요. <code>df.drop(columns=[…])</code>는 열을 지워요. 바꾼 결과는 <code>df = …</code>로 다시 담아야 남아요.",
    "code": "df.columns = df.columns.str.strip()\nprint(df.isnull().sum())\ndf = df.drop(columns=['Day', 'Missing', 'Source Data'])",
    "q": "'  Month'.strip() 의 결과는?",
    "answer": "Month",
    "explain": "앞뒤 빈칸만 사라져요."
  },
  "s-lineplot": {
    "title": "seaborn lineplot · groupby",
    "body": "<code>sns.lineplot(x='열', y='열', data=df)</code>는 선 그래프를 그려요. 같은 x에 값이 여러 개면 평균을 잇고 흩어진 정도를 옅은 띠로 그려요. <code>df.groupby('Year')['Extent'].mean()</code>은 연도별로 묶어 평균을 구해요. 눈금 간격은 <code>ticker.MultipleLocator(n)</code>으로 정해요.",
    "code": "ax = sns.lineplot(x='Year', y='Extent', data=df)\nsep = df.groupby('Year')['Extent'].mean()",
    "q": "같은 값끼리 묶어 평균·합계를 낼 때 쓰는 판다스 함수는?",
    "answer": "groupby|groupby()",
    "explain": "groupby('묶을 열')[계산할 열].mean() 꼴로 써요."
  },
  "s-encoding": {
    "title": "encoding='CP949'",
    "body": "글자를 숫자로 저장하는 규칙을 <b>인코딩</b>이라고 해요. 우리나라 공공 데이터 CSV는 'CP949'(확장 완성형)인 경우가 많아, <code>pd.read_csv(파일, encoding='CP949')</code>로 알려 줘야 한글이 깨지지 않아요. 알려 주지 않으면 UnicodeDecodeError 가 나기도 해요.",
    "code": "df = pd.read_csv('seoul_mosquito.csv', encoding='CP949')",
    "q": "판다스가 기본으로 쓰는 인코딩은? (U○○-8)",
    "answer": "UTF-8|utf-8|UTF8|utf8",
    "explain": "기본은 UTF-8이에요. 파일이 CP949면 꼭 알려 줘요."
  },
  "s-datetime": {
    "title": "to_datetime · drop_duplicates",
    "body": "<code>pd.to_datetime(열, format='%Y-%m-%d')</code>로 날짜 글자를 날짜 자료형으로 바꾸면 <code>.dt.year</code>로 연도를 꺼내고 <code>&lt; '2020-04-01'</code>처럼 날짜를 견줄 수 있어요. <code>df.drop_duplicates()</code>는 똑같은 행을 하나만 남겨요. 기준이 바뀐 값은 <code>df.loc[조건, 열] = …</code>로 고쳐요.",
    "code": "df['날짜'] = pd.to_datetime(df['날짜'], format='%Y-%m-%d')\nearly = df['날짜'] < '2020-04-01'\ndf.loc[early, '값'] = df.loc[early, '값'] / 10",
    "q": "날짜 자료형의 열에서 연도만 꺼낼 때 쓰는 것은? df['날짜'].dt.○○○○",
    "answer": "year",
    "explain": ".dt.month 는 월, .dt.day 는 일이에요."
  },
  "s-pivot": {
    "title": "strftime · pivot_table",
    "body": "<code>dt.strftime('%m-%d')</code>는 날짜를 '08-15' 같은 글자로 바꿔요. <code>df.pivot_table(index='월-일', values='값', aggfunc='mean')</code>은 같은 월-일끼리 묶어 여러 해의 평균을 낸 요약 표(피벗 테이블)를 만들어요. 해마다 되풀이되는 모양을 볼 때 좋아요.",
    "code": "df['월-일'] = df['날짜'].dt.strftime('%m-%d')\ndf1 = df.pivot_table(index='월-일', values='값', aggfunc='mean').reset_index()",
    "q": "pivot_table 에서 합계를 내려면 aggfunc 에 무엇을 쓰나요?",
    "answer": "sum|'sum'",
    "explain": "aggfunc='sum' 이에요. 평균은 'mean', 개수는 'count'예요."
  },
  "s-transpose": {
    "title": "transpose · reset_index · to_numeric",
    "body": "<code>df.transpose()</code>는 행과 열을 바꿔요. <code>df.reset_index()</code>는 행 이름을 열로 꺼내고 번호를 0부터 다시 매겨요. 글자(object)로 읽힌 숫자는 <code>pd.to_numeric(열, errors='coerce')</code>로 바꾸고, 바꿀 수 없는 '-' 같은 값은 빈 값(NaN)이 돼요.",
    "code": "df = df.transpose()\ndf = df.reset_index().rename(columns={'index': '시기'})\ndf['쌀'] = pd.to_numeric(df['쌀'], errors='coerce')",
    "q": "errors='coerce' 로 바꿀 때 '-' 는 무엇이 되나요?",
    "answer": "NaN|nan|결측치|빈 값|빈값",
    "explain": "빈 값(NaN)이 되어 계산과 그래프에서 빠져요. 0으로 두면 값이 떨어진 것처럼 보여요."
  },
  "s-plotly": {
    "title": "plotly express · graph_objects",
    "body": "<b>plotly</b> 그래프는 마우스를 올리면 값이 보이고, 범례로 선을 끄고 켜며, 드래그로 확대할 수 있어요. <code>px.line(df, x='시기', y='총지수')</code>는 한 줄로, <code>go.Figure()</code>와 <code>add_trace(go.Scatter(…))</code>는 선을 하나씩 더하며 그려요. 막대는 <code>px.bar</code>예요.",
    "code": "import plotly.express as px\nfig = px.line(df, x='시기', y=['쌀', '달걀'])\nfig.show()",
    "q": "plotly express 로 막대그래프를 그리는 함수는? px.○○○",
    "answer": "bar|bar()",
    "explain": "px.bar(x=…, y=…) 예요."
  },
  "c-data-ethics": {
    "kind": "개념",
    "title": "데이터를 정직하게 보여 주기",
    "body": "같은 데이터도 세로축을 0이 아닌 값에서 시작하거나, 유리한 기간만 고르면 차이가 부풀려 보여요. 분석 결과를 알릴 때는 <b>출처와 기간</b>을 밝히고, 축을 정직하게 그리고, 연습용·가상 데이터를 실제처럼 말하지 않고, 개인을 알아볼 수 있는 정보를 지켜요.",
    "q": "100.0과 100.5를 막대로 그릴 때 차이가 가장 커 보이는 세로축 시작값은? (0 또는 99.8)",
    "answer": "99.8",
    "explain": "축을 잘라 작은 차이를 몇 배로 보이게 하는 것은 보는 사람을 잘못 이끌 수 있어요."
  },
  "c-simulation": {
    "kind": "개념",
    "title": "시뮬레이션과 시뮬레이션 모델",
    "body": "<b>시뮬레이션</b>은 현실의 일이나 시스템을 모의로 실행해 보는 것, <b>시뮬레이션 프로그램</b>은 이를 컴퓨터에서 하게 만든 것이에요. <b>모델</b>은 현실을 목적에 맞게 단순화한 것으로 <b>객체</b>와 <b>규칙</b>을 정해요(추상화·계산 가능성·가변성). 프로그램은 모델, <b>화면 구성</b>, <b>구현 기능</b>으로 이루어져요.",
    "q": "시뮬레이션 프로그램의 구성 요소 가운데, 규칙을 실행하는 알고리즘과 코드를 무엇이라고 하나요?",
    "answer": "구현 기능",
    "explain": "모델을 눈으로 보여 주는 것은 화면 구성이에요."
  },
  "c-sim-steps": {
    "kind": "개념",
    "title": "시뮬레이션 프로그램 제작 네 단계",
    "body": "<b>① 문제 정의</b>(목표 정하기) → <b>② 모델 설계</b>(자료 수집, 객체·규칙·가정) → <b>③ 모델 구현</b>(소프트웨어로 실행 가능하게) → <b>④ 모델 평가</b>(현실을 잘 반영하는지 확인하고 고치기). 평가에서 다른 점을 찾으면 설계로 돌아가 되풀이해요.",
    "q": "구현한 프로그램이 현실을 알맞게 반영하는지 확인하는 단계는?",
    "answer": "모델 평가|평가",
    "explain": "시뮬레이션은 단순화한 모델이라 평가가 꼭 필요해요."
  },
  "c-sim-use": {
    "kind": "개념",
    "title": "예측 · 실험 · 게임",
    "body": "시뮬레이션은 <b>예측</b>(천체 위치, 감염병 확산, 물류, 초단기 강수), <b>실험</b>(신약, 자동차 충돌, 피난 경로, 가상 세포), <b>게임</b>(스포츠·비행·메타버스, 테스트와 <b>최적화</b>)에 쓰여요. 결과를 쓸 때는 모델의 가정을 함께 밝혀요.",
    "q": "새 약의 후보 물질을 가상 세포에 적용해 보는 것은 예측·실험·게임 가운데 무엇인가요?",
    "answer": "실험",
    "explain": "가설을 세우고 변수를 바꿔 검증하는 실험 시뮬레이션이에요."
  },
  "c-fractal": {
    "kind": "개념",
    "title": "프랙탈 · 자기 닮음 · 재귀",
    "body": "부분을 확대하면 전체와 비슷한 모양이 되풀이되는 구조가 <b>프랙탈</b>, 그 성질이 <b>자기 닮음</b>이에요. 코흐의 눈송이는 선분을 삼등분해 가운데에 정삼각형을 세우는 규칙을 되풀이해, 한 단계마다 선분은 4배, 둘레는 4/3배가 돼요. 같은 일을 되풀이하는 함수는 자기 자신을 부르는 <b>재귀</b>로 짧게 만들고, 멈추는 조건을 꼭 둬요.",
    "q": "코흐 눈송이 2단계의 선분 수는? (0단계 정삼각형 = 3개)",
    "answer": "48",
    "explain": "3 × 4 × 4 = 48개예요."
  },
  "s-montecarlo": {
    "title": "몬테카를로 방법(random)",
    "body": "무작위 수를 아주 많이 넣어 결과를 확률로 어림해요. 한 변이 1인 정사각형에 점을 찍어 <code>x*x + y*y &lt;= 1</code>인 비율에 4를 곱하면 원주율에 가까워져요. 파이썬은 <code>random.random()</code>(0 이상 1 미만), <code>random.randint(1, 3)</code>, <code>random.choice(목록)</code>을 써요. 시행이 많을수록 흔들림이 줄어요.",
    "code": "import random\ninside = 0\nfor i in range(10000):\n    x, y = random.random(), random.random()\n    if x*x + y*y <= 1:\n        inside += 1\nprint(4 * inside / 10000)",
    "q": "점 1,000개 가운데 790개가 원 안이면 어림한 원주율은?",
    "answer": "3.16",
    "explain": "4 × 790 ÷ 1000 = 3.16이에요."
  },
  "s-vpython": {
    "title": "V파이썬: 물체 · rate · dt",
    "body": "<code>sphere(pos=vector(x, y, z), radius=…, color=…)</code>, <code>box(pos=…, size=vector(가로, 높이, 세로))</code>로 물체를 만들어요(y가 위쪽, pos는 가운데). 반복문에서 <code>rate(100)</code>으로 1초에 반복할 횟수를 정하고, <code>dt</code>마다 <code>속도 += 가속도 * dt</code>, <code>위치 += 속도 * dt</code>로 바꿔요. rate × dt = 1이면 실제 시간과 비슷해요.",
    "code": "ball.velocity.y = ball.velocity.y + g * dt\nball.pos = ball.pos + ball.velocity * dt",
    "q": "rate(50)일 때 실제 시간과 맞추려면 dt를 얼마로 하나요?",
    "answer": "0.02",
    "explain": "50 × 0.02 = 1이에요."
  },
  "s-randomwalk": {
    "title": "랜덤 워크(브라운 운동)",
    "body": "매번 이전과 상관없이 무작위 방향으로 움직이는 것을 <b>랜덤 워크</b>라고 해요. V파이썬에서 <code>(random() - 0.5) * 40</code>은 −20~20 사이의 무작위 이동이에요. 벽 밖으로 나가면 위치를 벽에 붙여요. 한 걸음은 아무렇게나지만 모이면 퍼져 나가는 <b>확산</b>이 보여요.",
    "code": "particle.pos.x += (random() - 0.5) * 40\nif particle.pos.x < 0:\n    particle.pos.x = 0",
    "q": "random()이 0.9를 돌려주면 (random() - 0.5) * 40 은 얼마인가요?",
    "answer": "16",
    "explain": "(0.9 − 0.5) × 40 = 16이에요. 0.1이면 −16으로 반대쪽이에요."
  },
};
export const PAGE_SYNTAX = {
  d01p1: ['c-orient'],
  d02p1: ['c-sw-def', 'c-sw-kind'],
  d03p1: ['c-sw-feature', 'c-sw-impact'],
  d04p1: ['c-sw-view', 'c-sw-merit'],
  d05p1: ['c-aicbm', 'c-hyper'],
  d06p1: ['c-fusion'],
  d07p1: ['c-fusion-field'],
  d08p1: ['c-pc-system'],
  d09p1: ['s-setup-loop', 's-digital-out'],
  d09p2: ['c-breadboard', 's-digital-out'],
  d10p1: ['s-for', 's-serial'],
  d11p1: ['s-analog-in', 's-map'],
  d12p1: ['s-servo', 's-button'],
  d13p1: ['c-media-art', 's-function'],
  d14p1: ['s-tone'],
  d14p2: ['s-constrain', 's-map'],
  d15p1: ['c-wearable', 's-neopixel'],
  d16p1: ['s-neopixel'],
  d16p2: ['s-edge'],
  d16p3: ['c-open-source'],
  "d17p1": [
    "c-data-value"
  ],
  "d18p1": [
    "c-analysis-steps",
    "c-preprocess"
  ],
  "d18p2": [
    "s-pandas-read",
    "s-select"
  ],
  "d19p1": [
    "s-pandas-read"
  ],
  "d19p2": [
    "s-strip-drop",
    "s-select"
  ],
  "d19p3": [
    "s-lineplot"
  ],
  "d20p1": [
    "s-encoding"
  ],
  "d20p2": [
    "s-datetime"
  ],
  "d20p3": [
    "s-pivot"
  ],
  "d21p1": [
    "s-transpose"
  ],
  "d21p2": [
    "s-transpose",
    "s-plotly"
  ],
  "d21p3": [
    "s-plotly",
    "c-data-ethics"
  ],
  "d22p1": [
    "c-simulation",
    "c-sim-steps"
  ],
  "d23p1": [
    "c-sim-use"
  ],
  "d24p1": [
    "c-fractal"
  ],
  "d25p1": [
    "s-montecarlo"
  ],
  "d25p2": [
    "s-montecarlo"
  ],
  "d26p1": [
    "s-vpython"
  ],
  "d26p2": [
    "s-vpython"
  ],
  "d27p1": [
    "s-randomwalk"
  ],
  "d28p1": [
    "c-sim-steps"
  ],
  "d28p2": [
    "c-sim-steps",
    "c-sim-use"
  ],
};
export const CHALLENGE = {
  d08p1: {
    title: '피지컬 컴퓨팅 작품 재설계',
    task: '오늘 분석한 시스템(또는 자동 쓰레기통)에 <b>센서를 하나 바꾸거나 더해</b> 더 편리하게 만드는 아이디어를 내요. 바뀐 입력·처리·출력을 적고, 프로그램이 어떤 규칙으로 판단해야 하는지 "만약 ○○이면 ○○한다" 꼴로 두 줄 이상 적어요.',
    check: '입력·처리·출력이 이어지는가, 판단 규칙이 구체적인가',
  },
  d09p1: {
    title: '심장 박동처럼 깜박이기',
    task: 'L 불빛(13번)이 사람 심장처럼 <b>"두근-두근 ... 쉬고"</b>(짧게 두 번 켜지고 길게 쉬기)로 깜박이게 스케치를 고쳐요. 고친 loop() 전체와 각 delay 값을 그렇게 정한 까닭을 적어요.',
    starter: 'void setup() {\n  pinMode(13, OUTPUT);\n}\n\nvoid loop() {\n  // 여기를 고쳐요\n}',
    check: 'HIGH/LOW와 delay 의 짝, 두 번 깜박인 뒤 긴 쉼, 값의 근거',
  },
  d09p2: {
    title: '내 이름 첫 글자를 모스 부호로',
    task: '내 이름 영문 첫 글자를 모스 부호로 찾아(예: K = −·−), 9번 핀 LED로 보내는 스케치를 만들어요. 점은 0.2초, 선은 0.6초 켜고, 신호 사이 0.2초, 한 글자를 다 보내면 2초 쉬어요.',
    starter: 'const int LED = 9;\n\nvoid setup() {\n  pinMode(LED, OUTPUT);\n}\n\nvoid loop() {\n  // 점과 선을 차례로\n}',
    check: '점·선·쉼의 길이 비율, 글자 끝의 긴 쉼, 모스 부호가 맞는가',
  },
  d10p1: {
    title: '보행자 버튼 신호등',
    task: '평소에는 자동차 신호(초록)만 켜져 있다가, 시리얼 모니터에 <b>p</b>를 보내면(보행자가 버튼을 누른 것) 초록 → 노랑(2초) → 빨강(5초, 보행자가 건너는 시간) → 다시 초록이 되는 신호등을 만들어요.',
    starter: 'const int RED = 9;\nconst int GREEN = 10;\nconst int YELLOW = 11;\n\nvoid setup() {\n  Serial.begin(9600);\n  // 핀 정하기, 처음에는 초록\n}\n\nvoid loop() {\n  // p 를 받으면 차례대로\n}',
    check: 'Serial.available/read, p 일 때만 순서 실행, 끝나면 초록으로 돌아오는가',
  },
  d11p1: {
    title: '3단계 가로등',
    task: '조도 센서 값을 <b>밝음 / 어스름 / 어둠</b> 세 구간으로 나눠, LED를 꺼짐 / 약하게(analogWrite 60) / 밝게(255)로 켜는 가로등을 만들어요. 구간을 나눈 두 값과 그렇게 정한 근거(잰 값)를 적어요.',
    check: 'if / else if / else 순서, 큰 값(어두움)부터 견주는가, 근거가 된 측정값',
  },
  d12p1: {
    title: '차단기가 천천히 움직이게',
    task: '막대가 0도에서 90도로 한 번에 휙 올라가지 않고, <b>1도씩 천천히</b> 올라가고 내려오게 주차 차단기 스케치를 고쳐요. 한 번 올라가는 데 걸리는 시간을 계산해 적어요.',
    check: 'for 로 각도를 1씩 바꾸기, 한 칸마다 짧은 delay, 걸리는 시간 계산(90 × delay)',
  },
  d13p1: {
    title: '무지개 조명',
    task: '3색 LED로 <b>빨강 → 주황 → 노랑 → 초록 → 파랑 → 남색 → 보라</b> 일곱 색이 1초씩 바뀌는 무지개 조명을 만들어요. 색마다 정한 (R, G, B) 값을 표로 적어요.',
    check: 'setColor 함수 재사용, 일곱 색의 값, 비슷한 색을 구별되게 정했는가',
  },
  d14p1: {
    title: '곡 하나를 배열로 연주하기',
    task: '짧은 곡(학교종, 생일 축하 노래 앞부분 등)을 <b>음 배열</b>과 <b>길이 배열</b> 두 개로 적어, for 문으로 연주하는 스케치를 만들어요. 길이 배열에는 음마다 몇 밀리초 낼지 적어요.',
    starter: 'const int BUZ = 13;\nint melody[] = {392, 392, 440, 440, 392, 392, 330};\nint beats[]  = {300, 300, 300, 300, 300, 300, 600};\n\nvoid setup() {\n  pinMode(BUZ, OUTPUT);\n}\n\nvoid loop() {\n  // for 로 melody[i] 를 beats[i] 동안\n}',
    check: '두 배열을 같은 번호로 함께 쓰기, 음 사이의 짧은 쉼, 곡이 알아볼 수 있는가',
  },
  d14p2: {
    title: '음계에 딱 맞는 테레민',
    task: '빛 테레민이 아무 높이나 내지 않고, <b>도레미파솔라시도 여덟 음 가운데 하나만</b> 내도록 고쳐요. 센서 값을 여덟 칸으로 나누는 방법과 고친 부분을 적어요.',
    check: 'constrain 뒤 map 으로 0~7 칸 나누기, notes[n] 사용, 경계에서 음이 바뀌는가',
  },
  d15p1: {
    title: '돌아가는 빛',
    task: '네오픽셀 링에서 <b>불빛 하나가 원을 따라 계속 돌아가게</b> 만들어요(한 번에 하나만 켜짐). 그다음 꼬리처럼 뒤따르는 불빛을 하나 더 어둡게 붙여 봐요.',
    check: 'clear → 한 칸 켜기 → show → 다음 칸, 번호가 11 다음 0으로 돌아오는가(%)',
  },
  d16p1: {
    title: '센서 값에 따라 색도 바뀌게',
    task: '"어두울수록 많이 켜지는 링"을 고쳐, 켜지는 <b>개수</b>뿐 아니라 <b>색</b>도 바뀌게 만들어요(예: 적게 켜질 때 초록 → 많이 켜질 때 빨강). 색을 바꾼 규칙을 적어요.',
    check: 'map 을 두 번(개수, 색) 쓰기, 색 규칙이 사용자에게 의미 있는가',
  },
  d16p2: {
    title: '넘어짐·흔들림 알림 아이디어',
    task: '우리 작품에 "사용자가 위험할 때"를 알려 주는 모드를 하나 설계해요. 어떤 입력으로 위험을 알아챌지, 어떤 빛·소리로 누구에게 알릴지 정하고, 그 모드의 loop() 부분을 의사 코드(우리말 순서)나 실제 코드로 적어요.',
    check: '위험 상황과 입력의 연결, 알림 방법이 사용자에게 알맞은가, 코드나 순서의 흐름',
  },
  d16p3: {
    title: '오픈 소스 라이브러리 조사',
    task: 'Ⅱ단원에서 쓴 라이브러리(Servo, Adafruit NeoPixel) 가운데 하나를 골라, <b>누가 만들었고, 어디에 공개되어 있고, 어떤 라이선스인지</b> 찾아 적어요. 우리 작품의 코드를 공개한다면 어떤 조건을 붙이고 싶은지도 적어요.',
    check: '출처와 라이선스를 실제로 찾았는가, 공유 조건에 대한 자기 생각',
  },
  d02p1: {
    title: '우리 집 소프트웨어 지도',
    task: '우리 집(또는 교실)에서 소프트웨어가 들어 있는 기기를 <b>여덟 가지 이상</b> 찾아, 기기마다 들어 있는 소프트웨어의 종류(시스템·응용·개발 도구·보안·임베디드)를 적어요. 그 가운데 하나는 소프트웨어가 없다면 어떻게 동작할지(또는 못 할지) 한두 문장으로 적어요.',
    check: '기기 여덟 가지, 종류 구분의 근거, 소프트웨어가 없을 때를 구체적으로 상상했는가',
  },
  d03p1: {
    title: '세 특징이 모두 든 서비스 찾기',
    task: '자동화·연결화·지능화가 <b>모두</b> 들어 있는 서비스 하나를 찾아, 각 특징이 서비스의 어느 부분에 들어 있는지 한 줄씩 적어요. 그리고 그 서비스가 만들 수 있는 문제(개인 정보, 필터 버블, 디지털 격차 등) 하나와 줄이는 방법을 제안해요.',
    check: '세 특징을 서비스의 구체적인 부분과 짝지었는가, 문제와 해결 방법이 서로 이어지는가',
  },
  d04p1: {
    title: '소프트웨어 관점 해결책 두 가지 견주기',
    task: '내가 고른 학교 문제를 푸는 소프트웨어 해결책을 <b>서로 다른 두 가지</b>로 만들어, 모을 데이터·쓸 도구·장점(정확성/효율성/유연성/확장성)·걱정되는 점을 표로 견주고, 하나를 골라 까닭을 적어요.',
    check: '두 해결책이 실제로 다른 방식인가, 장점 용어를 바르게 썼는가, 개인 정보 같은 걱정을 따졌는가',
  },
  d05p1: {
    title: '사라질 직업, 생길 직업',
    task: '초지능·초연결·초융합 사회에서 <b>줄어들 것 같은 일</b> 하나와 <b>새로 생길 것 같은 일</b> 하나를 골라, 그렇게 예측한 근거(지금 이미 나타난 기술이나 변화)를 적어요. 내 진로와 이어지는 점이 있다면 함께 적어요.',
    check: '예측마다 지금의 근거가 있는가, 사회 변화 용어와 이어지는가',
  },
  d06p1: {
    title: '융합 아이디어 설계',
    task: '우리 지역이나 학교의 문제 하나를 골라, 소프트웨어와 <b>다른 분야 하나</b>(농업, 의료, 예술, 체육, 환경 등)를 합친 해결 아이디어를 설계해요. 바다 쓰레기 사례처럼 <b>단계</b>(데이터 모으기 → 분석 → 행동)로 적고, 어떤 새 가치가 생기는지 적어요.',
    check: '두 분야가 실제로 합쳐졌는가, 단계가 이어지는가, 새 가치가 분명한가',
  },
  d07p1: {
    title: '연구 방법이 바뀐 학문 하나 깊이 보기',
    task: '인문·사회·과학·예술 가운데 한 분야를 골라, 소프트웨어 융합으로 연구(작업) 방법이 바뀐 실제 사례 하나를 조사해요. <b>융합 전 방법 → 융합 뒤 방법 → 좋아진 점 → 남은 한계</b> 순서로 정리하고 출처를 적어요.',
    check: '실제 사례와 출처, 전과 후의 방법이 구체적인가, 한계까지 비판적으로 보았는가',
  },
  "d17p1": {
    "title": "데이터 하나로 세 가지 문제 풀기",
    "task": "공공 데이터 하나를 골라(제공 기관, 주소), 서로 다른 세 사람(예: 학생, 가게 주인, 시청 공무원)이 이 데이터로 풀 수 있는 문제를 하나씩 적어요. 각 문제에 <b>어떤 속성</b>을 쓸지도 적어요.",
    "check": "실제 데이터와 출처, 세 문제가 서로 다른 목적인가, 쓸 속성이 구체적인가"
  },
  "d18p1": {
    "title": "잘못된 분석 고치기",
    "task": "\"우리 반 친구들은 하루에 평균 1만 6천 걸음을 걷는다\"는 결론이 나왔어요. 데이터에 81,000(입력 실수)과 같은 학생이 두 번 들어 있었어요. 네 단계 가운데 어느 단계에서 무엇을 놓쳤는지, 어떻게 고치면 결론이 어떻게 바뀔지 적어요.",
    "check": "놓친 단계(전처리)를 짚었는가, 처리 방법과 그 근거, 바뀐 결론의 방향"
  },
  "d18p2": {
    "title": "도서관 데이터로 질문 세 개 풀기",
    "task": "연습용 도서관 데이터로 ① 소설이 만화보다 많이 나간 달 ② 세 분야의 합계가 가장 많은 달 ③ 과학의 평균보다 많이 나간 달을 코드로 찾아요. 쓴 코드와 결과를 붙여 넣어요.",
    "starter": "# ① 조건 고르기\n\n# ② 합계 열 만들고 정렬\n\n# ③ 평균보다 큰 행\n",
    "check": "조건 고르기와 정렬을 알맞게 썼는가, 결과가 맞는가"
  },
  "d19p1": {
    "title": "남극은 어떨까?",
    "task": "seaice.csv 에서 <b>남반구(south)</b> 데이터만 골라 행 수를 세고, Extent 의 최솟값과 최댓값이 언제(연, 월)인지 찾아요. 북반구와 계절이 어떻게 다른지 적어요.",
    "starter": "south = df[df['hemisphere'] == 'south']\n",
    "check": "조건 고르기, 최솟값·최댓값의 시기 찾기(sort_values 또는 idxmin), 계절 차이 해석"
  },
  "d19p2": {
    "title": "3월(겨울 최대)도 만들어 두기",
    "task": "오늘과 같은 방법으로 <b>북반구 3월</b> 데이터만 남긴 표 <code>mar</code>를 따로 만들어요. 9월 표를 망가뜨리지 않도록 처음 불러온 데이터에서 시작해야 해요. 행 수와 쓴 코드를 적어요.",
    "check": "원본에서 다시 시작했는가(변수 이름 구분), 조건이 알맞은가"
  },
  "d19p3": {
    "title": "9월과 3월, 무엇이 더 빨리 줄까?",
    "task": "9월(최소)과 3월(최대)의 연도별 평균을 한 그래프에 함께 그리고, 1979년에 견준 최근 해의 변화율(%)을 각각 계산해요. 어느 쪽이 더 크게 줄었는지와 그 뜻을 적어요.",
    "check": "두 계열을 한 그래프에, 변화율 계산, 해석이 숫자에 근거하는가"
  },
  "d20p1": {
    "title": "세 장소의 분포 견주기",
    "task": "describe() 결과로 세 장소의 평균, 중앙값(50%), 최댓값을 표로 정리하고, 평균과 중앙값이 많이 다른 까닭을 데이터의 특징(0~1000 범위가 섞임)과 이어서 설명해요.",
    "check": "표 정리, 평균과 중앙값의 차이를 범위 문제와 이었는가"
  },
  "d20p2": {
    "title": "연도별 평균으로 전처리 확인하기",
    "task": "전처리 <b>전</b>과 <b>후</b>에 연도별 수변부 평균을 각각 구해 견줘요(groupby(df['모기지수 발생일'].dt.year)). 전처리 전에는 2020년을 경계로 어떤 일이 보였고, 전처리 뒤에는 어떻게 바뀌었는지 적어요.",
    "check": "전후 두 표, 2019→2020의 급변이 사라졌는지 확인, 해석"
  },
  "d20p3": {
    "title": "세 장소를 한 그래프에",
    "task": "피벗 테이블의 values 에 세 장소를 모두 넣어 월-일별 평균을 구하고, 세 장소를 한 그래프에 그려요. 장소마다 '주의(50)' 단계를 넘는 기간이 어떻게 다른지 적어요.",
    "starter": "cols = ['모기지수(수변부)', '모기지수(주거지)', '모기지수(공원)']\ndf3 = df.pivot_table(index='월-일', values=cols, aggfunc='mean').reset_index()\n",
    "check": "세 계열을 그렸는가, 기준선과 기간 비교, 장소 차이의 까닭"
  },
  "d21p1": {
    "title": "변화율 표 만들기",
    "task": "정리한 표에서 <b>2020.01</b>과 마지막 달의 값을 꺼내, 품목별로 몇 % 올랐는지 계산해 큰 순서로 정렬해요(아직 글자라면 먼저 숫자로 바꿔요). 가장 많이 오른 품목과 가장 적게 오른 품목을 적어요.",
    "starter": "t = df.set_index('시기')\n# 숫자로 바꾼 뒤: (t.loc['2026.11'] / t.loc['2020.01'] * 100 - 100).sort_values()\n",
    "check": "행 고르기, 변화율 계산과 정렬, 연습용 데이터임을 밝혔는가"
  },
  "d21p2": {
    "title": "나만의 장바구니 그래프",
    "task": "내가 자주 사는 품목 세 개를 골라(연습용 데이터 안에서) plotly 로 한 그래프에 그리고, 제목·축 이름을 붙여요. 세 품목 가운데 가장 크게 오르내린 품목과 그 시기를 적어요.",
    "check": "plotly 그래프와 꾸밈(제목, 축), 변화 시기를 그래프에서 읽었는가"
  },
  "d21p3": {
    "title": "정직한 그래프, 부풀린 그래프",
    "task": "cpi_real.csv 의 총지수(2015~2025)를 ① 세로축을 0부터 ② 세로축을 80부터 시작하는 두 막대그래프로 그려요. 두 그래프가 주는 느낌의 차이를 적고, 발표할 때 어느 쪽을 쓸지 까닭과 함께 적어요.",
    "check": "두 그래프, 축 설정, 윤리적 판단과 근거"
  },
  "d22p1": {
    "title": "게임 속 시뮬레이션 모델 뜯어보기",
    "task": "내가 아는 게임이나 앱 하나(예: 레이싱 게임, 날씨 앱, 지도 앱의 도착 시간)를 골라 <b>객체, 규칙, 일부러 뺀 것(단순화)</b>을 추측해 적고, 화면 구성과 구현 기능으로 나누어 설명해요.",
    "check": "객체·규칙이 구체적인가, 단순화한 점을 짚었는가, 구성 요소로 나누었는가"
  },
  "d23p1": {
    "title": "감염 모델에 규칙 하나 더하기",
    "task": "감염 확산 시뮬레이션(사람이 가까우면 옮는다)에 현실의 규칙 하나를 더한다면 무엇을 넣을지 정하고(예: 일정 시간 뒤 회복, 마스크를 쓰면 옮을 확률 절반), 그 규칙이 결과(모두 감염되기까지 걸리는 시간, 최대 감염자 수)를 어떻게 바꿀지 예상해 적어요.",
    "check": "규칙이 구체적이고 계산 가능하게 적혔는가, 결과 예상의 근거"
  },
  "d24p1": {
    "title": "나만의 프랙탈 규칙",
    "task": "코흐 함수의 규칙을 바꿔 새 프랙탈을 만들어요(예: 60도 대신 90도로 꺾어 사각형 돌기, 선분을 넷으로 나누기). 바꾼 규칙과 알고리즘(우리말 의사 코드), 단계별 선분 수를 적어요. 알지오매스로 그려 캡처해도 좋아요.",
    "check": "규칙과 알고리즘이 맞는가, 단계별 선분 수 계산, 자기 닮음이 드러나는가"
  },
  "d25p1": {
    "title": "정사각형 대신 정육면체로",
    "task": "한 변이 1인 정육면체 안에 무작위 점(x, y, z)을 찍어 반지름 1인 구의 1/8 안에 들어가는 비율을 구하면 원주율을 어림할 수 있어요. 구의 부피 공식(4/3·π·r³)을 써서 비율과 원주율의 관계식을 세우고, 알고리즘을 적어요.",
    "check": "관계식(π ≈ 6 × 비율) 유도, 알고리즘의 정확성"
  },
  "d25p2": {
    "title": "문이 100개인 몬티홀",
    "task": "문이 100개이고 진행자가 염소 문 98개를 열어 준다면, 바꾸기 전략으로 자동차를 얻을 확률은 얼마일까요? 파이썬 코드를 고쳐 10,000번 시뮬레이션하고, 결과와 그렇게 되는 까닭을 적어요.",
    "starter": "import random\n\ndef play(switch, doors=100):\n    car = random.randint(1, doors)\n    pick = random.randint(1, doors)\n    # 바꾸면 남은 한 문: 처음 고른 문이 자동차가 아니면 남은 문이 자동차\n",
    "check": "코드가 규칙을 바르게 구현했는가, 결과(약 99%)와 까닭"
  },
  "d26p1": {
    "title": "공을 위로 던지면?",
    "task": "처음 속도를 위쪽(예: <code>vector(0, 8, 0)</code>)으로 주고 실행해 공이 가장 높이 올라가는 높이를 찾아요. 반복문 안에서 가장 높은 y를 기록하는 코드를 넣고, 공식 h = v²/(2g)로 계산한 값과 견줘요.",
    "starter": "top = ball.pos.y\n# 반복문 안에서\n#    if ball.pos.y > top:\n#        top = ball.pos.y\n",
    "check": "최고점 기록 코드, 공식값(약 3.27m 더 올라감)과 견주기"
  },
  "d26p2": {
    "title": "공기 저항 넣기",
    "task": "낙하 모델에 공기 저항 규칙(속도의 반대 방향으로 속도에 비례하는 감속: <code>ball.velocity = ball.velocity - k * ball.velocity * dt</code>)을 넣고 k를 0, 0.5, 2로 바꿔 처음 바닥에 닿는 시각을 견줘요. 깃털과 쇠공 가운데 어느 쪽에 더 가까운 모델인지 설명해요.",
    "check": "규칙을 알맞은 곳에 넣었는가, k에 따른 결과 비교, 해석"
  },
  "d27p1": {
    "title": "창문을 열면?(환기 모델)",
    "task": "랜덤 워크 입자 코드를 고쳐, 화면 오른쪽 벽(창문)에 닿은 입자는 사라지게(또는 visible=False 하고 리스트에서 빼기) 만들어요. 입자의 반이 빠져나가는 데 걸린 반복 횟수를 세고, 걸음 크기를 바꾸면 어떻게 달라지는지 적어요.",
    "starter": "# move_particles() 안에서\n#    if particle.pos.x > width:\n#        particle.visible = False\n#        (빠져나간 입자 수 세기)\n",
    "check": "사라지는 규칙 구현, 반복 횟수 측정, 변수에 따른 비교"
  },
  "d28p1": {
    "title": "횡단보도에 교통섬 넣기",
    "task": "길이 30m 횡단보도를 어르신(초속 0.7m)이 건널 때, 가운데 교통섬(쉴 곳)을 두고 두 번에 나누어 건너면 필요한 초록불 시간이 어떻게 바뀌는지 시뮬레이션이나 계산으로 확인해요. 일반 기준(7 + 길이)과 견주어 제안을 적어요.",
    "check": "조건 설정, 계산 또는 시뮬레이션 결과, 근거 있는 제안"
  },
  "d28p2": {
    "title": "프로젝트에 두 번째 변수 더하기",
    "task": "내 프로젝트 모델에 결과에 영향을 줄 변수 하나를 더 넣고(예: 사람 수, 날씨, 속도), 그 변수를 세 가지 값으로 바꿔 실행한 결과를 표로 정리해요. 결과에서 알 수 있는 것과 모델의 한계를 적어요.",
    "check": "변수 추가 구현, 세 조건의 결과 표, 결론과 한계"
  },
};
export const CH_HELP = {
  d08p1: {
    hints: ['오늘 분석한 표의 "입력" 칸에서 센서를 하나 골라 다른 센서로 바꿔 생각해요(예: 움직임 센서 → 소리 센서).', '판단 규칙은 "만약 ○○ 값이 ○○보다 크면 ○○를 한다"처럼 숫자나 상태를 넣어 적어요.'],
    example: '<p>시스템: 자동 쓰레기통<br>더한 센서: 쓰레기 높이를 재는 거리 센서<br>규칙 ① 만약 손이 다가오면 뚜껑을 연다<br>규칙 ② 만약 쓰레기가 가득 찼으면(거리가 5cm보다 짧으면) ○○</p>',
  },
  d09p1: {
    hints: ['"두근"은 짧게 켜졌다 꺼지는 것 한 번이에요. 그것을 두 번 쓰고 마지막에 긴 delay 를 둬요.', '켜짐 100~150, 짧은 꺼짐 100~150, 긴 쉼 700~800 정도로 시작해 보고 고쳐요.'],
    example: '<p>digitalWrite(13, HIGH); delay(120);<br>digitalWrite(13, LOW);  delay(○○);<br>(한 번 더)<br>delay(○○);  // 긴 쉼</p>',
  },
  d09p2: {
    hints: ['모스 부호 표는 "모스 부호 알파벳"으로 검색하면 나와요.', '수업의 SOS 조각에서 점 하나, 선 하나 묶음을 그대로 복사해 내 글자 순서대로 붙여요.', '글자를 다 보낸 뒤 delay(2000) 을 잊지 말아요.'],
    example: '<p>K = − · −<br>선(0.6초 켜고 0.2초 끄기) → 점(0.2초 켜고 0.2초 끄기) → 선 → delay(2000);</p>',
  },
  d10p1: {
    hints: ['setup() 끝에서 초록을 켜 두면 "평소" 상태가 돼요.', 'loop() 에서 Serial.available() 이 있을 때 글자를 읽고, p 이면 수업의 신호등 순서(노랑 → 빨강)를 한 번만 실행해요.', '빨강이 끝나면 초록을 다시 켜야 평소로 돌아와요.'],
    example: "<p>if (c == 'p') {<br>&nbsp;&nbsp;초록 끄기 → 노랑 2초 → 빨강 5초 → ○○<br>}</p>",
  },
  d11p1: {
    hints: ['세 상황(밝음, 어스름, 어둠)의 값을 시리얼 모니터로 먼저 재요. 어스름은 손을 센서 위 10cm쯤에 둬요.', '어두울수록 값이 작으니 가장 작은 쪽부터 견줘요: if (value < 어둠기준) … else if (value < 어스름기준) … else …', '약하게 켤 때는 analogWrite(LED, 60) 처럼 ~ 표시 핀을 써요.'],
    example: '<p>잰 값: 밝음 820, 어스름 520, 어둠 230 → 기준 ○○, ○○<br>if (value < ○○) analogWrite(LED, 255);<br>else if (value < ○○) analogWrite(LED, 60);<br>else analogWrite(LED, 0);</p>',
  },
  d12p1: {
    hints: ['for (int a = 0; a <= 90; a++) 처럼 각도를 1씩 늘리며 bar.write(a) 를 해요.', '한 칸마다 delay(15) 정도를 두면 천천히 움직여요. 내려올 때는 a-- 로 거꾸로 돌려요.'],
    example: '<p>for (int a = 0; a <= 90; a++) {<br>&nbsp;&nbsp;bar.write(a);<br>&nbsp;&nbsp;delay(○○);<br>}<br>걸리는 시간 = 91칸 × ○○ms ≈ ○○초</p>',
  },
  d13p1: {
    hints: ['수업의 setColor() 함수를 그대로 쓰고 loop() 에서 일곱 번 부르면 돼요.', '주황은 빨강 255 + 초록 조금(약 80~120), 보라는 빨강 조금 + 파랑 255예요.'],
    example: '<table><tr><th>색</th><th>R</th><th>G</th><th>B</th></tr><tr><td>빨강</td><td>255</td><td>0</td><td>0</td></tr><tr><td>주황</td><td>255</td><td>○○</td><td>0</td></tr><tr><td>…</td><td></td><td></td><td></td></tr></table>',
  },
  d14p1: {
    hints: ['시작 코드의 두 배열은 "학교종" 앞부분이에요. 이것으로 먼저 소리를 내 본 뒤 내 곡으로 바꿔요.', 'for (int i = 0; i < 7; i++) 안에서 tone(BUZ, melody[i], beats[i]); 다음에 delay(beats[i] + 50); 을 해요.', '배열의 칸 수와 for 의 횟수가 같아야 해요.'],
    example: '<p>for (int i = 0; i < ○○; i++) {<br>&nbsp;&nbsp;tone(BUZ, melody[i], beats[i]);<br>&nbsp;&nbsp;delay(beats[i] + 50);<br>}</p>',
  },
  d14p2: {
    hints: ['Ⅱ-03-2 1차시(15차시)의 손잡이 악기에서 map(value, 0, 1024, 0, 8) 로 여덟 칸을 나눈 방법을 떠올려요.', '먼저 constrain(value, DARK, BRIGHT) 로 가두고, 어두운 정도 int d = BRIGHT - value; 를 구해요(밝으면 0, 어두울수록 커요). 그다음 map(d, 0, BRIGHT - DARK + 1, 0, 8) 로 여덟 칸을 나눠요.'],
    example: '<p>value = constrain(value, DARK, BRIGHT);<br>int d = BRIGHT - value;<br>int n = map(d, 0, BRIGHT - DARK + 1, 0, 8);<br>tone(BUZ, notes[○○]);</p>',
  },
  d15p1: {
    hints: ['전역 변수 int pos = 0; 을 두고, loop() 마다 clear → pos 칸만 켜기 → show → delay 를 해요.', '다음 칸은 pos = (pos + 1) % 12; 로 바꾸면 11 다음에 0으로 돌아와요.', '꼬리는 (pos + 11) % 12 칸을 더 어두운 같은 색으로 켜요.'],
    example: '<p>ring.clear();<br>ring.setPixelColor(pos, ring.Color(0, 0, 255));<br>ring.show();<br>pos = (pos + 1) % ○○;<br>delay(80);</p>',
  },
  d16p1: {
    hints: ['개수를 구한 map 과 같은 꼴로 빨강 세기를 하나 더 구해요: int red = map(value, BRIGHT, DARK, 0, 255);', '초록은 255 - red 로 두면 적을 때 초록, 많을 때 빨강이 돼요.'],
    example: '<p>int red = map(value, BRIGHT, DARK, 0, 255);<br>ring.setPixelColor(i, ring.Color(red, ○○, 0));</p>',
  },
  d16p2: {
    hints: ['위험 상황을 먼저 한 문장으로 정해요(예: 밤길에서 사용자가 버튼을 길게 누르면 도움이 필요하다는 뜻).', '알림은 누가 알아채야 하는지(본인, 주변 사람, 자동차)에 따라 빛·소리를 골라요.', '모드 번호를 하나 늘려(% 4) 그 모드에서 할 일을 else if 로 더해요.'],
    example: '<p>위험: 밤길에 도움이 필요할 때<br>입력: 버튼을 2초 이상 누름<br>알림: 네오픽셀 전체 빨강 빠른 깜박임 + 부저 경고음<br>코드: else if (mode == 3) { ○○ }</p>',
  },
  d16p3: {
    hints: ['Arduino IDE 라이브러리 관리자에서 라이브러리 이름 아래의 "More info" 를 누르면 공개된 곳(GitHub)으로 가요.', 'GitHub 저장소의 LICENSE 파일이나 README 에서 라이선스 이름(MIT, LGPL 등)을 찾아요.'],
    example: '<p>라이브러리: Adafruit NeoPixel<br>만든 곳: ○○<br>공개된 곳: (주소)<br>라이선스: ○○<br>우리 코드에 붙이고 싶은 조건: 출처를 밝히면 누구나 고쳐 써도 된다</p>',
  },
  d02p1: {
    hints: ['방마다 전기를 쓰는 기기를 먼저 적어 봐요. 화면이나 버튼이 있으면 대개 소프트웨어가 들어 있어요.', '스마트폰 하나에도 운영 체제(시스템)와 앱(응용)이 함께 있어요. 세탁기·전자레인지는 그 기계만 제어하니 임베디드예요.', '하나를 골라 "소프트웨어가 없다면 버튼을 눌러도 ○○하지 못할 것이다"처럼 적어 봐요.'],
    example: '<table><tr><th>기기</th><th>소프트웨어 종류</th></tr><tr><td>스마트폰</td><td>시스템(운영 체제), 응용(메신저)</td></tr><tr><td>전기밥솥</td><td>임베디드(취사 시간 제어)</td></tr><tr><td>…</td><td>…</td></tr></table><p>밥솥에 소프트웨어가 없다면 ○○ …</p>',
  },
  d03p1: {
    hints: ['지도 앱, 음악 앱, 영상 앱처럼 오래 쓰는 서비스에서 찾으면 쉬워요.', '자동화(스스로 처리), 연결화(서버·다른 사람과 주고받기), 지능화(추천·예측)를 서비스의 장면에서 하나씩 짚어요.', '문제를 하나 고르면, 그 문제를 겪는 사람 입장에서 줄일 방법을 생각해요.'],
    example: '<p>서비스: 음악 앱<br>자동화: ○○ / 연결화: ○○ / 지능화: 들은 노래를 바탕으로 다음 곡을 추천한다<br>문제: 비슷한 노래만 듣게 되는 필터 버블 → 줄이는 방법: ○○</p>',
  },
  d04p1: {
    hints: ['수업 시간에 쓴 분석표의 문제를 그대로 써도 돼요.', '두 해결책은 "데이터를 모으는 방법"이 다르게 만들면 쉽게 달라져요(예: 센서로 자동 측정 / 학생이 앱으로 입력).', '고를 때는 장점만이 아니라 비용과 개인 정보도 함께 따져요.'],
    example: '<table><tr><th></th><th>해결책 A</th><th>해결책 B</th></tr><tr><td>모을 데이터</td><td>입구 카메라로 센 줄 길이</td><td>○○</td></tr><tr><td>장점</td><td>효율성</td><td>○○</td></tr><tr><td>걱정</td><td>얼굴이 찍힘</td><td>○○</td></tr></table>',
  },
  d05p1: {
    hints: ['줄어들 일은 "반복되고 규칙이 분명한 일"에서, 생길 일은 "새 기술을 만들고 관리하고 설명하는 일"에서 찾아봐요.', '근거는 뉴스에 나온 실제 기술(무인 매장, 자율 주행 버스, 인공지능 상담원 등)로 적어요.'],
    example: '<p>줄어들 일: ○○ — 근거: 무인 계산대가 늘고 있다<br>생길 일: 인공지능 학습 데이터를 점검하는 사람 — 근거: ○○</p>',
  },
  d06p1: {
    hints: ['먼저 문제를 한 문장으로 정해요(예: 학교 화단의 식물이 자꾸 말라 죽는다).', '합칠 분야의 지식이 무엇인지 적어요(예: 식물마다 필요한 물의 양).', '바다 쓰레기처럼 "데이터 모으기 → 분석 → 행동" 세 칸을 채워요.'],
    example: '<p>문제: 화단 식물이 말라 죽는다<br>합친 분야: 농업(식물의 물 요구량) + 소프트웨어<br>① 토양 수분 센서로 측정 → ② ○○ → ③ 물이 모자라면 펌프를 켠다<br>새 가치: ○○</p>',
  },
  d07p1: {
    hints: ['검색어 예: "디지털 인문학 사례", "계산 과학 시뮬레이션 신약", "빅데이터 사회 조사", "미디어 아트 작가".', '전과 후를 같은 기준(시간, 다룰 수 있는 양, 정확도)으로 견주면 차이가 잘 보여요.'],
    example: '<p>분야: 과학<br>융합 전: 신약 후보를 하나씩 실험실에서 시험<br>융합 뒤: ○○<br>좋아진 점: ○○<br>남은 한계: 시뮬레이션 결과도 실제 임상 시험으로 확인해야 한다<br>출처: (주소)</p>',
  },
  "d17p1": {
    "hints": [
      "공공데이터포털에서 \"자전거\", \"급식\", \"미세먼지\"처럼 생활과 가까운 낱말로 검색해 봐요.",
      "세 사람의 목적이 달라야 해요: 편리(학생), 돈(가게), 정책(공무원)."
    ],
    "example": "<p>데이터: 서울시 공공자전거 대여 이력(서울특별시)<br>학생: 등교 시간에 빈 자전거가 많은 대여소 찾기 — 대여소, 시간<br>가게 주인: ○○ — ○○<br>공무원: ○○ — ○○</p>"
  },
  "d18p1": {
    "hints": [
      "81,000은 다른 값보다 10배쯤 커요. 평균을 크게 끌어올려요.",
      "같은 학생이 두 번 들어가면 그 학생의 값이 두 배로 반영돼요.",
      "고친 뒤 평균을 다시 계산하면 결론이 어느 쪽으로 바뀔지 생각해 봐요."
    ],
    "example": "<p>놓친 단계: ② 데이터 준비(전처리)<br>고칠 점: 81,000 → 본인에게 확인 후 8,100으로, 중복 행 하나 지우기<br>바뀐 결론: 평균이 ○○쯤으로 내려간다</p>"
  },
  "d18p2": {
    "hints": [
      "① df[df['소설'] > df['만화']] 처럼 두 열을 견줄 수 있어요.",
      "② df['합계'] 를 만든 뒤 sort_values('합계', ascending=False)",
      "③ df[df['과학'] > df['과학'].mean()]"
    ],
    "example": "<p>df[df['과학'] > df['과학'].mean()]<br>→ 결과: ○월, ○월, …</p>"
  },
  "d19p1": {
    "hints": [
      "열 이름을 strip 하지 않았다면 df[' Month'] 처럼 빈칸까지 써야 해요. 다음 차시의 strip 을 먼저 해도 좋아요.",
      "south.sort_values('     Extent') 의 첫 줄과 끝 줄을 보면 최솟값·최댓값의 날짜가 나와요."
    ],
    "example": "<p>남반구 행 수: ○○<br>최소: ○○년 ○월(남반구의 여름) / 최대: ○○년 ○월(남반구의 겨울)<br>북반구와 계절이 반대라서 …</p>"
  },
  "d19p2": {
    "hints": [
      "원본을 다시 불러와 raw 같은 다른 이름에 담아 두면 편해요: raw = pd.read_csv(url); raw.columns = raw.columns.str.strip()",
      "mar = raw[(raw['hemisphere'] == 'north') & (raw['Month'] == 3)]"
    ],
    "example": "<p>mar = raw[(raw['hemisphere'] == 'north') & (raw['Month'] == ○)]<br>행 수: ○○</p>"
  },
  "d19p3": {
    "hints": [
      "sep = df.groupby('Year')['Extent'].mean(), m3 = mar.groupby('Year')['Extent'].mean() 를 각각 구해요.",
      "plt.plot(sep.index, sep.values, label='9월'); plt.plot(m3.index, m3.values, label='3월'); plt.legend()",
      "변화율 = (최근 해 − 1979년) ÷ 1979년 × 100. 크기(백만 ㎢)로도, 비율(%)로도 견줘 봐요."
    ],
    "example": "<p>9월: 1979년 7.05 → 2026년 4.81, ○○%<br>3월: 1979년 ○○ → 2026년 ○○, ○○%<br>해석: ○○</p>"
  },
  "d20p1": {
    "hints": [
      "describe() 의 mean 행과 50% 행을 함께 봐요.",
      "아주 큰 값(0~1000 범위였던 때의 값)은 평균을 끌어올리지만 중앙값은 덜 움직여요."
    ],
    "example": "<table><tr><th></th><th>평균</th><th>중앙값</th><th>최댓값</th></tr><tr><td>수변부</td><td>○○</td><td>○○</td><td>○○</td></tr></table><p>평균이 중앙값보다 훨씬 큰 까닭: ○○</p>"
  },
  "d20p2": {
    "hints": [
      "전처리 전 표는 데이터를 다시 불러와 날짜만 바꾼 뒤 구해요.",
      "df.groupby(df['모기지수 발생일'].dt.year)['모기지수(수변부)'].mean().round(1)"
    ],
    "example": "<p>전처리 전: 2019년 ○○ → 2020년 ○○ (갑자기 1/10로)<br>전처리 후: 2019년 ○○ → 2020년 ○○ (비슷)</p>"
  },
  "d20p3": {
    "hints": [
      "df3.plot(x='월-일', figsize=(15, 5)) 한 줄로도 세 선을 그릴 수 있어요.",
      "df3[df3['모기지수(공원)'] >= 50] 처럼 장소마다 기간을 찾아요."
    ],
    "example": "<p>주의 단계를 넘는 기간: 수변부 ○월 ○일~○월 ○일, 공원 ○○, 주거지 ○○<br>까닭: ○○</p>"
  },
  "d21p1": {
    "hints": [
      "먼저 2차시의 to_numeric 반복문을 실행해 숫자로 바꿔요.",
      "t.loc['2026.11'] 은 그달의 모든 품목 값이에요. 두 달을 나누면 품목별로 한 번에 계산돼요."
    ],
    "example": "<p>가장 많이 오른 품목: ○○(○○%)<br>가장 적게 오른 품목: ○○(○○%)<br>(연습용 가상 데이터의 결과)</p>"
  },
  "d21p2": {
    "hints": [
      "px.line(df, x='시기', y=['라면', '우유', '떡볶이'], title='…')",
      "축 이름은 fig.update_layout(xaxis_title='시기', yaxis_title='지수(2020=100)')"
    ],
    "example": "<p>fig = px.line(df, x='시기', y=[○○, ○○, ○○], title='나의 장바구니(연습용)')<br>가장 크게 오르내린 품목: ○○, 시기: ○○</p>"
  },
  "d21p3": {
    "hints": [
      "total = r.loc['소비자물가 총지수(2025=100)']",
      "px.bar(x=total.index, y=total.values) 를 두 번 그리고, 두 번째는 fig.update_yaxes(range=[80, 101])"
    ],
    "example": "<p>0부터: 10년 동안 조금씩 오른 느낌<br>80부터: ○○<br>발표할 때 쓸 것: ○○, 까닭: ○○</p>"
  },
  "d22p1": {
    "hints": [
      "레이싱 게임이라면 객체는 차, 도로, 다른 차, 규칙은 \"핸들을 돌리면 방향이 바뀐다\", \"벽에 부딪치면 느려진다\" 같은 것이에요.",
      "실제와 다른 점(예: 기름이 줄지 않는다, 타이어가 닳지 않는다)이 단순화예요."
    ],
    "example": "<p>게임: ○○ 레이싱<br>객체: 자동차, 도로, 장애물<br>규칙: ○○<br>단순화: ○○<br>화면 구성: ○○ / 구현 기능: ○○</p>"
  },
  "d23p1": {
    "hints": [
      "회복 규칙: 감염된 지 ○번 움직이면 다시 초록(면역)이 된다.",
      "회복이 있으면 감염자 수가 올라갔다가 다시 내려가는 산 모양이 될 거예요."
    ],
    "example": "<p>더할 규칙: ○○<br>예상: 모두 감염되지 않고 ○○, 최대 감염자 수는 ○○<br>까닭: ○○</p>"
  },
  "d24p1": {
    "hints": [
      "90도 꺾기: 앞으로 → 왼쪽 90 → 앞으로 → 오른쪽 90 → 앞으로 → 오른쪽 90 → 앞으로 → 왼쪽 90 → 앞으로 (선분이 5개)",
      "한 선분이 몇 개로 나뉘는지가 단계별 선분 수의 배수예요."
    ],
    "example": "<pre>함수 사각코흐(길이, 단계):\n  만약 단계 = 0: 앞으로 길이\n  아니면: …</pre><p>선분 수: 1, 5, 25, …</p>"
  },
  "d25p1": {
    "hints": [
      "정육면체 부피 1, 구의 1/8 부피는 (4/3)π ÷ 8 = π/6",
      "비율 ≈ π/6 이므로 π ≈ 6 × 비율",
      "점 (x, y, z)가 구 안: x² + y² + z² ≤ 1"
    ],
    "example": "<p>비율 ≈ π ÷ ○ → π ≈ ○ × (구 안 점 ÷ 전체 점)<br>알고리즘: ○○</p>"
  },
  "d25p2": {
    "hints": [
      "진행자가 98개를 열면 남는 문은 내가 고른 문과 하나뿐이에요.",
      "바꾸면 이기는 경우 = 처음에 자동차가 아닌 문을 고른 경우(확률 99/100)",
      "return (pick != car) if switch else (pick == car)"
    ],
    "example": "<p>그대로: 약 ○○ / 바꾸기: 약 ○○<br>까닭: 처음 고른 문이 자동차일 확률은 1/100 그대로이고, 나머지 99/100이 ○○에 모인다</p>"
  },
  "d26p1": {
    "hints": [
      "g = -9.8, ball.velocity = vector(0, 8, 0) 으로 바꿔요.",
      "h = 8² ÷ (2 × 9.8) ≈ 3.27m 만큼 처음 위치(10)에서 더 올라가요."
    ],
    "example": "<p>시뮬레이션 최고점: ○○ (처음 10에서 ○○ 더)<br>공식: 8²/(2×9.8) = ○○<br>차이와 까닭: dt 때문에 ○○</p>"
  },
  "d26p2": {
    "hints": [
      "공기 저항 줄은 속도 바꾸는 줄 바로 다음에 넣어요.",
      "k가 클수록 빨리 일정한 속도(종단 속도)에 이르러 천천히 떨어져요."
    ],
    "example": "<table><tr><th>k</th><th>처음 닿은 시각</th></tr><tr><td>0</td><td>○○</td></tr><tr><td>0.5</td><td>○○</td></tr><tr><td>2</td><td>○○</td></tr></table><p>깃털에 가까운 것: k = ○○</p>"
  },
  "d27p1": {
    "hints": [
      "빠져나간 입자는 리스트에서 빼야 다시 움직이지 않아요. 새 리스트를 만들어 남은 것만 담는 방법이 쉬워요.",
      "반복 횟수를 세는 변수 count 를 while 안에서 1씩 늘려요."
    ],
    "example": "<p>걸음 40: 반이 나가는 데 ○○번<br>걸음 80: ○○번<br>결론: ○○</p>"
  },
  "d28p1": {
    "hints": [
      "교통섬이 있으면 한 번에 15m씩 건너요. 15 ÷ 0.7 ≈ 21.4초",
      "일반 기준이면 30m는 37초 신호. 어르신은 30 ÷ 0.7 ≈ 42.9초 필요"
    ],
    "example": "<p>교통섬 없음: 필요 ○○초, 신호 ○○초 → ○○<br>교통섬 있음: 한 번에 ○○초 → ○○<br>제안: ○○</p>"
  },
  "d28p2": {
    "hints": [
      "변수는 맨 위에 이름을 붙여 두면 바꾸기 쉬워요.",
      "같은 조건으로 두세 번 실행해 평균을 내면 무작위의 흔들림을 줄일 수 있어요."
    ],
    "example": "<table><tr><th>변수 값</th><th>결과</th></tr><tr><td>○○</td><td>○○</td></tr></table><p>알 수 있는 것: ○○ / 한계: ○○</p>"
  },
};
