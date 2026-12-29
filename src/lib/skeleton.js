// 파이썬 코드의 "뼈대"를 만든다. 교사용 "예제 코드 공개"에서 숨긴 코드는 학생 화면에 이 뼈대로 나온다.
// 줄 수와 들여쓰기는 그대로 둔다(수업 쪽의 "N번 줄"이라는 말이 뼈대에서도 맞는다).
//   - class, def 줄은 그대로 보인다.
//   - for, while, if, elif 줄은 낱말과 쌍점만 남기고 가운데를 빈 곳(____)으로 바꾼다. else: 는 그대로.
//   - 그 밖의 줄은 빈 곳으로 바꾼다.
//   - 주석: 코드에 적힌 주석(# …)은 그대로 둔다. 주석이 없는 줄에는 그 줄이 하는 일을 짧게 적은 주석을 붙인다
//     (무엇을 정하는지, 입력인지 출력인지 정도만. 식은 드러내지 않는다).
export const BLANK = '____';

// 문자열 밖의 첫 # 의 위치. 없으면 -1.
function hashAt(line) {
  let q = '';
  for (let i = 0; i < line.length; i += 1) {
    const c = line[i];
    if (q) {
      if (c.charCodeAt(0) === 92) i += 1; // 역슬래시 다음 글자는 건너뛴다
      else if (c === q) q = '';
    } else if (c === '"' || c === "'") q = c;
    else if (c === '#') return i;
  }
  return -1;
}

const HEAD = {
  for: '되풀이하기',
  while: '조건이 참인 동안 되풀이하기',
  if: '조건이 참이면',
  elif: '앞의 조건이 거짓이고 이 조건이 참이면',
};

