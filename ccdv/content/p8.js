/* PART 08: 도구와 MCP (D8, 10%) */
window.CCAO.p8 = { id:"p8", lessons:[

  /* ================= CH 1 도구 설계와 응답 다듬기 ================= */
  { id:"d8l1", ch:"CH 1", obj:"8.1", title:"도구 설계와 응답 다듬기", steps:[
    {type:"concept", kind:"PART BRIEFING · 파트 설명", h:"PART 08 · 도구와 MCP",
     html:`<h4>① 다루는 영역</h4>
      <ul>
        <li>단원: D8 도구와 MCP<span class="en">(Tools and MCP)</span></li>
        <li>주제: Claude가 정확히 부르는 도구 만들기, MCP 서버 만들고 연결하기, 기본 도구·직접 만든 도구·스킬·MCP 중 고르기</li>
        <li>출제 비중: 10%. 모의고사 70문항 중 7문항</li>
      </ul>
      <h4>② 챕터 구성</h4>
      <div class="tbl kv"><table>
        <tr><th>챕터</th><th>주제</th><th>시험 가이드 평가 항목</th></tr>
        <tr><td>CH 1</td><td>[[도구 설계와 응답 다듬기|d8l1]]</td><td>도구 설계와 응답 다듬기<span class="en">(Tool Design and Response Shaping)</span></td></tr>
        <tr><td>CH 2</td><td>[[MCP 서버 개발과 통합|d8l2]]</td><td>MCP 서버 개발과 통합<span class="en">(MCP Server Development and Integration)</span></td></tr>
        <tr><td>CH 3</td><td>[[기능 제공 방식 선택|d8l3]]</td><td>기능 제공 방식 선택<span class="en">(Capability Mechanism Selection)</span></td></tr>
      </table></div>
      <h4>③ 출제 형태</h4>
      <ul>
        <li>상황: 도구 정의 JSON, 도구를 잘못 부른 트레이스, MCP 설정 파일, 새 기능의 요구사항</li>
        <li>질문
          <ul>
            <li>동작을 가장 확실하게 바로잡는 수정은?<span class="en">(Which revision most reliably corrects the behavior?)</span></li>
            <li>맞는 전송 방식과 범위는?<span class="en">(Which transport and scope fit?)</span></li>
            <li>어떤 방식으로 제공해야 하나?<span class="en">(Which mechanism BEST fits?)</span></li>
          </ul>
        </li>
        <li>자주 나오는 오답
          <ul>
            <li>도구 문제를 시스템 프롬프트 일반 지시로 해결</li>
            <li>도구 호출 강제로 잘못된 인자 문제 해결</li>
            <li>비슷한 도구를 하나 더 추가</li>
          </ul>
        </li>
      </ul>
      <h4>④ 연계</h4>
      <ul>
        <li>공식 준비 강좌: <a href="https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use" target="_blank" rel="noopener">모듈 2 ↗</a>(도구 스키마), <a href="https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration" target="_blank" rel="noopener">모듈 3 ↗</a>(MCP 서버)</li>
        <li>공식 문서: <a href="https://platform.claude.com/docs/ko/agents-and-tools/tool-use/define-tools" target="_blank" rel="noopener">도구 정의 ↗</a>, <a href="https://www.anthropic.com/research/writing-tools-for-agents" target="_blank" rel="noopener">에이전트용 도구 작성(영어) ↗</a></li>
      </ul>`},

    {type:"concept", kind:"CONCEPT · 개념 설명", h:"도구 정의",
     html:`<h4>① 도구 정의의 구성</h4>
      <pre>{
  "name": "orders_get_status",                          <span class="an">← 서비스 접두어로 구분</span>
  "description": "Looks up the shipping status of one order by its order ID.
    Use it when the customer asks where an order is. The order ID is
    the alphanumeric code on the receipt, such as A7K-20931. It is not
    a customer name or email. If the customer has not given an order ID,
    ask for it instead of calling this tool. Returns status and ETA only.",
  "input_schema": {
    "type": "object",
    "properties": {
      "order_id": {"type": "string",
                   "description": "Order ID such as A7K-20931"}},
    "required": ["order_id"]},
  "input_examples": [{"order_id": "A7K-20931"}]           <span class="an">← 형식이 까다로운 입력의 예시</span>
}</pre>
      <h4>② 도구 정의 원칙</h4>
      <div class="tbl"><table>
        <tr><th>원칙</th><th>내용</th></tr>
        <tr><td>설명을 가장 자세히</td><td>도구 성능에 가장 큰 요소. 하는 일, 쓸 때와 쓰지 않을 때, 매개변수의 뜻, 돌려주지 않는 정보. 도구마다 최소 3~4문장</td></tr>
        <tr><td>입력 예시</td><td>중첩 구조나 형식이 까다로운 입력에는 <code>input_examples</code>로 스키마에 맞는 예시</td></tr>
        <tr><td>관련 동작은 묶기</td><td><code>create_pr</code>, <code>review_pr</code>, <code>merge_pr</code> 대신 <code>action</code> 매개변수가 있는 도구 하나. 도구가 적을수록 고르기 쉬움</td></tr>
        <tr><td>이름 앞에 서비스</td><td><code>github_list_prs</code>, <code>slack_send_message</code>처럼. 도구가 많아질수록 중요</td></tr>
        <tr><td>스키마 검증 보장</td><td><code>strict: true</code>로 도구 이름과 입력이 스키마를 따르도록 보장</td></tr>
      </table></div>
      <ul>
        <li>Claude가 도구를 부를지, 어떤 값으로 부를지는 도구 이름·설명·스키마를 읽고 정함. 도구를 잘못 부르면 이 세 곳부터 고침</li>
        <li>시스템 프롬프트의 일반 지시는 도구에 붙은 설명보다 약함</li>
      </ul>
      <p class="cap">출처: <a href="https://platform.claude.com/docs/ko/agents-and-tools/tool-use/define-tools" target="_blank" rel="noopener">도구 정의 ↗</a>, <a href="https://platform.claude.com/docs/ko/agents-and-tools/tool-use/strict-tool-use" target="_blank" rel="noopener">엄격한 도구 사용 ↗</a></p>
      <div class="callout">📖 <b>용어 카드</b>
        <ul>
          <li><b>스키마(schema)</b>: 입력이나 출력에 들어갈 항목과 값의 종류를 정해 둔 양식. 도구는 JSON Schema 형식 사용</li>
          <li><b>매개변수(parameter)</b>: 도구나 함수에 넘기는 입력값 하나하나</li>
        </ul>
      </div>`},

    {type:"concept", kind:"CONCEPT · 개념 설명", h:"도구 결과, 실행 위치, 승인",
     html:`<h4>① 도구 결과 다듬기</h4>
      <div class="sample bad"><span class="sl">부풀린 결과</span>{"status": 200, "raw": { ...주문 시스템 응답 전체 4,000토큰... }}</div>
      <div class="sample good"><span class="sl">다듬은 결과</span>{"order_id": "A7K-20931", "status": "in_transit", "eta": "2026-12-05"}</div>
      <ul>
        <li>다음 판단에 필요한 필드만. 불필요한 결과는 컨텍스트를 낭비하고 중요한 값을 찾기 어렵게 함</li>
        <li>내부 참조 번호 대신 의미 있고 변하지 않는 식별자</li>
        <li>실패하면 <code>is_error: true</code>와 함께 무엇이 잘못됐고 다음에 무엇을 하면 되는지 적음. 예: "order_id must look like A7K-20931. Ask the customer for it."</li>
        <li>"failed" 같은 일반 오류는 같은 잘못된 호출의 반복을 부름</li>
      </ul>
      <h4>② 실행 위치</h4>
      <div class="tbl"><table>
        <tr><th>구분</th><th>클라이언트 도구</th><th>서버 도구</th></tr>
        <tr><td>실행하는 곳</td><td>내 앱. 결과를 <code>tool_result</code>로 돌려줌</td><td>Anthropic 서버. 예: 웹 검색, 웹 가져오기, 코드 실행</td></tr>
        <tr><td>맞는 경우</td><td>사내 데이터, 내 시스템의 동작</td><td>Anthropic이 제공하는 일반 기능</td></tr>
      </table></div>
      <h4>③ 승인 패턴</h4>
      <ul>
        <li>되돌릴 수 없거나 돈이 나가는 도구: 실행 전에 사람 승인. Agent SDK는 <code>PreToolUse</code> 훅의 <code>ask</code>나 승인 콜백</li>
        <li>읽기 전용 도구: 자동 실행</li>
      </ul>
      <h4>④ 도구 호출 강제</h4>
      <ul>
        <li><code>tool_choice</code>: <code>auto</code>(기본), <code>any</code>, <code>tool</code>(특정 도구 지정), <code>none</code></li>
        <li>과거 <code>any</code>나 특정 도구 지정으로 호출을 강제하던 방식이 Claude Opus 5.5, Sonnet 5.5, Fable 5.2에서는 400 오류로 거절되도록 업데이트됨. Haiku 5.5는 지원</li>
        <li>이 모델들에서 형식을 보장하려면 <code>auto</code>와 엄격한 도구 사용, 또는 구조화된 출력</li>
        <li>호출을 강제해도 모델이 넣는 인자 값은 바뀌지 않음. 잘못된 인자는 설명과 스키마로 고침</li>
      </ul>
      <p class="cap">출처: <a href="https://platform.claude.com/docs/ko/agents-and-tools/tool-use/handle-tool-calls" target="_blank" rel="noopener">도구 호출 처리 ↗</a>, <a href="https://platform.claude.com/docs/ko/build-with-claude/thinking" target="_blank" rel="noopener">사고(강제 도구 사용 제한) ↗</a></p>`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 1: Wrong argument to a lookup tool", ts:"8.1",
     q:`A travel agent has a tool get_booking with one required parameter, booking_ref (string). Its description says "Gets a booking." Traces show the model often passes the traveler's email address, receives a generic "failed" error, and then tells the traveler that no booking exists. Which revision MOST reliably corrects the behavior?`,
     ko:`여행 에이전트에 get_booking 도구가 있고 필수 매개변수는 booking_ref(문자열) 하나임. 도구 설명은 "예약을 가져옴"이 전부임. 트레이스를 보면 모델이 여행자의 이메일 주소를 자주 넣고, 일반적인 "failed" 오류를 받은 뒤 여행자에게 예약이 없다고 말함. 동작을 가장 확실하게 바로잡는 수정은 무엇인가?`,
     opts:[
       {t:`Describe booking_ref's format with an example and say to ask for it if missing; return an error naming that format.`, ko:`booking_ref의 형식과 예시를 설명하고 없으면 물어보라고 적기. 그 형식을 알려 주는 오류 돌려주기`, ok:true},
       {t:`Add a system prompt rule telling the model never to pass email addresses to any tool.`, ko:`어떤 도구에도 이메일 주소를 넣지 말라는 규칙을 시스템 프롬프트에 추가하기`},
       {t:`Force a call to get_booking on every turn so the model cannot answer without looking it up.`, ko:`조회 없이 답하지 못하도록 매 차례 get_booking 호출을 강제하기`},
       {t:`Add a second tool, get_booking_by_email, so that either value returns the traveler's booking.`, ko:`어느 값이든 예약이 조회되도록 get_booking_by_email 도구를 하나 더 추가하기`}
     ],
     explain:{ good:`모델은 도구 설명과 스키마를 읽고 인자를 정함. 예약 번호의 형식과 예시, 없으면 물어보라는 지시를 도구 설명에 넣고, 기대 형식을 알려 주는 오류를 돌려주면 잘못된 호출에서 회복할 수 있음.`,
       wrongs:[`<b>B:</b> 도구에 붙은 설명보다 약한 일반 지시이며, 무엇을 넣어야 하는지는 여전히 알려 주지 않음.`,
               `<b>C:</b> 호출을 강제해도 넣는 값은 바뀌지 않음. 최신 상위 모델에서는 강제 자체가 400 오류임.`,
               `<b>D:</b> 도구 수를 늘리고, 같은 이메일을 쓰는 다른 사람의 예약을 돌려줄 위험이 생김.`]},
     principle:"원칙 ④ 모델이 읽는 곳에 지침",
     hint:`모델이 인자를 정할 때 무엇을 읽는지 생각할 것.`,
     why:{ q:`이 상황에서 정답을 결정하는 근거는 무엇인가?`,
       opts:[ {t:`모델은 도구 설명과 스키마를 보고 인자를 고르므로 그곳의 정보가 부족하면 잘못된 값을 넣기 때문임`, ok:true},
              {t:`도구 설명은 길수록 비용이 줄어들기 때문임`},
              {t:`도구는 하나의 매개변수만 가질 수 있기 때문임`},
              {t:`시스템 프롬프트는 도구 사용에 영향을 주지 못하기 때문임`} ],
       explain:`잘못된 인자의 원인은 모델이 읽는 도구 정의에 있음. 고칠 위치도 그곳임.` }},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 2: Bloated tool results", ts:"8.1",
     q:`A CRM agent's search_accounts tool returns the full raw API response for each match, about 3,000 tokens per account with dozens of internal fields. After a few searches, the agent loses track of the user's request and costs have tripled. The agent only needs the account ID, name, owner, and renewal date to continue. What is the MOST appropriate change?`,
     ko:`CRM 에이전트의 search_accounts 도구가 일치하는 계정마다 원본 API 응답 전체를 돌려줌. 계정당 약 3,000토큰이고 내부 필드가 수십 개임. 검색을 몇 번 하면 에이전트가 사용자의 요청을 놓치고 비용은 세 배가 됨. 에이전트가 다음 단계로 가는 데 필요한 것은 계정 ID, 이름, 담당자, 갱신일뿐임. 가장 적절한 변경은 무엇인가?`,
     opts:[
       {t:`Shape the tool result to return only the ID, name, owner, and renewal date for each match.`, ko:`도구 결과가 일치하는 계정마다 ID, 이름, 담당자, 갱신일만 돌려주도록 다듬기`, ok:true},
       {t:`Switch to a model with a larger context window so that the raw results still fit.`, ko:`원본 결과가 그대로 들어가도록 컨텍스트 윈도우가 더 큰 모델로 바꾸기`},
       {t:`Ask the model in the system prompt to ignore fields it does not need.`, ko:`필요 없는 필드는 무시하라고 시스템 프롬프트로 요청하기`},
       {t:`Cache the raw results with prompt caching so that repeated searches cost less.`, ko:`반복 검색 비용이 줄도록 원본 결과를 프롬프트 캐싱으로 저장하기`}
     ],
     explain:{ good:`도구 결과는 모델이 다음 판단에 필요한 정보만 담아야 함. 필요한 네 필드만 돌려주면 컨텍스트가 가벼워져 요청을 놓치지 않고 비용도 줄어듦.`,
       wrongs:[`<b>B:</b> 필요 없는 토큰을 계속 넣는 구조는 그대로이고 비용은 더 들어감.`,
               `<b>C:</b> 무시하라고 해도 토큰은 이미 컨텍스트에 들어가 비용과 혼란을 만듦.`,
               `<b>D:</b> 검색마다 결과가 달라 캐시가 거의 맞지 않고, 컨텍스트 과부하도 그대로임.`]},
     principle:"원칙 ④ 모델이 읽는 곳에 지침",
     hint:`모델이 다음 단계에 실제로 쓰는 정보가 무엇인지 확인할 것.`}
  ]},

  /* ================= CH 2 MCP 서버 개발과 통합 ================= */
  { id:"d8l2", ch:"CH 2", obj:"8.2", title:"MCP 서버 개발과 통합", steps:[
    {type:"concept", kind:"CONCEPT · 개념 설명", h:"MCP 서버의 구성",
     html:`<h4>① MCP 구조</h4>
      <div class="fig"><b>MCP 연결 구조</b><br>
호스트(Claude Code, Claude 앱, 내 앱)&nbsp;&nbsp;<span class="an">← 사용자가 쓰는 프로그램</span><br>
&nbsp;└─ MCP 클라이언트&nbsp;&nbsp;<span class="an">← 서버 하나와 연결을 맡는 부분</span><br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└─ MCP 서버&nbsp;&nbsp;<span class="an">← 외부 시스템의 도구·자료·프롬프트를 제공</span>
      </div>
      <h4>② 서버가 제공하는 세 가지</h4>
      <div class="tbl"><table>
        <tr><th>요소</th><th>누가 쓰기로 정하나</th><th>예</th></tr>
        <tr><td>도구<span class="en">(tools)</span></td><td>모델이 판단해서 호출</td><td>이슈 만들기, 데이터 조회</td></tr>
        <tr><td>리소스<span class="en">(resources)</span></td><td>호스트 앱이 골라서 첨부</td><td>파일 내용, git 기록, 데이터베이스 스키마</td></tr>
        <tr><td>프롬프트<span class="en">(prompts)</span></td><td>사용자가 골라서 실행</td><td>슬래시 명령, 메뉴의 미리 만든 요청</td></tr>
      </table></div>
      <h4>③ 전송 방식</h4>
      <div class="tbl"><table>
        <tr><th>구분</th><th>stdio</th><th>HTTP(Streamable HTTP)</th></tr>
        <tr><td>실행 위치</td><td>호스트와 같은 컴퓨터의 프로세스</td><td>원격 서버</td></tr>
        <tr><td>맞는 경우</td><td>개인 도구, 로컬 파일·명령에 접근</td><td>팀이나 여러 클라이언트가 함께 쓰는 서버, 클라우드 서비스</td></tr>
        <tr><td>인증</td><td>환경 변수에서 자격 증명을 읽음</td><td>OAuth 같은 HTTP 인증</td></tr>
      </table></div>
      <p class="cap">출처: <a href="https://modelcontextprotocol.io/specification/2026-07-28/server/index" target="_blank" rel="noopener">MCP 서버 기능(영어) ↗</a>, <a href="https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/index" target="_blank" rel="noopener">MCP 전송 방식(영어) ↗</a></p>
      <div class="callout">📖 <b>용어 카드</b>
        <ul>
          <li><b>프로세스(process)</b>: 컴퓨터에서 실행 중인 프로그램 하나</li>
          <li><b>OAuth</b>: 비밀번호를 넘기지 않고 다른 서비스에 접근 권한을 위임하는 표준 인증 방식</li>
          <li><b>환경 변수(environment variable)</b>: 프로그램을 실행할 때 밖에서 넘겨주는 설정값. 키 같은 비밀값을 코드 밖에 둘 때 씀</li>
        </ul>
      </div>`},

    {type:"concept", kind:"CONCEPT · 개념 설명", h:"MCP 서버 연결과 범위",
     html:`<h4>① Claude Code의 MCP 범위</h4>
      <div class="tbl"><table>
        <tr><th>범위</th><th>적용되는 곳</th><th>팀과 공유</th><th>저장 위치</th></tr>
        <tr><td>로컬<span class="en">(local, 기본값)</span></td><td>지금 프로젝트만</td><td>안 함</td><td><code>~/.claude.json</code></td></tr>
        <tr><td>프로젝트<span class="en">(project)</span></td><td>지금 프로젝트만</td><td>함. git에 올림</td><td>프로젝트 루트의 <code>.mcp.json</code></td></tr>
        <tr><td>사용자<span class="en">(user)</span></td><td>내 모든 프로젝트</td><td>안 함</td><td><code>~/.claude.json</code></td></tr>
      </table></div>
      <pre>claude mcp add --transport http issues https://mcp.example.com/mcp      <span class="an">← 원격 HTTP 서버</span>
claude mcp add --transport stdio --scope project db -- npx db-mcp-server   <span class="an">← 로컬 stdio 서버, 팀 공유</span></pre>
      <ul>
        <li>같은 이름의 서버가 여러 범위에 있으면 로컬 → 프로젝트 → 사용자 → 플러그인 순으로 우선. 항목 전체를 그 범위의 것으로 씀</li>
        <li><code>.mcp.json</code>에 키를 직접 적지 않음. <code>&#36;{API_KEY}</code>처럼 환경 변수를 참조</li>
      </ul>
      <h4>② 다른 곳에서 연결할 때</h4>
      <div class="tbl"><table>
        <tr><th>연결 위치</th><th>방법</th><th>제한</th></tr>
        <tr><td>Messages API</td><td>MCP 커넥터: 요청의 <code>mcp_servers</code>에 서버 URL과 인증 정보</td><td>공개 HTTP 서버만. 로컬 stdio 불가. 도구 호출만 지원. 베타</td></tr>
        <tr><td>Agent SDK</td><td><code>mcp_servers</code> 옵션</td><td>stdio와 HTTP 모두</td></tr>
        <tr><td>Claude Managed Agents</td><td>에이전트 정의의 MCP 서버</td><td>관리형 실행 환경에서 접근 가능한 서버</td></tr>
      </table></div>
      <h4>③ 서버를 만들 때 확인할 것</h4>
      <ul>
        <li>도구 이름과 설명: [[도구 정의 원칙|d8l1#1]]과 같은 기준</li>
        <li>도구 목록은 순서를 일정하게 돌려줌. 클라이언트 캐시와 프롬프트 캐시가 잘 맞음</li>
        <li>서버가 접근하는 시스템의 권한은 필요한 범위만</li>
      </ul>
      <p class="cap">출처: <a href="https://code.claude.com/docs/ko/mcp" target="_blank" rel="noopener">Claude Code MCP ↗</a>, <a href="https://platform.claude.com/docs/ko/agents-and-tools/mcp-connector" target="_blank" rel="noopener">MCP 커넥터 ↗</a></p>`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 1: Sharing a team server", ts:"8.2",
     q:`A team builds an MCP server for their internal ticket system. Every developer on the repository should get it automatically when they clone the project, and the server needs each developer's personal API token. Where and how should the team configure it in Claude Code?`,
     ko:`팀이 사내 티켓 시스템용 MCP 서버를 만듦. 저장소의 모든 개발자가 프로젝트를 내려받으면 자동으로 이 서버를 쓸 수 있어야 하고, 서버에는 개발자마다 개인 API 토큰이 필요함. Claude Code에서 어디에 어떻게 설정해야 하는가?`,
     opts:[
       {t:`Add it at project scope in .mcp.json, referencing the token through an environment variable.`, ko:`.mcp.json에 프로젝트 범위로 추가하고 토큰은 환경 변수로 참조하기`, ok:true},
       {t:`Add it at user scope on each laptop, pasting the token directly into the command.`, ko:`노트북마다 사용자 범위로 추가하고 명령에 토큰을 직접 붙여 넣기`},
       {t:`Add it at project scope in .mcp.json with one shared token written into the file.`, ko:`공유 토큰 하나를 파일에 적어 .mcp.json에 프로젝트 범위로 추가하기`},
       {t:`Add it at local scope once on the team lead's laptop so that others inherit it.`, ko:`다른 사람이 물려받도록 팀장 노트북에 로컬 범위로 한 번 추가하기`}
     ],
     explain:{ good:`팀 전체가 저장소와 함께 받아야 하는 서버는 프로젝트 범위의 .mcp.json에 두고 git에 올림. 개인 토큰은 파일에 적지 않고 환경 변수로 참조해야 키가 저장소에 남지 않음.`,
       wrongs:[`<b>B:</b> 사용자 범위는 공유되지 않아 각자 수동 설정이 필요하고, 토큰이 명령 기록에 남음.`,
               `<b>C:</b> 저장소에 비밀값이 올라가고, 개인 토큰이라는 요구에도 맞지 않음.`,
               `<b>D:</b> 로컬 범위는 그 사람의 그 프로젝트에만 적용되고 공유되지 않음.`]},
     principle:"원칙 ⑥ 최소 권한과 신뢰 경계",
     hint:`범위마다 공유 여부와 저장 위치를 떠올릴 것.`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 2: Local server from the API", ts:"8.2",
     q:`A developer wrote a stdio MCP server that reads files on their laptop. It works in Claude Code. They now try to use it from a backend service through the Messages API MCP connector by passing the server's launch command in mcp_servers, and the request fails. What is the MOST appropriate path?`,
     ko:`개발자가 노트북의 파일을 읽는 stdio MCP 서버를 만들었고 Claude Code에서는 잘 동작함. 이제 백엔드 서비스에서 Messages API MCP 커넥터로 쓰려고 mcp_servers에 서버 실행 명령을 넣었더니 요청이 실패함. 가장 적절한 방법은 무엇인가?`,
     opts:[
       {t:`Deploy the server as a remote HTTP server, or connect it from your own MCP client and pass its tools to the API.`, ko:`서버를 원격 HTTP 서버로 배포하거나, 내 MCP 클라이언트로 연결해 도구를 API에 넘기기`, ok:true},
       {t:`Add the MCP beta header so that the connector can launch local stdio commands.`, ko:`커넥터가 로컬 stdio 명령을 실행할 수 있도록 MCP 베타 헤더 추가하기`},
       {t:`Expose the server's resources and prompts instead, because the connector only reads resources.`, ko:`커넥터는 리소스만 읽으므로 서버의 리소스와 프롬프트를 대신 공개하기`},
       {t:`Copy the server's code into the system prompt so that the model can run it.`, ko:`모델이 실행할 수 있도록 서버 코드를 시스템 프롬프트에 복사하기`}
     ],
     explain:{ good:`Messages API의 MCP 커넥터는 공개 HTTP 서버만 연결하고 로컬 stdio 서버는 직접 연결하지 못함. 서버를 HTTP로 배포하거나, 내 코드에서 MCP 클라이언트로 서버에 붙어 도구를 API 요청에 전달해야 함.`,
       wrongs:[`<b>B:</b> 베타 헤더는 커넥터를 켜는 것이며 stdio 연결을 허용하지 않음.`,
               `<b>C:</b> 커넥터가 지원하는 것은 도구 호출뿐임.`,
               `<b>D:</b> 프롬프트에 넣은 코드는 실행되지 않음.`]},
     principle:"원칙 ② 문서화된 API 의미",
     hint:`MCP 커넥터가 연결할 수 있는 서버의 조건을 확인할 것.`}
  ]},

  /* ================= CH 3 기능 제공 방식 선택 ================= */
  { id:"d8l3", ch:"CH 3", obj:"8.3", title:"기능 제공 방식 선택", steps:[
    {type:"concept", kind:"CONCEPT · 개념 설명", h:"기본 도구, 직접 만든 도구, 스킬, MCP",
     html:`<h4>① 네 가지 방식</h4>
      <div class="tbl"><table>
        <tr><th>방식</th><th>기능이 있는 곳</th><th>관리 주체</th><th>Claude가 찾고 쓰는 방법</th></tr>
        <tr><td>기본 도구<span class="en">(built-in tools)</span></td><td>Anthropic 서버 도구(웹 검색, 코드 실행), Claude Code 기본 도구(Read, Edit, Bash)</td><td>Anthropic</td><td>요청에 켜면 도구 목록에 나타남</td></tr>
        <tr><td>직접 만든 도구<span class="en">(custom tools)</span></td><td>내 앱의 함수</td><td>앱 개발팀</td><td>요청의 <code>tools</code>에 넣은 정의를 읽고 호출. 실행은 내 앱</td></tr>
        <tr><td>스킬<span class="en">(Skills)</span></td><td><code>SKILL.md</code>와 스크립트·참고 파일이 든 폴더</td><td>절차를 아는 팀</td><td>이름과 설명만 먼저 읽고, 요청이 설명과 맞을 때 본문을 불러옴</td></tr>
        <tr><td>MCP 서버</td><td>외부 시스템 옆의 별도 서버</td><td>그 시스템을 운영하는 팀</td><td>클라이언트가 서버의 도구 목록을 받아 모델에 전달</td></tr>
      </table></div>
      <h4>② 고르는 기준</h4>
      <div class="tbl"><table>
        <tr><th>상황</th><th>맞는 방식</th></tr>
        <tr><td>웹 검색이나 계산처럼 일반 기능</td><td>기본 도구</td></tr>
        <tr><td>이 앱에서만 쓰는 동작. 예: 우리 주문 DB 조회</td><td>직접 만든 도구</td></tr>
        <tr><td>여러 단계의 작업 방법이나 회사 양식처럼 절차와 지식</td><td>스킬</td></tr>
        <tr><td>여러 앱과 클라이언트가 같은 외부 시스템에 연결</td><td>MCP 서버</td></tr>
      </table></div>
      <ul>
        <li>스킬은 필요할 때만 본문을 불러와 평소 컨텍스트를 적게 씀. 같은 SKILL.md 형식을 Claude Code, Claude 앱, API에서 쓰지만 자동으로 동기화되지 않아 쓰는 곳마다 따로 올림</li>
        <li>MCP 서버는 한 번 만들면 Claude Code, Claude 앱, Agent SDK 등 여러 클라이언트에서 재사용</li>
        <li>같은 기능을 두 방식으로 중복 제공하면 Claude가 무엇을 쓸지 헷갈림</li>
      </ul>
      <p class="cap">출처: <a href="https://platform.claude.com/docs/ko/agents-and-tools/agent-skills/overview" target="_blank" rel="noopener">에이전트 스킬 ↗</a>, <a href="https://platform.claude.com/docs/ko/agents-and-tools/tool-use/overview" target="_blank" rel="noopener">도구 사용 ↗</a></p>`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 1: Company report procedure", ts:"8.3",
     q:`A consultancy wants Claude to produce client status reports in a fixed format: pull numbers from a provided spreadsheet, apply the firm's risk rubric, and fill a branded template. The procedure must be reusable in Claude Code and in the API, and should not occupy context when no report is being written. Which mechanism BEST fits?`,
     ko:`컨설팅사는 Claude가 정해진 형식의 고객 현황 보고서를 만들길 원함. 제공된 스프레드시트에서 수치를 가져오고, 회사의 위험 평가 기준을 적용하고, 브랜드 양식을 채우는 절차임. 이 절차는 Claude Code와 API에서 재사용할 수 있어야 하고, 보고서를 쓰지 않을 때는 컨텍스트를 차지하지 않아야 함. 가장 적합한 방식은 무엇인가?`,
     opts:[
       {t:`A Skill containing the procedure, the rubric, and the template, loaded when a report is requested.`, ko:`절차, 평가 기준, 양식을 담고 보고서 요청이 있을 때 불러오는 스킬`, ok:true},
       {t:`An MCP server with one tool per report section that returns the expected wording.`, ko:`보고서 항목마다 예상 문구를 돌려주는 도구가 하나씩 있는 MCP 서버`},
       {t:`A long system prompt that includes the procedure, the rubric, and the template.`, ko:`절차, 평가 기준, 양식을 모두 담은 긴 시스템 프롬프트`},
       {t:`A custom tool named write_report whose description lists every formatting rule.`, ko:`모든 서식 규칙을 설명에 나열한 write_report라는 직접 만든 도구`}
     ],
     explain:{ good:`여러 단계의 절차와 회사 양식은 스킬이 맞음. 평소에는 이름과 설명만 컨텍스트에 있고 보고서 요청 때 본문을 불러오며, Claude Code와 API에서 같은 스킬을 쓸 수 있음.`,
       wrongs:[`<b>B:</b> MCP는 외부 시스템 연결용임. 글쓰기 절차를 도구 호출로 나누면 구조만 복잡해짐.`,
               `<b>C:</b> 보고서를 쓰지 않을 때도 매 요청 컨텍스트를 차지함.`,
               `<b>D:</b> 도구 설명은 도구 호출을 위한 것이며, 절차 전체와 참고 파일을 담기에 맞지 않음.`]},
     principle:"원칙 ④ 모델이 읽는 곳에 지침",
     hint:`이것이 외부 시스템과의 연결인지, 작업 절차인지 구분할 것.`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 2: One system, many clients", ts:"8.3",
     q:`A platform team owns the company's inventory system. Developers want to query and update inventory from Claude Code, a customer-facing support app built on the Agent SDK, and analysts' Claude desktop app. The platform team wants to maintain one integration and control authentication centrally. Which mechanism BEST fits?`,
     ko:`플랫폼 팀이 회사 재고 시스템을 관리함. 개발자들은 Claude Code, Agent SDK로 만든 고객 지원 앱, 분석가의 Claude 데스크톱 앱에서 재고를 조회하고 수정하고 싶어 함. 플랫폼 팀은 연결 하나만 관리하고 인증을 한곳에서 통제하길 원함. 가장 적합한 방식은 무엇인가?`,
     opts:[
       {t:`A remote MCP server, owned by the platform team, with OAuth authentication.`, ko:`플랫폼 팀이 관리하고 OAuth 인증을 쓰는 원격 MCP 서버`, ok:true},
       {t:`A custom tool defined separately inside each of the three applications.`, ko:`세 애플리케이션 안에 각각 따로 정의한 직접 만든 도구`},
       {t:`A Skill that documents the inventory API so Claude can write HTTP calls itself.`, ko:`Claude가 HTTP 호출을 직접 작성하도록 재고 API를 설명한 스킬`},
       {t:`The built-in web fetch tool pointed at the inventory system's internal URL.`, ko:`재고 시스템의 내부 URL을 가리키는 기본 웹 가져오기 도구`}
     ],
     explain:{ good:`여러 클라이언트가 같은 외부 시스템에 연결하고, 시스템 담당 팀이 연결과 인증을 한곳에서 관리하려면 원격 MCP 서버가 맞음. 한 번 만든 서버를 세 클라이언트가 모두 씀.`,
       wrongs:[`<b>B:</b> 같은 연결을 세 번 만들고 관리해야 하며 인증 통제도 흩어짐.`,
               `<b>C:</b> 인증과 수정 권한 통제가 모델이 작성하는 호출에 맡겨짐.`,
               `<b>D:</b> Anthropic 서버에서 실행되는 도구라 사내 내부 URL에 접근할 수 없고, 수정 동작도 맞지 않음.`]},
     principle:"원칙 ⑥ 최소 권한과 신뢰 경계",
     hint:`누가 연결을 관리하고, 몇 개의 클라이언트가 쓰는지 확인할 것.`}
  ]},

  /* ================= D8 미니테스트 ================= */
  { id:"d8test", type:"test", title:"D8 미니테스트 · 6문항", questions:[

    { ts:"8.1", lvl:"기초",
      q:`An agent has eleven separate tools for one project-management service: create_task, update_task, close_task, list_tasks, and so on. Traces show frequent selection of the wrong tool. What change does Anthropic's tool guidance recommend FIRST?`,
      ko:`에이전트에 한 프로젝트 관리 서비스를 위한 도구가 11개 따로 있음. create_task, update_task, close_task, list_tasks 등임. 트레이스를 보면 잘못된 도구를 자주 고름. Anthropic의 도구 지침이 먼저 권하는 변경은 무엇인가?`,
      opts:[
        {t:`Consolidate related operations into fewer tools with an action parameter and clear, namespaced names.`, ko:`관련 동작을 action 매개변수가 있는 더 적은 도구로 묶고 서비스 접두어가 붙은 분명한 이름 쓰기`, ok:true},
        {t:`Add a twelfth tool called choose_tool that tells the model which tool to call.`, ko:`어떤 도구를 부를지 알려 주는 choose_tool이라는 12번째 도구 추가하기`},
        {t:`Shorten every tool description to one sentence so the list is easier to scan.`, ko:`목록을 훑기 쉽도록 모든 도구 설명을 한 문장으로 줄이기`},
        {t:`Force the model to call list_tasks before any other tool on every turn.`, ko:`매 차례 다른 도구보다 먼저 list_tasks를 부르도록 강제하기`}
      ],
      explain:{ good:`도구 지침은 관련 동작을 더 적은 도구로 묶고 서비스 접두어로 이름을 구분하라고 권함. 도구가 적고 이름이 분명할수록 선택이 헷갈리지 않음.`,
        wrongs:[`<b>B:</b> 도구를 하나 더 늘려 선택 문제를 키움.`,
                `<b>C:</b> 설명은 도구 성능의 가장 큰 요소임. 줄이면 선택이 더 어려워짐.`,
                `<b>D:</b> 강제 호출은 잘못된 선택의 원인을 고치지 못하고, 최신 상위 모델에서는 거절됨.`]},
      principle:"원칙 ④ 모델이 읽는 곳에 지침" },

    { ts:"8.1", lvl:"실전",
      q:`An agent's refund tool can move money. The product team wants Claude to propose refunds freely, but no refund may execute unless a support lead approves it in the dashboard. Which design MOST reliably meets this requirement?`,
      ko:`에이전트의 환불 도구는 실제로 돈을 이동시킴. 제품팀은 Claude가 환불을 자유롭게 제안하길 원하지만, 지원 팀장이 대시보드에서 승인하기 전에는 어떤 환불도 실행되면 안 됨. 이 요구를 가장 확실하게 충족하는 설계는 무엇인가?`,
      opts:[
        {t:`Have the harness hold refund calls and run them only after the dashboard records approval.`, ko:`실행 구조가 환불 호출을 보류하고 대시보드에 승인이 기록된 뒤에만 실행하기`, ok:true},
        {t:`Add "only refund after approval" to the refund tool's description.`, ko:`환불 도구 설명에 "승인 뒤에만 환불할 것" 추가하기`},
        {t:`Ask Claude to confirm with the customer before calling the refund tool.`, ko:`환불 도구를 부르기 전에 고객에게 확인받으라고 Claude에게 요청하기`},
        {t:`Lower the refund limit in the tool schema to a small maximum amount.`, ko:`도구 스키마의 환불 한도를 작은 금액으로 낮추기`}
      ],
      explain:{ good:`돈이 나가는 동작은 모델의 판단과 관계없이 승인 없이는 실행되지 않아야 함. 실행 구조가 호출을 붙잡아 두고 승인 기록이 있을 때만 실행하는 것이 승인 패턴임.`,
        wrongs:[`<b>B:</b> 설명은 모델이 따를 가능성을 높일 뿐 실행을 막지 못함.`,
                `<b>C:</b> 승인 주체는 지원 팀장이며, 고객 확인은 요구사항과 다름.`,
                `<b>D:</b> 작은 금액이라도 승인 없이 실행됨.`]},
      principle:"원칙 ① 결정적 통제" },

    { ts:"8.1", lvl:"실전",
      q:`A team migrates an extraction step to Claude Opus 5.5. The old code used tool_choice {"type": "tool", "name": "record_invoice"} to guarantee a JSON object, and now every request fails with a 400 error. The team still needs schema-valid output. What should they do?`,
      ko:`팀이 추출 단계를 Claude Opus 5.5로 옮김. 예전 코드는 JSON 객체를 보장하려고 tool_choice {"type": "tool", "name": "record_invoice"}를 썼는데, 이제 모든 요청이 400 오류로 실패함. 팀은 여전히 스키마에 맞는 출력이 필요함. 어떻게 해야 하는가?`,
      opts:[
        {t:`Use tool_choice auto with strict tool use, or switch to structured outputs with a JSON schema.`, ko:`tool_choice auto와 엄격한 도구 사용을 쓰거나, JSON 스키마를 쓰는 구조화된 출력으로 바꾸기`, ok:true},
        {t:`Retry the request with exponential backoff until the forced call succeeds.`, ko:`강제 호출이 성공할 때까지 지수 백오프로 요청 재시도하기`},
        {t:`Prefill the assistant turn with an opening brace so the reply starts as JSON.`, ko:`답이 JSON으로 시작하도록 assistant 차례를 여는 중괄호로 미리 채우기`},
        {t:`Switch tool_choice to {"type": "any"}, which is allowed when only one tool is defined.`, ko:`도구가 하나만 정의되면 허용되는 {"type": "any"}로 tool_choice 바꾸기`}
      ],
      explain:{ good:`Opus 5.5는 any와 특정 도구 지정 같은 강제 도구 사용을 모든 요청에서 400으로 거절함. 형식 보장은 auto와 엄격한 도구 사용, 또는 구조화된 출력으로 함.`,
        wrongs:[`<b>B:</b> 요청 형식 오류라 재시도해도 같음.`,
                `<b>C:</b> 최신 모델은 마지막 assistant 차례 프리필도 400으로 거절함.`,
                `<b>D:</b> any도 강제 도구 사용이라 같은 오류가 남.`]},
      principle:"원칙 ② 문서화된 API 의미" },

    { ts:"8.2", lvl:"기초",
      q:`Which MCP server primitive is designed to be invoked by the model when it decides an action is needed, such as creating a ticket?`,
      ko:`티켓 만들기처럼 동작이 필요하다고 모델이 판단할 때 호출하도록 설계된 MCP 서버 요소는 무엇인가?`,
      opts:[
        {t:`Tools, which are model-controlled functions that perform actions.`, ko:`동작을 수행하는, 모델이 제어하는 함수인 도구`, ok:true},
        {t:`Resources, which the host application attaches as context.`, ko:`호스트 앱이 컨텍스트로 첨부하는 리소스`},
        {t:`Prompts, which the user selects as reusable templates.`, ko:`사용자가 재사용 템플릿으로 고르는 프롬프트`},
        {t:`Transports, which decide when the model may run an action.`, ko:`모델이 언제 동작을 실행할지 정하는 전송 방식`}
      ],
      explain:{ good:`MCP에서 도구는 모델이 판단해 호출하는 동작임. 리소스는 앱이 골라 첨부하는 자료, 프롬프트는 사용자가 고르는 템플릿임.`,
        wrongs:[`<b>B:</b> 리소스는 앱이 고르는 맥락 자료임.`,
                `<b>C:</b> 프롬프트는 사용자가 선택해 실행함.`,
                `<b>D:</b> 전송 방식은 클라이언트와 서버의 통신 방법이며 서버가 제공하는 요소가 아님.`]},
      principle:"원칙 ② 문서화된 API 의미" },

    { ts:"8.2", lvl:"실전",
      q:`A developer adds a personal experimental MCP server with claude mcp add and no scope flag. A teammate pulls the repository and does not see the server. The developer expected teammates to get it. What explains this, and what is the fix?`,
      ko:`개발자가 범위 옵션 없이 claude mcp add로 개인 실험용 MCP 서버를 추가함. 동료가 저장소를 받았는데 서버가 보이지 않음. 개발자는 동료도 받을 것으로 기대했음. 원인과 해결책은 무엇인가?`,
      opts:[
        {t:`The default local scope is private; re-add it with --scope project so it is saved to .mcp.json.`, ko:`기본값인 로컬 범위는 비공개임. --scope project로 다시 추가해 .mcp.json에 저장하기`, ok:true},
        {t:`MCP servers are never shared; each teammate must write their own server code.`, ko:`MCP 서버는 공유되지 않음. 동료마다 서버 코드를 직접 작성해야 함`},
        {t:`The teammate must restart their computer to load servers from the repository.`, ko:`동료가 저장소의 서버를 불러오려면 컴퓨터를 다시 시작해야 함`},
        {t:`The default user scope only works on macOS; the teammate must switch operating systems.`, ko:`기본값인 사용자 범위는 macOS에서만 동작함. 동료가 운영체제를 바꿔야 함`}
      ],
      explain:{ good:`범위를 지정하지 않으면 로컬 범위로 저장되며, 이는 그 사람의 그 프로젝트에만 적용되고 공유되지 않음. 팀과 공유하려면 프로젝트 범위로 추가해 .mcp.json을 git에 올려야 함.`,
        wrongs:[`<b>B:</b> 프로젝트 범위로 공유할 수 있음.`,
                `<b>C:</b> 재시작과 관계없이 설정이 저장소에 없음.`,
                `<b>D:</b> 기본값은 사용자 범위가 아니라 로컬 범위이며 운영체제와 관계없음.`]},
      principle:"원칙 ③ 원인 층 찾기" },

    { ts:"8.3", lvl:"실전", multi:2,
      q:`A team is deciding how to give Claude two new capabilities: (1) calculating statistics on CSV files that users upload, and (2) looking up live order status in the company's private order database. Which TWO choices BEST fit? (Select TWO.)`,
      ko:`팀이 Claude에게 새 기능 두 가지를 주는 방법을 정하고 있음. (1) 사용자가 올린 CSV 파일의 통계 계산, (2) 회사의 비공개 주문 데이터베이스에서 실시간 주문 상태 조회. 가장 적합한 선택 두 가지는 무엇인가? (두 개 선택)`,
      opts:[
        {t:`Use the built-in code execution tool for the CSV statistics.`, ko:`CSV 통계에는 기본 코드 실행 도구 쓰기`, ok:true},
        {t:`Use a custom tool that queries the order database from the team's backend.`, ko:`팀 백엔드에서 주문 데이터베이스를 조회하는 직접 만든 도구 쓰기`, ok:true},
        {t:`Use the built-in web search tool to find the order status.`, ko:`주문 상태를 찾는 데 기본 웹 검색 도구 쓰기`},
        {t:`Write a Skill that asks Claude to estimate statistics by reading the CSV text.`, ko:`CSV 글을 읽고 통계를 추정하라고 지시하는 스킬 작성하기`},
        {t:`Paste the whole order database into the system prompt once a day.`, ko:`하루 한 번 주문 데이터베이스 전체를 시스템 프롬프트에 붙여 넣기`}
      ],
      explain:{ good:`일반적인 계산은 기본 코드 실행 도구가 정확한 결과를 줌. 비공개 데이터베이스 조회는 그 데이터에 접근할 수 있는 앱의 백엔드에서 실행하는 직접 만든 도구가 맞음.`,
        wrongs:[`<b>C:</b> 웹 검색은 공개 웹을 찾음. 비공개 데이터베이스에 접근할 수 없음.`,
                `<b>D:</b> 글을 읽고 숫자를 추정하면 계산 오류가 생김. 계산은 코드로 실행해야 함.`,
                `<b>E:</b> 실시간 상태가 아니고, 컨텍스트와 비용을 크게 낭비함.`]},
      principle:"원칙 ④ 모델이 읽는 곳에 지침" }
  ]}
]};
