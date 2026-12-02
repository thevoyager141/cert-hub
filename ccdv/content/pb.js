/* PART B: 개발 기초 (시험 범위 밖, 문항 풀에 포함하지 않음) */
window.CCAO.pb = { id:"pb", lessons:[

  /* ================= B1 터미널과 CLI ================= */
  { id:"b1", ch:"B1", title:"터미널과 CLI", steps:[
    {type:"concept", kind:"PART BRIEFING · 파트 설명", h:"PART B · 개발 기초",
     html:`<h4>① 이 파트의 용도</h4>
      <ul>
        <li>CCDV-F 문제는 명령줄, JSON, HTTP 요청, 설정 파일을 그대로 보여 주고 판단을 묻는 경우가 많음</li>
        <li>이 파트는 그 화면을 읽는 데 필요한 최소한의 개발 기초. 시험에 직접 나오는 내용은 아니며 모의고사 문항 풀에도 넣지 않음</li>
        <li>개발 경험이 있으면 건너뛰고 [[PART 01|part:p1]]부터 시작</li>
      </ul>
      <h4>② 구성</h4>
      <div class="tbl kv"><table>
        <tr><th>단위</th><th>주제</th><th>시험에서 보이는 곳</th></tr>
        <tr><td>B1</td><td>[[터미널과 CLI|b1]]</td><td><code>claude -p</code>, 훅 스크립트, 종료 코드</td></tr>
        <tr><td>B2</td><td>[[JSON과 스키마|b2]]</td><td>도구 정의, 구조화된 출력, 설정 파일</td></tr>
        <tr><td>B3</td><td>[[API, HTTP, SDK|b3]]</td><td>Messages API 요청, 오류 코드, 재시도, 스트리밍</td></tr>
        <tr><td>B4</td><td>[[git, GitHub, CI|b4]]</td><td>CLAUDE.md 공유, .gitignore, CI 실행, 비밀값 보관</td></tr>
      </table></div>`},

    {type:"concept", kind:"CONCEPT · 개념 설명", h:"명령줄 읽기",
     html:`<h4>① 터미널과 CLI</h4>
      <ul>
        <li>터미널: 글자로 명령을 입력해 컴퓨터를 조작하는 창. macOS의 터미널, Windows의 PowerShell 등</li>
        <li>CLI<span class="en">(Command Line Interface)</span>: 터미널에서 명령어로 쓰는 프로그램. Claude Code의 <code>claude</code>가 CLI</li>
      </ul>
      <h4>② 명령 한 줄의 구조</h4>
      <pre>claude -p "summarize README.md" --output-format json</pre>
      <div class="tbl"><table>
        <tr><th>부분</th><th>뜻</th></tr>
        <tr><td>프로그램</td><td>실행할 명령. <code>claude</code>, <code>git</code>, <code>npm</code></td></tr>
        <tr><td>옵션(플래그)</td><td><code>-</code>나 <code>--</code>로 시작. 동작 방식을 바꿈. <code>--bare</code>처럼 값 없이 켜기만 하는 것도 있음</td></tr>
        <tr><td>인자</td><td>명령이 다룰 대상. 파일 이름, 프롬프트 글</td></tr>
      </table></div>
      <h4>③ 자주 보는 개념</h4>
      <div class="tbl kv"><table>
        <tr><th>개념</th><th>뜻과 예</th></tr>
        <tr><td>환경 변수</td><td>프로그램이 읽는 이름 붙은 값. 코드에 비밀값을 적지 않으려고 씀. 예: <code>ANTHROPIC_API_KEY</code></td></tr>
        <tr><td>파이프 <code>|</code></td><td>앞 명령의 출력을 뒤 명령의 입력으로 넘김. 예: 로그 파일 내용을 <code>claude -p</code>에 넘겨 오류 찾기</td></tr>
        <tr><td>표준 입력·출력·오류</td><td>프로그램이 입력을 받고(stdin) 결과를 내고(stdout) 오류를 알리는(stderr) 세 통로. 예: 훅은 stdin으로 JSON을 받고 stderr로 이유를 알림</td></tr>
        <tr><td>종료 코드</td><td>명령이 끝날 때 남기는 숫자. 0은 성공, 0이 아니면 실패. 예: Claude Code 훅에서 2는 "동작 차단"</td></tr>
      </table></div>
      <p class="cap">출처: <a href="https://code.claude.com/docs/ko/headless" target="_blank" rel="noopener">프로그래밍 방식 실행 ↗</a>, <a href="https://code.claude.com/docs/ko/hooks-guide" target="_blank" rel="noopener">훅 가이드 ↗</a></p>`},

    {type:"quiz", kind:"CHECK · 확인 문제", h:"확인: 명령 읽기",
     q:`명령 <code>claude --bare -p "run tests" --allowedTools "Bash(npm test)"</code>에서 <code>--allowedTools</code>의 역할로 맞는 것은?`,
     opts:[
       {t:`이 실행에서 묻지 않고 쓸 수 있는 도구를 지정함`, ok:true},
       {t:`실행할 프롬프트 글을 지정함`},
       {t:`결과를 저장할 파일 이름을 지정함`},
       {t:`사용할 Claude 모델을 지정함`}
     ],
     explain:{ good:`--allowedTools는 옵션 이름이고 뒤의 "Bash(npm test)"가 그 값임. 이 실행에서 허용할 도구를 정함.`,
       wrongs:[`<b>B:</b> 프롬프트는 -p 뒤의 "run tests"임.`,
               `<b>C:</b> 파일 저장 옵션이 아님.`,
               `<b>D:</b> 모델은 --model 옵션으로 정함.`]},
     hint:`옵션 이름과 바로 뒤의 값을 한 묶음으로 읽을 것.`}
  ]},

  /* ================= B2 JSON과 스키마 ================= */
  { id:"b2", ch:"B2", title:"JSON과 스키마", steps:[
    {type:"concept", kind:"CONCEPT · 개념 설명", h:"JSON 읽기",
     html:`<h4>① JSON의 구성</h4>
      <pre>{
  "order_id": "A7K-20931",        <span class="an">← 문자열: 큰따옴표</span>
  "amount": 42.5,                 <span class="an">← 숫자: 따옴표 없음</span>
  "refunded": false,              <span class="an">← 참/거짓: true, false</span>
  "note": null,                   <span class="an">← 값 없음</span>
  "items": ["mug", "tee"],        <span class="an">← 배열: 대괄호, 순서 있는 목록</span>
  "customer": {"tier": "gold"}    <span class="an">← 객체: 중괄호, 이름과 값의 묶음</span>
}</pre>
      <ul>
        <li>JSON: 프로그램끼리 자료를 주고받는 글 형식. API 요청·응답, 도구 입력, 설정 파일이 모두 JSON</li>
        <li>이름과 값은 <code>:</code>로, 항목끼리는 <code>,</code>로 구분. 마지막 항목 뒤에는 쉼표를 두지 않음</li>
        <li>중간에 잘리면(닫는 괄호가 없으면) 파싱 실패. 출력이 한도에서 잘렸을 때 흔히 생김</li>
      </ul>
      <h4>② 스키마</h4>
      <pre>{
  "type": "object",
  "properties": {
    "order_id": {"type": "string", "description": "Order ID such as A7K-20931"},
    "reason":   {"type": "string", "enum": ["damaged", "late", "other"]}
  },
  "required": ["order_id"],          <span class="an">← 반드시 있어야 하는 항목</span>
  "additionalProperties": false      <span class="an">← 정의하지 않은 항목은 허용 안 함</span>
}</pre>
      <div class="tbl"><table>
        <tr><th>키워드</th><th>뜻</th></tr>
        <tr><td><code>type</code></td><td>값의 종류: object, string, number, integer, boolean, array</td></tr>
        <tr><td><code>properties</code></td><td>객체에 들어갈 항목과 각 항목의 규칙</td></tr>
        <tr><td><code>required</code></td><td>빠지면 안 되는 항목 목록</td></tr>
        <tr><td><code>enum</code></td><td>허용하는 값의 목록</td></tr>
        <tr><td><code>description</code></td><td>사람과 모델이 읽는 설명. 도구에서는 이 설명이 호출 정확도를 크게 좌우</td></tr>
      </table></div>
      <p class="cap">출처: <a href="https://json-schema.org/learn/getting-started-step-by-step" target="_blank" rel="noopener">JSON Schema 시작하기(영어) ↗</a>, <a href="https://platform.claude.com/docs/ko/agents-and-tools/tool-use/define-tools" target="_blank" rel="noopener">도구 정의 ↗</a></p>`},

    {type:"quiz", kind:"CHECK · 확인 문제", h:"확인: 스키마에 맞는 입력",
     q:`위 스키마(order_id 필수, reason은 damaged·late·other 중 하나, 정의하지 않은 항목 불허)에 맞는 입력은?`,
     opts:[
       {t:`{"order_id": "A7K-20931", "reason": "late"}`, ok:true},
       {t:`{"reason": "damaged"}`},
       {t:`{"order_id": "A7K-20931", "reason": "broken"}`},
       {t:`{"order_id": "A7K-20931", "email": "a@b.com"}`}
     ],
     explain:{ good:`필수 항목 order_id가 있고 reason이 허용 목록 안의 값임.`,
       wrongs:[`<b>B:</b> 필수 항목 order_id가 빠짐.`,
               `<b>C:</b> "broken"은 enum 목록에 없음.`,
               `<b>D:</b> 정의하지 않은 email 항목이 있어 additionalProperties: false에 걸림.`]},
     hint:`required, enum, additionalProperties를 하나씩 대조할 것.`}
  ]},

  /* ================= B3 API, HTTP, SDK ================= */
  { id:"b3", ch:"B3", title:"API, HTTP, SDK", steps:[
    {type:"concept", kind:"CONCEPT · 개념 설명", h:"요청과 응답",
     html:`<h4>① API 요청 한 번</h4>
      <pre>POST https://api.anthropic.com/v1/messages     <span class="an">← 방법 + 주소(엔드포인트)</span>
x-api-key: $ANTHROPIC_API_KEY                   <span class="an">← 헤더: 인증</span>
anthropic-version: 2026-10-21                   <span class="an">← 헤더: API 버전</span>
content-type: application/json

{"model": "claude-opus-5-5", "max_tokens": 1024,     <span class="an">← 본문(JSON)</span>
 "messages": [{"role": "user", "content": "Hello"}]}</pre>
      <ul>
        <li>API: 프로그램이 다른 서비스의 기능을 부르는 약속된 방법</li>
        <li>HTTP: 웹에서 요청과 응답을 주고받는 규칙. 요청은 방법·주소·헤더·본문, 응답은 상태 코드·헤더·본문</li>
        <li>SDK: API를 부르는 코드를 미리 만들어 둔 라이브러리. 인증, 재시도, 스트리밍 처리를 대신 해 줌</li>
      </ul>
      <h4>② 상태 코드</h4>
      <div class="tbl"><table>
        <tr><th>범위</th><th>뜻</th><th>예</th></tr>
        <tr><td>200번대</td><td>성공</td><td>200. 모델 거절(<code>stop_reason: "refusal"</code>)도 200으로 옴</td></tr>
        <tr><td>400번대</td><td>요청 쪽 문제. 그대로 다시 보내면 또 실패</td><td>400 잘못된 요청, 401 인증 실패, 404 없는 모델, 429 요청 한도 초과(기다렸다 재시도)</td></tr>
        <tr><td>500번대</td><td>서버 쪽 문제. 잠시 뒤 재시도</td><td>500, 529 과부하</td></tr>
      </table></div>
      <h4>③ 스트리밍</h4>
      <ul>
        <li>응답을 다 만든 뒤 한 번에 받지 않고, 만들어지는 대로 조각(이벤트)으로 받음. 사용자가 첫 글자를 빨리 봄</li>
        <li>조각을 순서대로 이어 붙여 전체 응답을 만듦. 끝 이벤트가 오기 전에 끊길 수 있으므로 끝까지 받았는지 확인</li>
      </ul>
      <p class="cap">출처: <a href="https://platform.claude.com/docs/ko/api/overview" target="_blank" rel="noopener">API 개요 ↗</a>, <a href="https://platform.claude.com/docs/ko/api/errors" target="_blank" rel="noopener">오류 ↗</a>, <a href="https://platform.claude.com/docs/ko/build-with-claude/streaming" target="_blank" rel="noopener">스트리밍 ↗</a></p>
      <div class="callout">📖 <b>용어 카드</b>
        <ul>
          <li><b>엔드포인트(endpoint)</b>: 특정 기능을 부르는 API 주소</li>
          <li><b>재시도(retry)</b>: 실패한 요청을 다시 보내는 것. 간격을 점점 늘리는 방식을 지수 백오프라고 함</li>
        </ul>
      </div>`},

    {type:"quiz", kind:"CHECK · 확인 문제", h:"확인: 다시 보내도 되는 오류",
     q:`다음 중 같은 요청을 잠시 기다렸다가 다시 보내는 것이 맞는 응답은?`,
     opts:[
       {t:`429 요청 한도 초과`, ok:true},
       {t:`400 잘못된 요청`},
       {t:`401 인증 실패`},
       {t:`404 모델 없음`}
     ],
     explain:{ good:`429는 일시적으로 한도를 넘었다는 뜻이라 기다렸다 다시 보내면 성공할 수 있음. SDK도 자동으로 재시도함.`,
       wrongs:[`<b>B:</b> 요청 내용을 고치지 않으면 다시 실패함.`,
               `<b>C:</b> 키를 고쳐야 하며 재시도로 해결되지 않음.`,
               `<b>D:</b> 모델 이름을 고쳐야 함. 종료된 모델이면 다른 모델로 옮겨야 함.`]},
     hint:`요청 쪽을 고쳐야 하는 오류와 시간이 지나면 풀리는 오류를 구분할 것.`}
  ]},

  /* ================= B4 git, GitHub, CI ================= */
  { id:"b4", ch:"B4", title:"git, GitHub, CI", steps:[
    {type:"concept", kind:"CONCEPT · 개념 설명", h:"코드 공유와 자동 검사",
     html:`<h4>① 용어</h4>
      <div class="tbl"><table>
        <tr><th>용어</th><th>뜻</th></tr>
        <tr><td>git</td><td>파일의 변경 기록을 남기고 되돌리는 도구</td></tr>
        <tr><td>저장소(repository)</td><td>git이 관리하는 프로젝트 폴더와 그 기록 전체</td></tr>
        <tr><td>커밋(commit)</td><td>변경을 한 단위로 기록하는 것. 한번 공개 저장소에 올라간 내용은 기록에 남음</td></tr>
        <tr><td>브랜치(branch)</td><td>원본을 건드리지 않고 따로 작업하는 갈래</td></tr>
        <tr><td>풀 리퀘스트(PR)</td><td>브랜치의 변경을 원본에 합쳐 달라는 요청. 검토와 자동 검사가 이 단계에서 돎</td></tr>
        <tr><td>GitHub</td><td>git 저장소를 온라인에 두고 함께 작업하는 서비스</td></tr>
        <tr><td>CI</td><td>커밋이나 PR마다 테스트와 검사를 자동 실행하는 시스템. GitHub Actions가 대표적</td></tr>
      </table></div>
      <h4>② 시험과 연결되는 지점</h4>
      <ul>
        <li><code>CLAUDE.md</code>, <code>.claude/settings.json</code>, <code>.mcp.json</code>은 커밋해서 팀과 공유</li>
        <li><code>CLAUDE.local.md</code>, <code>.claude/settings.local.json</code>, <code>.env</code>는 개인용이라 <code>.gitignore</code>에 넣어 커밋되지 않게 함</li>
        <li>API 키는 코드에 넣지 않음. CI에서는 저장소 설정의 비밀값(secrets)에 두고 환경 변수로 읽음. 가능하면 저장 비밀값이 필요 없는 워크로드 ID 연동 사용</li>
        <li>다른 사람의 브랜치를 CI에서 실행할 때는 그 브랜치의 설정 파일과 훅이 실행될 수 있음. Claude Code는 <code>--bare</code>로 자동 탐색을 끔</li>
      </ul>
      <p class="cap">출처: <a href="https://code.claude.com/docs/ko/github-actions" target="_blank" rel="noopener">Claude Code GitHub Actions ↗</a>, <a href="https://code.claude.com/docs/ko/memory" target="_blank" rel="noopener">CLAUDE.md와 메모리 ↗</a>, <a href="https://docs.github.com/ko/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets" target="_blank" rel="noopener">GitHub Actions 비밀값 ↗</a></p>`},

    {type:"quiz", kind:"CHECK · 확인 문제", h:"확인: 키를 두는 곳",
     q:`GitHub Actions에서 Claude Code를 실행하려고 함. API 키를 두는 곳으로 맞는 것은?`,
     opts:[
       {t:`저장소 설정의 비밀값(secrets)에 두고 워크플로에서 환경 변수로 읽기`, ok:true},
       {t:`워크플로 파일 안에 키를 직접 적어 커밋하기`},
       {t:`CLAUDE.md에 키를 적어 Claude가 읽게 하기`},
       {t:`.claude/settings.json에 키를 적어 팀과 공유하기`}
     ],
     explain:{ good:`비밀값 저장소는 키를 코드 밖에 두고 실행할 때만 환경 변수로 넘김. 로그에도 가려져 표시됨.`,
       wrongs:[`<b>B:</b> 커밋한 키는 저장소를 볼 수 있는 모두에게 노출되고 기록에 남음.`,
               `<b>C:</b> 키가 모델의 컨텍스트와 저장소에 모두 노출됨.`,
               `<b>D:</b> 커밋되는 공유 설정 파일이라 키가 노출됨.`]},
     hint:`커밋되는 파일인지, 코드 밖에 있는지 따져 볼 것.`}
  ]}
]};