// 주석이 없는 줄에 붙일 말. 붙일 말이 없으면 ''.
function about(code) {
  if (code === 'break') return '반복 끝내기';
  if (code === 'continue') return '다음 차례로 넘어가기';
  if (/^return\b/.test(code)) return '값 돌려주기';
  if (/^import\b|^from\b/.test(code)) return '라이브러리 불러오기';
  // 대입: 왼쪽(이름, self.이름, 이름[번호], 이름 여럿) = 오른쪽. ==, <=, >=, != 는 대입이 아니다.
  const m = code.match(/^([^=!<>()]+?)\s*([+\-*/%]|\/\/)?=(?!=)\s*(.*)$/);
  if (m) {
    const left = m[1].trim();
    const right = m[3];
    if (/\binput\s*\(/.test(right)) return `입력받아 ${left}에 넣기`;
    if (/\bopen\s*\(/.test(right)) return `파일 열기`;
    const name = left.replace(/\[.*$/, ''); // 표[i][j] → 표
    const self = m[2] || right.split(/[^\w.가-힣]+/).includes(name); // 오른쪽에 자기 이름이 있으면 "바꾸기"
    return self ? `${left} 바꾸기` : `${left} 정하기`;
  }
  if (/^print\s*\(/.test(code)) return '출력하기';
  if (/\.write\s*\(/.test(code)) return '파일에 쓰기';
  if (/\.close\s*\(/.test(code)) return '파일 닫기';
  if (/^[\w.가-힣]+\s*\(.*\)$/.test(code)) return `${code.replace(/\s*\(.*$/, '')} 부르기`;
  return '';
}

/** 코드(글 또는 줄의 배열) → [{ indent, code, comment }] 줄마다. code 는 뼈대에 보일 글, comment 는 '# …' 또는 ''. */
export function skeleton(source) {
  const lines = Array.isArray(source) ? source : String(source).replace(/\r/g, '').split('\n');
  return lines.map((raw) => {
    const indent = raw.match(/^\s*/)[0];
    const body = raw.slice(indent.length);
    if (!body.trim()) return { indent: '', code: '', comment: '' };
    const h = hashAt(body);
    const own = h >= 0 ? body.slice(h).trim() : '';
    const code = (h >= 0 ? body.slice(0, h) : body).trim();
    if (!code) return { indent, code: '', comment: own }; // 주석만 있는 줄
    if (/^(class|def)\b.*:$/.test(code) || /^(else|try|finally)\s*:$/.test(code)) return { indent, code, comment: own };
    const k = code.match(/^(for|while|if|elif)\b.*:$/);
    if (k) return { indent, code: `${k[1]} ${BLANK}:`, comment: own || `# ${HEAD[k[1]]}` };
    const say = about(code);
    return { indent, code: BLANK, comment: own || (say ? `# ${say}` : '') };
  });
}

// ── 아두이노(C) 코드의 뼈대 [2026-12-29, 소프트웨어와 생활 Ⅱ단원] ──
// 줄 수와 들여쓰기는 그대로 둔다. #include, #define, 맨 바깥의 변수·객체 만들기, 함수의 머리와 닫는 중괄호, else 는 그대로 보인다.
// if/for/while 줄은 괄호 안만 빈 곳으로, 그 밖의 줄은 빈 곳(____;)으로 바꾼다. 주석(// …)은 그대로 두고, 없으면 짧은 설명을 붙인다.
const C_ABOUT = [
  [/^pinMode\b/, '핀의 쓰임(입력/출력) 정하기'],
  [/^digitalWrite\b/, '핀에 HIGH/LOW 내보내기'],
  [/^analogWrite\b/, '세기(0~255) 내보내기'],
  [/digitalRead\b/, '버튼 같은 디지털 값 읽기'],
  [/analogRead\b/, '센서 값(0~1023) 읽기'],
  [/^delay\b/, '기다리기'],
  [/^Serial\.begin\b/, '시리얼 통신 시작하기'],
  [/^Serial\.print/, '시리얼 모니터에 출력하기'],
  [/Serial\.read\b/, '시리얼로 받은 글자 읽기'],
  [/^(no)?[tT]one\b/, '소리 내기/끄기'],
  [/\.attach\b/, '서보모터 핀 연결하기'],
  [/\.write\b/, '서보모터 각도 바꾸기'],
  [/\.begin\b/, '장치 준비하기'],
  [/\.setPixelColor\b/, 'LED 하나의 색 정하기'],
  [/\.show\b/, '정한 색을 실제로 켜기'],
  [/\.clear\b/, '모두 끄기'],
  [/\bmap\s*\(/, '값의 범위 바꾸기'],
];
function cAbout(code) {
  for (const [re, say] of C_ABOUT) if (re.test(code)) return say;
  const m = code.match(/^(?:(?:int|long|float|char|bool|byte|unsigned\s+\w+)\s+)?([\w\[\]]+)\s*([+\-*/%])?=(?!=)/);
  if (m) return m[2] || /^\w+\s*[+\-]{2}/.test(code) ? `${m[1]} 바꾸기` : `${m[1]} 정하기`;
  if (/^\w+\s*(\+\+|--)/.test(code)) return '값 바꾸기';
  if (/^return\b/.test(code)) return '값 돌려주기';
  if (/^[\w.]+\s*\(.*\)\s*;$/.test(code)) return `${code.replace(/\s*\(.*$/, '')} 부르기`;
  return '';
}
export function skeletonC(source) {
  const lines = Array.isArray(source) ? source : String(source).replace(/\r/g, '').split('\n');
  let depth = 0;
  return lines.map((raw) => {
    const indent = raw.match(/^\s*/)[0];
    const body = raw.slice(indent.length);
    if (!body.trim()) return { indent: '', code: '', comment: '' };
    const c = body.indexOf('//');
    const own = c >= 0 ? body.slice(c).trim() : '';
    const code = (c >= 0 ? body.slice(0, c) : body).trim();
    const bare = code.replace(/'.'|"[^"]*"/g, '');
    const before = depth;
    depth = Math.max(0, depth + (bare.match(/\{/g) || []).length - (bare.match(/\}/g) || []).length);
    if (!code) return { indent, code: '', comment: own };
    if (/^#/.test(code) || before === 0) return { indent, code, comment: own }; // 맨 바깥(라이브러리, 핀 이름, 함수 머리)
    if (/^\}/.test(code) && !/\belse\b/.test(code)) return { indent, code, comment: own };
    if (/^(\}\s*)?else\s*\{?$/.test(code)) return { indent, code, comment: own };
    const k = code.match(/^(\}\s*else\s+)?(if|for|while)\s*\(.*\)\s*(\{?)$/);
    if (k) return { indent, code: `${k[1] || ''}${k[2]} (${BLANK}) ${k[3]}`.trim(), comment: own || `// ${k[2] === 'if' ? '조건이 참이면' : '되풀이하기'}` };
    const say = cAbout(code);
    return { indent, code: `${BLANK};`, comment: own || (say ? `// ${say}` : '') };
  });
}
