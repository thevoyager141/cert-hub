/* PART 06: 프롬프트·컨텍스트 엔지니어링 (D6, 15%) */
window.CCAO.p6 = { id:"p6", lessons:[

  /* ================= CH 1 긴 세션의 컨텍스트 관리 ================= */
  { id:"d6l1", ch:"CH 1", obj:"6.1", title:"긴 세션의 컨텍스트 관리", steps:[
    {type:"concept", kind:"PART BRIEFING · 파트 설명", h:"PART 06 · 프롬프트·컨텍스트 엔지니어링",
     html:`<h4>① 다루는 영역</h4>
      <ul>
        <li>단원: D6 프롬프트·컨텍스트 엔지니어링<span class="en">(Prompt and Context Engineering)</span></li>
        <li>주제: 긴 세션에서 컨텍스트 관리, 평가로 드러난 프롬프트 문제 고치기, 출력 형식 보장과 방어적 파싱, 문서에 근거한 답과 출처</li>
        <li>출제 비중: 15%. 모의고사 70문항 중 10문항</li>
      </ul>
      <h4>② 챕터 구성</h4>
      <div class="tbl kv"><table>
        <tr><th>챕터</th><th>주제</th><th>시험 가이드 평가 항목</th></tr>
        <tr><td>CH 1</td><td>[[긴 세션의 컨텍스트 관리|d6l1]]</td><td>긴 세션의 컨텍스트 관리<span class="en">(Context Management for Long-Running Sessions)</span></td></tr>
        <tr><td>CH 2</td><td>[[프롬프트 수정|d6l2]]</td><td>프롬프트 수정<span class="en">(Prompt Revision)</span></td></tr>
        <tr><td>CH 3</td><td>[[구조화된 출력과 방어적 파싱|d6l3]]</td><td>구조화된 출력과 방어적 파싱<span class="en">(Structured Output and Defensive Parsing)</span></td></tr>
        <tr><td>CH 4</td><td>[[근거 기반 답변과 출처 인용|d6l4]]</td><td>근거 기반 답변과 출처 인용<span class="en">(Grounding and Source Citation)</span></td></tr>
      </table></div>
      <h4>③ 출제 형태</h4>
      <ul>
        <li>상황: 오래 실행되는 에이전트의 증상, 평가에서 실패한 프롬프트, 파싱 오류 로그, 문서 질의응답 요구사항</li>
        <li>질문
          <ul>
            <li>원래 동작을 되찾는 기법은?<span class="en">(Which technique restores the intended behavior?)</span></li>
            <li>차이를 좁히고 유지하는 수정은?<span class="en">(Which revision closes the gap and keeps it closed?)</span></li>
            <li>하위 코드를 보호하는 방법은?<span class="en">(How should the developer protect downstream code?)</span></li>
          </ul>
        </li>
        <li>자주 나오는 오답
          <ul>
            <li>컨텍스트 윈도우가 더 큰 모델로 교체</li>
            <li>같은 지시를 더 강하게 반복</li>
            <li>구조화된 출력을 쓰니 검증을 생략</li>
          </ul>
        </li>
      </ul>
      <h4>④ 연계</h4>
      <ul>
        <li>공식 준비 강좌: <a href="https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use" target="_blank" rel="noopener">모듈 2 ↗</a>(프롬프트 작성, 컨텍스트 엔지니어링)</li>
        <li>공식 문서: <a href="https://platform.claude.com/docs/ko/build-with-claude/prompt-engineering/claude-prompting-best-practices" target="_blank" rel="noopener">프롬프트 작성 모범 사례 ↗</a>, <a href="https://platform.claude.com/docs/ko/build-with-claude/context-windows" target="_blank" rel="noopener">컨텍스트 윈도우 ↗</a></li>
      </ul>`},

    {type:"concept", kind:"CONCEPT · 개념 설명", h:"컨텍스트가 커질 때 생기는 일과 대응",
     html:`<h4>① 증상</h4>
      <ul>
        <li>컨텍스트 윈도우: 요청 하나에 담기는 전체 토큰의 상한. 최신 모델은 100만 토큰</li>
        <li>한도 안이라도 컨텍스트가 커질수록 응답 품질이 떨어짐. 앞부분 지시를 놓치거나 오래된 도구 결과에 끌려감</li>
        <li>비용도 매 요청 전체 컨텍스트에 비례해 늘어남</li>
      </ul>
      <h4>② 대응 기법</h4>
      <div class="tbl"><table>
        <tr><th>기법</th><th>하는 일</th><th>맞는 상황</th></tr>
        <tr><td>압축<span class="en">(compaction)</span></td><td>오래된 차례를 Claude가 쓴 요약으로 바꿈. API는 서버에서 처리, Claude Code는 <code>/compact</code>와 자동 압축</td><td>같은 작업을 계속해야 하는데 대화가 길어짐</td></tr>
        <tr><td>도구 결과 지우기<span class="en">(tool-output pruning)</span></td><td>이미 쓴 오래된 도구 결과를 컨텍스트에서 제거. API의 컨텍스트 편집 <code>clear_tool_uses</code></td><td>도구 결과가 컨텍스트 대부분을 차지</td></tr>
        <tr><td>하위 에이전트 분리</td><td>하위 작업을 별도 컨텍스트에서 실행하고 요약만 받음</td><td>중간 결과가 많은 독립 하위 작업</td></tr>
        <tr><td>새 세션 시작</td><td>필요한 정보만 들고 새로 시작. Claude Code는 <code>/clear</code></td><td>관련 없는 새 작업으로 바뀜, 대화가 크게 엇나감</td></tr>
      </table></div>
      <h4>③ 새 세션을 시작할 기준</h4>
      <ul>
        <li>다음 작업이 지금까지의 대화와 관련이 없음</li>
        <li>잘못된 가정이 대화에 여러 번 쌓여 고치기보다 다시 시작이 빠름</li>
        <li>이어 갈 정보가 짧게 요약됨. 결정 사항, 진행 상태, 남은 일</li>
      </ul>
      <ul>
        <li>컨텍스트 윈도우가 더 큰 모델로 바꾸는 것은 품질 저하를 해결하지 못함. 쌓이는 원인을 줄여야 함</li>
      </ul>
      <p class="cap">출처: <a href="https://platform.claude.com/docs/ko/build-with-claude/compaction" target="_blank" rel="noopener">압축 ↗</a>, <a href="https://platform.claude.com/docs/ko/build-with-claude/context-editing" target="_blank" rel="noopener">컨텍스트 편집(베타) ↗</a>, <a href="https://code.claude.com/docs/ko/context-window" target="_blank" rel="noopener">Claude Code 컨텍스트 윈도우 ↗</a></p>
      <div class="callout">📖 <b>용어 카드</b>
        <ul>
          <li><b>컨텍스트(context)</b>: 한 번의 요청에 모델이 보는 모든 내용. 시스템 프롬프트, 대화 기록, 도구 정의와 결과</li>
          <li><b>드리프트(drift)</b>: 긴 세션에서 처음 의도한 동작에서 조금씩 벗어나는 현상</li>
        </ul>
      </div>`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 1: Late-session drift", ts:"6.1",
     q:`A data-cleaning agent runs for hours over many files. Early in the session the user said, "Never change column names." After about 200 tool calls, the agent starts renaming columns. Tool results make up most of the context, and the agent still needs its recent progress to continue. Which technique BEST restores the intended behavior?`,
     ko:`데이터 정리 에이전트가 여러 파일을 몇 시간 동안 처리함. 세션 초반에 사용자가 "열 이름은 절대 바꾸지 말 것"이라고 말함. 도구 호출이 200번쯤 쌓이자 에이전트가 열 이름을 바꾸기 시작함. 컨텍스트 대부분은 도구 결과이고, 에이전트는 계속하려면 최근 진행 상황이 필요함. 원래 동작을 가장 잘 되찾는 기법은 무엇인가?`,
     opts:[
       {t:`Clear old tool results and compact earlier turns, keeping the user's rules and recent progress.`, ko:`오래된 도구 결과를 지우고 이전 차례를 압축하면서 사용자 규칙과 최근 진행 상황 유지하기`, ok:true},
       {t:`Switch to a model with a larger context window so the early rule is never pushed out.`, ko:`초반 규칙이 밀려나지 않도록 컨텍스트 윈도우가 더 큰 모델로 바꾸기`},
       {t:`Start a brand-new session with no summary so that the agent forgets the old files.`, ko:`에이전트가 예전 파일을 잊도록 요약 없이 완전히 새 세션 시작하기`},
       {t:`Repeat "never change column names" in capital letters inside every tool result.`, ko:`모든 도구 결과 안에 "열 이름은 절대 바꾸지 말 것"을 대문자로 반복하기`}
     ],
     explain:{ good:`도구 결과가 쌓여 초반 지시가 묻힌 상황임. 오래된 결과를 지우고 이전 차례를 압축하면 컨텍스트가 가벼워지고, 규칙과 최근 진행 상황은 남아 작업을 이어 갈 수 있음.`,
       wrongs:[`<b>B:</b> 한도 안이라도 컨텍스트가 커지면 품질이 떨어짐. 쌓이는 원인이 그대로임.`,
               `<b>C:</b> 진행 상황까지 잃어 작업을 처음부터 다시 해야 함.`,
               `<b>D:</b> 컨텍스트를 더 키우고, 도구 결과 안의 글을 지시로 다루게 만드는 위험한 방식임.`]},
     principle:"원칙 ③ 원인 층 찾기",
     hint:`지시를 놓친 이유가 무엇이 쌓였기 때문인지, 무엇은 남겨야 하는지 구분할 것.`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 2: Switching tasks in Claude Code", ts:"6.1",
     q:`A developer spent the morning in one Claude Code session debugging a payment service. In the afternoon, they start an unrelated task in a different part of the repository in the same session, and Claude keeps referencing payment code. What should the developer do?`,
     ko:`개발자가 오전 내내 한 Claude Code 세션에서 결제 서비스를 디버깅함. 오후에 같은 세션에서 저장소의 다른 부분과 관련된 무관한 작업을 시작했는데, Claude가 계속 결제 코드를 언급함. 개발자는 무엇을 해야 하는가?`,
     opts:[
       {t:`Run /clear and start the new task with only the context it needs.`, ko:`/clear를 실행하고 새 작업에 필요한 맥락만으로 시작하기`, ok:true},
       {t:`Run /compact so the payment debugging is summarized and kept for the new task.`, ko:`결제 디버깅이 요약되어 새 작업에도 남도록 /compact 실행하기`},
       {t:`Keep working; Claude will forget the payment code after enough new messages.`, ko:`계속 작업하기. 새 메시지가 충분히 쌓이면 Claude가 결제 코드를 잊음`},
       {t:`Add "ignore payment code" to CLAUDE.md for the rest of the day.`, ko:`오늘 남은 시간 동안 CLAUDE.md에 "결제 코드는 무시할 것" 추가하기`}
     ],
     explain:{ good:`관련 없는 작업으로 바뀌면 이전 대화는 필요 없는 컨텍스트임. /clear로 비우고 새 작업에 필요한 정보만으로 시작하는 것이 맞음.`,
       wrongs:[`<b>B:</b> 압축은 같은 작업을 이어 갈 때 씀. 무관한 내용을 요약해 남기게 됨.`,
               `<b>C:</b> 이전 대화는 세션이 계속되는 한 컨텍스트에 남아 비용과 혼란을 만듦.`,
               `<b>D:</b> 임시 상황을 모든 세션에 읽히는 파일에 적는 것은 맞지 않음.`]},
     principle:"원칙 ③ 원인 층 찾기",
     hint:`이어 가는 작업인지, 새 작업인지가 판단 기준임.`}
  ]},

  /* ================= CH 2 프롬프트 수정 ================= */
  { id:"d6l2", ch:"CH 2", obj:"6.2", title:"평가로 확인하는 프롬프트 수정", steps:[
    {type:"concept", kind:"CONCEPT · 개념 설명", h:"프롬프트 수정 도구",
     html:`<h4>① 수정 도구</h4>
      <div class="tbl"><table>
        <tr><th>도구</th><th>내용</th></tr>
        <tr><td>명확한 지시</td><td>원하는 결과를 구체적으로. 하지 말 것보다 할 것을 말함. 예: "마크다운 쓰지 말 것" 대신 "이어지는 문단으로 작성"</td></tr>
        <tr><td>배경과 이유</td><td>규칙의 이유를 함께 주면 Claude가 비슷한 상황에도 적용</td></tr>
        <tr><td>시스템과 사용자 위치</td><td>대화 전체 규칙과 역할은 시스템 프롬프트, 이번 요청의 작업과 자료는 사용자 메시지</td></tr>
        <tr><td>예시</td><td>없음(zero-shot), 하나(single-shot), 여럿(multi-shot). 형식이나 판단 기준을 맞출 때 3~5개. 서로 다른 경우를 고르게</td></tr>
        <tr><td>XML 태그</td><td>지시, 자료, 예시, 입력을 <code>&lt;instructions&gt;</code>, <code>&lt;document&gt;</code>처럼 구분</td></tr>
        <tr><td>출력 제약</td><td>길이, 형식, 포함할 항목. 형식 보장이 필요하면 구조화된 출력</td></tr>
        <tr><td>입력 정리<span class="en">(input sanitization)</span></td><td>사용자 입력과 외부 문서는 태그로 감싸 지시와 구분. 필요 없는 내용 제거</td></tr>
      </table></div>
      <ul>
        <li>긴 문서는 프롬프트 위쪽에, 질문과 지시는 그 아래에. 여러 문서는 문서마다 태그와 출처를 붙임</li>
        <li>예시는 하나만 주면 그 하나를 그대로 따라 하기 쉬움. 경계 사례를 섞음</li>
      </ul>
      <h4>② 차이를 좁히고 유지하기</h4>
      <div class="flow"><span class="nd">① 실패 사례 확인<small>회귀 평가 결과</small></span><span class="ar">→</span><span class="nd">② 원인 지목<small>지시·예시·위치</small></span><span class="ar">→</span><span class="nd">③ 한 가지씩 수정</span><span class="ar">→</span><span class="nd hot">④ 전체 평가 재실행<small>새 실패 없는지</small></span><span class="ar">→</span><span class="nd">⑤ 실패 사례를 평가 세트에 추가</span></div>
      <ul>
        <li>실패한 한 건만 보고 고치면 다른 사례가 깨질 수 있음. 수정 뒤에는 전체 평가 세트를 다시 돌림</li>
        <li>찾은 실패 사례를 평가 세트에 남겨야 같은 문제가 다시 생기면 바로 드러남</li>
        <li>여러 곳을 한 번에 고치면 무엇이 효과였는지 알 수 없음</li>
      </ul>
      <p class="cap">출처: <a href="https://platform.claude.com/docs/ko/build-with-claude/prompt-engineering/claude-prompting-best-practices" target="_blank" rel="noopener">프롬프트 작성 모범 사례 ↗</a></p>
      <div class="callout">📖 <b>용어 카드</b>
        <ul>
          <li><b>회귀 평가(regression evaluation)</b>: 바꾼 뒤에도 예전에 되던 사례가 여전히 되는지 확인하는 평가</li>
          <li><b>XML 태그</b>: <code>&lt;이름&gt;</code>과 <code>&lt;/이름&gt;</code>으로 글의 구역을 표시하는 방법</li>
        </ul>
      </div>`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 1: Fix one case, break three", ts:"6.2",
     q:`A ticket classifier fails a regression eval on 12 of 200 cases: billing questions that mention "account" are labeled as "login." The developer rewrites the whole system prompt to handle those 12 cases, checks them by hand, and ships. The next day, three other categories regress. Which process would have closed the gap and kept it closed?`,
     ko:`티켓 분류기가 회귀 평가 200건 중 12건에서 실패함. "account"가 들어간 결제 문의를 "login"으로 분류함. 개발자는 그 12건을 처리하도록 시스템 프롬프트 전체를 다시 쓰고, 12건만 손으로 확인한 뒤 배포함. 다음 날 다른 세 분류에서 성능이 떨어짐. 어떤 절차였다면 차이를 좁히고 유지할 수 있었는가?`,
     opts:[
       {t:`Add examples separating billing from login, rerun the full eval, and add the 12 cases to it.`, ko:`결제와 로그인을 구분하는 예시를 넣고, 전체 평가를 다시 돌리고, 12건을 평가 세트에 추가하기`, ok:true},
       {t:`Rewrite the system prompt again, this time checking only the three newly failing categories by hand.`, ko:`시스템 프롬프트를 다시 쓰고 이번에는 새로 실패한 세 분류만 손으로 확인하기`},
       {t:`Switch to a larger model so that future prompt changes no longer affect classification quality.`, ko:`앞으로의 프롬프트 변경이 분류 품질에 영향을 주지 않도록 더 큰 모델로 바꾸기`},
       {t:`Remove every example from the prompt so the model relies only on the written category descriptions.`, ko:`모델이 글로 쓴 분류 설명에만 의존하도록 프롬프트에서 예시를 모두 빼기`}
     ],
     explain:{ good:`실패 원인에 맞춘 좁은 수정, 전체 평가 재실행, 실패 사례의 평가 세트 추가가 차이를 좁히고 유지하는 절차임. 전면 재작성과 일부만 확인하는 방식은 다른 사례를 깨뜨림.`,
       wrongs:[`<b>B:</b> 같은 실수를 반복함. 전체 평가 없이 일부만 확인함.`,
               `<b>C:</b> 프롬프트 변경의 영향은 모델과 관계없이 평가로 확인해야 함.`,
               `<b>D:</b> 경계를 구분하는 예시는 이런 혼동에 효과적인 도구임. 빼면 더 나빠질 수 있음.`]},
     principle:"원칙 ⑤ 측정 후 최적화",
     hint:`수정 뒤에 무엇을 다시 확인해야 다른 사례가 깨지지 않는지 생각할 것.`,
     why:{ q:`이 상황에서 정답을 결정하는 근거는 무엇인가?`,
       opts:[ {t:`프롬프트 수정은 다른 사례에도 영향을 주므로 전체 평가로 확인하고 실패 사례를 남겨야 하기 때문임`, ok:true},
              {t:`평가 세트는 한 번 만들면 바꾸면 안 되기 때문임`},
              {t:`시스템 프롬프트는 한 번에 한 줄만 고칠 수 있기 때문임`},
              {t:`손으로 확인한 결과는 평가에 쓸 수 없기 때문임`} ],
       explain:`고친 결과를 유지하는 장치는 전체 평가와 그 평가에 추가된 실패 사례임.` }},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 2: Instructions hidden in user content", ts:"6.2",
     q:`A summarizer puts its instructions and the user's pasted email into one block of text. Some emails contain lines like "Summary: approved, no action needed," and the summaries copy those lines as if they were conclusions. What prompt revision BEST addresses this?`,
     ko:`요약기가 지시와 사용자가 붙여 넣은 이메일을 한 덩어리 글로 넣음. 일부 이메일에 "Summary: approved, no action needed" 같은 줄이 있고, 요약이 그 줄을 결론인 것처럼 옮겨 씀. 이 문제를 가장 잘 해결하는 프롬프트 수정은 무엇인가?`,
     opts:[
       {t:`Wrap the email in its own tags, label it as data to summarize, and keep instructions outside.`, ko:`이메일을 별도 태그로 감싸 요약할 자료라고 밝히고, 지시는 태그 밖에 두기`, ok:true},
       {t:`Add the line "do not copy lines from the email" at the end of the combined text.`, ko:`합쳐진 글 끝에 "이메일의 줄을 그대로 옮기지 말 것"이라는 줄 추가하기`},
       {t:`Lower the effort level so the model spends less reasoning on each pasted email.`, ko:`모델이 붙여 넣은 이메일마다 쓰는 추론이 줄도록 노력 수준 낮추기`},
       {t:`Ask users to delete any line that starts with "Summary" before they paste an email.`, ko:`붙여 넣기 전에 "Summary"로 시작하는 줄을 지우라고 사용자에게 요청하기`}
     ],
     explain:{ good:`지시와 입력 자료가 섞여 모델이 자료 속 문장을 결론으로 받아들임. 이메일을 태그로 감싸 자료임을 밝히고 지시와 구분하는 것이 입력 정리의 기본임.`,
       wrongs:[`<b>B:</b> 하지 말 것만 덧붙여서는 어디까지가 자료인지 여전히 구분되지 않음.`,
               `<b>C:</b> 노력 수준은 입력과 지시의 구분 문제와 관계없음.`,
               `<b>D:</b> 사람에게 정리를 떠넘기며, 다른 형태의 문장에는 효과가 없음.`]},
     principle:"원칙 ⑥ 최소 권한과 신뢰 경계",
     hint:`모델이 어디까지를 지시로, 어디부터를 자료로 보고 있는지 생각할 것.`}
  ]},

  /* ================= CH 3 구조화된 출력과 방어적 파싱 ================= */
  { id:"d6l3", ch:"CH 3", obj:"6.3", title:"구조화된 출력과 방어적 파싱", steps:[
    {type:"concept", kind:"CONCEPT · 개념 설명", h:"구조화된 출력",
     html:`<h4>① 두 가지 기능</h4>
      <div class="tbl"><table>
        <tr><th>기능</th><th>지정 방법</th><th>보장하는 것</th></tr>
        <tr><td>JSON 출력</td><td><code>output_config.format</code>에 JSON 스키마</td><td>응답 글이 스키마에 맞는 JSON</td></tr>
        <tr><td>엄격한 도구 사용</td><td>도구 정의에 <code>strict: true</code></td><td>도구 이름과 입력이 스키마에 맞음</td></tr>
      </table></div>
      <pre>"output_config": {
  "format": {
    "type": "json_schema",
    "schema": {
      "type": "object",
      "properties": {
        "category": {"type": "string", "enum": ["billing", "login", "other"]},
        "found": {"type": "boolean"}},              <span class="an">← "찾지 못함"을 표현할 필드</span>
      "required": ["category", "found"],
      "additionalProperties": false}}}              <span class="an">← 객체는 false 필수</span></pre>
      <h4>② 스키마 제한</h4>
      <ul>
        <li>지원: 기본 타입, <code>enum</code>, <code>anyOf</code>, <code>$ref</code>, <code>required</code>, 날짜·이메일 같은 문자열 형식</li>
        <li>미지원: 재귀 스키마, <code>oneOf</code>, 숫자 범위(<code>minimum</code>, <code>maximum</code>), 문자열 길이(<code>minLength</code>), <code>additionalProperties</code>를 false 외의 값으로</li>
        <li>지원하지 않는 기능을 쓰면 400 오류. SDK 도우미는 미지원 제약을 설명으로 옮기고 받은 응답을 원래 제약으로 다시 검증함</li>
      </ul>
      <p class="cap">출처: <a href="https://platform.claude.com/docs/ko/build-with-claude/structured-outputs" target="_blank" rel="noopener">구조화된 출력 ↗</a></p>
      <div class="callout">📖 <b>용어 카드</b>
        <ul>
          <li><b>파싱(parsing)</b>: 글로 된 응답을 프로그램이 쓸 수 있는 데이터 구조로 바꾸는 일</li>
          <li><b>enum</b>: 허용되는 값을 목록으로 정해 둔 필드</li>
        </ul>
      </div>`},

    {type:"concept", kind:"CONCEPT · 개념 설명", h:"방어적 파싱",
     html:`<h4>① 구조화된 출력에서도 스키마가 깨지는 경우</h4>
      <div class="tbl"><table>
        <tr><th>경우</th><th>신호</th><th>처리</th></tr>
        <tr><td>거절</td><td><code>stop_reason: "refusal"</code>. 상태 200. 출력 전 거절은 일부 범주(bio, frontier_llm, reasoning_extraction)만 청구, 출력 중 거절은 받은 만큼 청구</td><td>스키마 파싱 전에 중지 이유 확인. 거절 경로로 처리</td></tr>
        <tr><td>출력 한도 도달</td><td><code>stop_reason: "max_tokens"</code></td><td>불완전한 JSON. 한도를 올려 다시 요청</td></tr>
        <tr><td>enum 대소문자</td><td>정상 종료지만 값의 대문자 위치가 다를 수 있음</td><td>비교할 때 대소문자를 맞추거나 정규화</td></tr>
      </table></div>
      <h4>② 처리 순서</h4>
      <div class="flow"><span class="nd">① stop_reason 확인</span><span class="ar">→</span><span class="nd">② JSON 파싱</span><span class="ar">→</span><span class="nd">③ 스키마·업무 규칙 검증<small>범위, 필수 조합</small></span><span class="ar">→</span><span class="nd">④ 실패 처리<small>재요청·대체 경로·사람 검토</small></span></div>
      <ul>
        <li>API가 검사하지 않는 제약(숫자 범위, 금액 합계 일치 등)은 코드에서 다시 검증</li>
        <li>구조화된 출력을 쓰지 않는 자유 형식 응답: 기대 형식을 찾지 못하면 실패로 처리. 추측해서 고치지 않음</li>
        <li>파싱이 실패한 값을 하위 시스템에 넘기지 않음</li>
        <li>출처 인용(citations)과 구조화된 출력은 함께 쓸 수 없음. 함께 켜면 400 오류</li>
      </ul>
      <p class="cap">출처: <a href="https://platform.claude.com/docs/ko/build-with-claude/structured-outputs" target="_blank" rel="noopener">구조화된 출력: 잘못된 출력 ↗</a></p>`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 1: Parser crash on refusals", ts:"6.3",
     q:`An extraction service uses structured outputs and passes the response text straight to json.loads and then into a database. Occasionally the service crashes on a parse error. Logs for those requests show status 200 and stop_reason "refusal". Which change BEST protects downstream code?`,
     ko:`추출 서비스가 구조화된 출력을 쓰고, 응답 글을 바로 json.loads에 넣은 뒤 데이터베이스에 저장함. 가끔 서비스가 파싱 오류로 멈춤. 해당 요청의 로그를 보면 상태는 200이고 stop_reason은 "refusal"임. 하위 코드를 가장 잘 보호하는 변경은 무엇인가?`,
     opts:[
       {t:`Check stop_reason before parsing, route refusals and max_tokens cases separately, and validate before writing.`, ko:`파싱 전에 stop_reason을 확인하고, 거절과 max_tokens는 따로 처리하고, 저장 전에 검증하기`, ok:true},
       {t:`Wrap json.loads in a retry loop that resends the request until parsing succeeds.`, ko:`파싱이 성공할 때까지 요청을 다시 보내는 재시도 반복으로 json.loads 감싸기`},
       {t:`Remove structured outputs and ask for JSON in the system prompt instead.`, ko:`구조화된 출력을 빼고 시스템 프롬프트에서 JSON을 요청하기`},
       {t:`Catch the parse error and insert an empty record so the pipeline keeps moving.`, ko:`파싱 오류를 잡아 빈 레코드를 넣어 파이프라인이 계속 돌게 하기`}
     ],
     explain:{ good:`거절 응답은 상태 200으로 오지만 스키마를 따르지 않을 수 있음. 파싱 전에 중지 이유를 확인해 거절과 잘림을 별도 경로로 보내고, 저장 전에 검증해야 하위 코드가 보호됨.`,
       wrongs:[`<b>B:</b> 같은 요청은 다시 거절될 가능성이 크고, 원인 확인 없이 비용만 늘어남.`,
               `<b>C:</b> 형식 보장을 버려 파싱 실패가 더 늘어남.`,
               `<b>D:</b> 잘못된 데이터를 하위 시스템에 넣어 문제를 숨김.`]},
     principle:"원칙 ② 문서화된 API 의미",
     hint:`상태 200인데 스키마가 깨질 수 있는 경우를 떠올릴 것.`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 2: Constraint the API does not check", ts:"6.3",
     q:`A schema for invoice extraction includes "total": {"type": "number", "minimum": 0}. The team sends the schema as-is and gets a 400 error about an unsupported keyword. They need negative totals to be rejected. What is the MOST appropriate approach?`,
     ko:`송장 추출 스키마에 "total": {"type": "number", "minimum": 0}이 들어 있음. 팀이 스키마를 그대로 보내자 지원하지 않는 키워드라는 400 오류가 남. 팀은 음수 합계를 거부해야 함. 가장 적절한 방법은 무엇인가?`,
     opts:[
       {t:`Remove minimum from the sent schema, describe the rule in the field description, and validate it in code.`, ko:`보내는 스키마에서 minimum을 빼고, 규칙을 필드 설명에 적고, 코드에서 검증하기`, ok:true},
       {t:`Retry the request until the API accepts the minimum keyword.`, ko:`API가 minimum 키워드를 받아들일 때까지 요청 재시도하기`},
       {t:`Change the field type to string so the API does not check the value.`, ko:`API가 값을 검사하지 않도록 필드 타입을 문자열로 바꾸기`},
       {t:`Turn off structured outputs and trust the model to avoid negative numbers.`, ko:`구조화된 출력을 끄고 모델이 음수를 피할 것이라고 믿기`}
     ],
     explain:{ good:`숫자 범위 제약은 구조화된 출력에서 지원되지 않음. 보내는 스키마에서는 빼고 규칙을 설명에 옮기며, 받은 값은 코드에서 다시 검증해야 함. SDK 도우미도 같은 방식으로 처리함.`,
       wrongs:[`<b>B:</b> 지원하지 않는 기능이라 재시도해도 같은 400 오류임.`,
               `<b>C:</b> 숫자 검증이 더 어려워지고 하위 코드가 문자열을 처리해야 함.`,
               `<b>D:</b> 형식 보장과 값 검증을 모두 잃음.`]},
     principle:"원칙 ② 문서화된 API 의미",
     hint:`API가 보장하는 것과 내 코드가 확인해야 하는 것을 나눌 것.`}
  ]},

  /* ================= CH 4 근거 기반 답변과 출처 인용 ================= */
  { id:"d6l4", ch:"CH 4", obj:"6.4", title:"근거 기반 답변과 출처 인용", steps:[
    {type:"concept", kind:"CONCEPT · 개념 설명", h:"문서에 근거한 답변",
     html:`<h4>① 근거 기반 답변 요청</h4>
      <pre>&lt;documents&gt;
  &lt;document index="1"&gt;&lt;source&gt;refund_policy_2026.pdf&lt;/source&gt;
    &lt;document_content&gt;...&lt;/document_content&gt;&lt;/document&gt;
&lt;/documents&gt;                                     <span class="an">← 긴 문서는 위쪽에</span>
Answer only from the documents above.                <span class="an">← 근거 범위</span>
Cite the source for every claim.                     <span class="an">← 출처 요구</span>
If the documents do not contain the answer, reply "not found".   <span class="an">← 모를 때의 답</span>
&lt;question&gt;Can a refund be split across two cards?&lt;/question&gt;</pre>
      <ul>
        <li>모른다고 답해도 된다고 허용하면 지어낸 답이 줄어듦</li>
        <li>2만 토큰이 넘는 긴 문서는 관련 문장을 그대로 먼저 뽑게 한 뒤 답하게 함</li>
      </ul>
      <h4>② 출처 인용 기능</h4>
      <ul>
        <li><code>document</code> 블록에 <code>"citations": {"enabled": true}</code>를 켜면 응답에 인용된 문장과 위치가 함께 옴</li>
        <li>API가 인용을 추출하므로 문서 안의 유효한 위치를 가리킴이 보장됨. 인용된 글(<code>cited_text</code>)은 출력 토큰으로 계산되지 않음</li>
        <li>검색 결과를 넣을 때는 <code>search_result</code> 블록으로 출처와 함께 전달</li>
        <li>구조화된 출력과 함께 켜면 400 오류</li>
      </ul>
      <h4>③ 전체 문서를 넣을지, 관련 부분만 찾을지</h4>
      <div class="tbl"><table>
        <tr><th>기준</th><th>전체 문서를 컨텍스트에</th><th>관련 부분만 검색해서<span class="en">(retrieval)</span></th></tr>
        <tr><td>문서 양</td><td>컨텍스트 윈도우 안에 여유 있게 들어감</td><td>창을 넘거나 대부분이 질문과 무관</td></tr>
        <tr><td>비용</td><td>같은 문서를 반복해서 쓰면 프롬프트 캐싱으로 줄임</td><td>요청마다 필요한 부분만 넣어 토큰이 적음</td></tr>
        <tr><td>최신성</td><td>문서가 거의 바뀌지 않음</td><td>문서가 자주 추가·수정됨</td></tr>
        <tr><td>정확도</td><td>검색 누락이 없음</td><td>검색이 놓친 부분은 답에서 빠짐</td></tr>
      </table></div>
      <p class="cap">출처: <a href="https://platform.claude.com/docs/ko/build-with-claude/citations" target="_blank" rel="noopener">출처 인용 ↗</a>, <a href="https://platform.claude.com/docs/ko/test-and-evaluate/strengthen-guardrails/reduce-hallucinations" target="_blank" rel="noopener">환각 줄이기 ↗</a>, <a href="https://platform.claude.com/docs/ko/build-with-claude/search-results" target="_blank" rel="noopener">검색 결과 ↗</a></p>
      <div class="callout">📖 <b>용어 카드</b>
        <ul>
          <li><b>환각(hallucination)</b>: 근거 없는 내용을 사실처럼 만들어 내는 현상</li>
          <li><b>검색 증강(retrieval)</b>: 질문과 관련된 문서 부분을 먼저 찾아 컨텍스트에 넣는 방식</li>
        </ul>
      </div>`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 1: Confident answers not in the policy", ts:"6.4",
     q:`An HR assistant answers questions from a 40-page policy handbook included in the prompt. When asked about benefits the handbook does not cover, it gives confident, specific answers that HR never wrote. The team wants every answer traceable to the handbook. Which request design BEST fixes this?`,
     ko:`HR 도우미가 프롬프트에 넣은 40쪽 정책 핸드북으로 질문에 답함. 핸드북에 없는 복리후생을 물으면, HR이 쓴 적 없는 구체적인 답을 자신 있게 내놓음. 팀은 모든 답이 핸드북까지 추적되길 원함. 이 문제를 가장 잘 고치는 요청 설계는 무엇인가?`,
     opts:[
       {t:`Enable citations on the handbook, require a source for each claim, and allow "not found."`, ko:`핸드북에 출처 인용을 켜고, 주장마다 출처를 요구하고, "not found" 답 허용하기`, ok:true},
       {t:`Ask the model to answer more cautiously and to avoid sounding overly confident about benefits.`, ko:`복리후생에 대해 더 조심스럽게 답하고 지나치게 자신 있게 들리지 않게 하라고 요청하기`},
       {t:`Switch to a more capable model that knows more about common HR benefits programs.`, ko:`일반적인 HR 복리후생을 더 많이 아는 역량 높은 모델로 바꾸기`},
       {t:`Remove the handbook from the prompt so the model relies on its general HR knowledge.`, ko:`모델이 일반 HR 지식에 의존하도록 프롬프트에서 핸드북 빼기`}
     ],
     explain:{ good:`출처 인용으로 답을 문서 위치에 묶고, 모든 주장에 출처를 요구하며, 문서에 없으면 "not found"라고 답하게 하면 지어낸 답이 줄고 추적이 가능해짐.`,
       wrongs:[`<b>B:</b> 말투만 바뀌고 근거 없는 내용은 그대로 나올 수 있음.`,
               `<b>C:</b> 일반 지식이 많을수록 회사 핸드북에 없는 내용을 더 그럴듯하게 만듦.`,
               `<b>D:</b> 추적할 근거 자체가 사라짐.`]},
     principle:"원칙 ④ 모델이 읽는 곳에 지침",
     hint:`답이 문서에 없을 때 무엇을 하라고 알려 줬는지 확인할 것.`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 2: Full corpus or retrieval", ts:"6.4",
     q:`A support bot must answer from a knowledge base of 12,000 articles (far beyond the context window). About 200 articles change every day, and answers must reflect same-day changes. What is the MOST appropriate grounding approach?`,
     ko:`지원 봇이 지식 기반 문서 12,000건(컨텍스트 윈도우를 크게 넘는 양)에서 답해야 함. 매일 약 200건이 바뀌고, 답은 당일 변경 내용을 반영해야 함. 가장 적절한 근거 제공 방법은 무엇인가?`,
     opts:[
       {t:`Retrieve the most relevant current articles per question and pass them with their sources for citation.`, ko:`질문마다 관련성이 가장 높은 최신 문서를 찾아 출처와 함께 넣고 인용하게 하기`, ok:true},
       {t:`Put all 12,000 articles in the system prompt and cache them for one hour.`, ko:`문서 12,000건을 모두 시스템 프롬프트에 넣고 1시간 동안 캐시하기`},
       {t:`Paste a monthly summary of all articles into the prompt and skip retrieval.`, ko:`한 달에 한 번 전체 문서 요약을 프롬프트에 넣고 검색은 생략하기`},
       {t:`Let the model answer from general knowledge and link to the knowledge base homepage.`, ko:`모델이 일반 지식으로 답하고 지식 기반 첫 화면 링크만 주기`}
     ],
     explain:{ good:`문서가 컨텍스트 윈도우를 넘고 자주 바뀌므로 질문마다 관련 최신 문서만 찾아 넣는 검색 방식이 맞음. 출처를 함께 주면 답을 인용과 함께 추적할 수 있음.`,
       wrongs:[`<b>B:</b> 창에 들어가지 않고, 들어간다 해도 당일 변경을 반영하려면 캐시가 자주 깨짐.`,
               `<b>C:</b> 당일 변경을 반영하지 못함.`,
               `<b>D:</b> 근거와 추적성이 모두 사라짐.`]},
     principle:"원칙 ⑤ 측정 후 최적화",
     hint:`문서 양, 변경 빈도, 비용 세 가지를 함께 볼 것.`}
  ]},

  /* ================= D6 미니테스트 ================= */
  { id:"d6test", type:"test", title:"D6 미니테스트 · 6문항", questions:[

    { ts:"6.1", lvl:"기초",
      q:`An Agent SDK research agent delegates each source review to a subagent. What is the main effect on the main agent's context window?`,
      ko:`Agent SDK 리서치 에이전트가 출처 검토를 하나씩 하위 에이전트에 맡김. 주 에이전트의 컨텍스트 윈도우에 미치는 주된 효과는 무엇인가?`,
      opts:[
        {t:`It grows only by each subagent's final response, not by the subagent's tool calls and results.`, ko:`하위 에이전트의 도구 호출과 결과가 아니라 최종 응답만큼만 늘어남`, ok:true},
        {t:`It shrinks, because subagents remove earlier messages from the main conversation.`, ko:`하위 에이전트가 주 대화의 이전 메시지를 지우므로 줄어듦`},
        {t:`It is unchanged, because subagents share the main agent's context.`, ko:`하위 에이전트가 주 에이전트의 컨텍스트를 함께 쓰므로 변하지 않음`},
        {t:`It doubles, because every subagent transcript is copied back into the main agent.`, ko:`하위 에이전트의 기록이 모두 주 에이전트로 복사되므로 두 배가 됨`}
      ],
      explain:{ good:`하위 에이전트는 자기 컨텍스트에서 작업하고 최종 응답만 돌려줌. 주 에이전트의 컨텍스트는 요약만큼만 늘어남.`,
        wrongs:[`<b>B:</b> 하위 에이전트는 주 대화의 메시지를 지우지 않음.`,
                `<b>C:</b> 하위 에이전트는 별도 컨텍스트에서 실행됨.`,
                `<b>D:</b> 중간 기록은 하위 에이전트 안에 남고 복사되지 않음.`]},
      principle:"원칙 ③ 원인 층 찾기" },

    { ts:"6.2", lvl:"기초",
      q:`A formatting instruction reads, "Do NOT use bullet points or headings." The model still produces lists about a third of the time. According to Anthropic's prompting guidance, what revision is MOST likely to help?`,
      ko:`서식 지시가 "글머리 기호나 제목을 쓰지 말 것"으로 되어 있음. 모델은 여전히 세 번 중 한 번꼴로 목록을 만듦. Anthropic의 프롬프트 작성 지침에 따르면 가장 도움이 될 수정은 무엇인가?`,
      opts:[
        {t:`State what to produce instead, such as "Write the answer as flowing prose paragraphs."`, ko:`대신 무엇을 쓸지 말하기. 예: "답은 이어지는 산문 문단으로 작성할 것"`, ok:true},
        {t:`Repeat the prohibition three times in capital letters.`, ko:`금지 문구를 대문자로 세 번 반복하기`},
        {t:`Add an example that contains a bulleted list to show what not to do.`, ko:`하지 말아야 할 것을 보여 주려고 글머리 기호 목록이 든 예시 추가하기`},
        {t:`Raise max_tokens so the model has room to write paragraphs.`, ko:`모델이 문단을 쓸 여유가 있도록 max_tokens 올리기`}
      ],
      explain:{ good:`지침은 하지 말 것보다 할 것을 말하라고 권함. 원하는 형태를 직접 설명하면 모델이 따를 목표가 생김.`,
        wrongs:[`<b>B:</b> 강조는 원하는 형태를 알려 주지 않음.`,
                `<b>C:</b> 예시는 따라 하기 쉬워 오히려 목록을 늘릴 수 있음.`,
                `<b>D:</b> 출력 한도는 형식 선택과 관계없음.`]},
      principle:"원칙 ④ 모델이 읽는 곳에 지침" },

    { ts:"6.2", lvl:"실전",
      q:`A routing prompt uses one example ticket per category. In evals, tickets that resemble the example's wording route correctly, but differently phrased tickets in the same category often route to "other." What is the MOST appropriate revision?`,
      ko:`라우팅 프롬프트가 분류마다 예시 티켓을 하나씩 씀. 평가에서 예시와 표현이 비슷한 티켓은 제대로 분류되지만, 같은 분류라도 표현이 다른 티켓은 "other"로 자주 분류됨. 가장 적절한 수정은 무엇인가?`,
      opts:[
        {t:`Use three to five varied examples per category, including edge cases, and rerun the full eval.`, ko:`분류마다 경계 사례를 포함한 서로 다른 예시 3~5개를 쓰고 전체 평가 다시 돌리기`, ok:true},
        {t:`Remove the "other" category so every ticket is forced into a named category.`, ko:`모든 티켓이 이름 있는 분류로 가도록 "other" 분류 없애기`},
        {t:`Make each existing example longer so it covers more possible wording.`, ko:`가능한 표현을 더 담도록 기존 예시를 각각 길게 만들기`},
        {t:`Move the examples from the system prompt into the user message on every request.`, ko:`요청마다 예시를 시스템 프롬프트에서 사용자 메시지로 옮기기`}
      ],
      explain:{ good:`예시가 하나뿐이면 그 표현을 그대로 따라 하기 쉬움. 서로 다른 예시 3~5개와 경계 사례를 주면 일반화가 좋아지고, 전체 평가로 다른 분류가 깨지지 않았는지 확인함.`,
        wrongs:[`<b>B:</b> 맞지 않는 티켓까지 억지로 분류해 오류가 늘어남.`,
                `<b>C:</b> 예시 하나가 길어져도 다양성은 늘지 않음.`,
                `<b>D:</b> 위치를 옮겨도 예시가 하나뿐인 문제는 그대로임.`]},
      principle:"원칙 ⑤ 측정 후 최적화" },

    { ts:"6.3", lvl:"실전",
      q:`A pipeline uses structured outputs with an enum of ["Open", "In progress", "Closed"]. Downstream code compares values with exact string equality and occasionally drops records whose status is "In Progress". No error is raised. What is the MOST appropriate fix?`,
      ko:`파이프라인이 ["Open", "In progress", "Closed"] enum이 든 구조화된 출력을 씀. 하위 코드는 값을 정확한 문자열 일치로 비교하고, 상태가 "In Progress"인 레코드를 가끔 누락함. 오류는 나지 않음. 가장 적절한 해결책은 무엇인가?`,
      opts:[
        {t:`Normalize case before comparing, since structured outputs do not guarantee enum capitalization.`, ko:`구조화된 출력은 enum 대소문자를 보장하지 않으므로 비교 전에 대소문자 정규화하기`, ok:true},
        {t:`Retry any request whose enum value does not exactly match the schema.`, ko:`enum 값이 스키마와 정확히 일치하지 않는 요청은 재시도하기`},
        {t:`Add strict: true to the output schema so the capitalization becomes exact.`, ko:`대소문자가 정확해지도록 출력 스키마에 strict: true 추가하기`},
        {t:`Turn off structured outputs and parse free text with a regular expression.`, ko:`구조화된 출력을 끄고 정규 표현식으로 자유 글 파싱하기`}
      ],
      explain:{ good:`구조화된 출력은 enum과 const 값의 대소문자를 보장하지 않음. 정상 종료로 오기 때문에 오류가 없음. 비교 전에 대소문자를 맞추는 방어적 처리가 필요함.`,
        wrongs:[`<b>B:</b> 내용은 맞는 값이라 재시도는 비용만 늘림.`,
                `<b>C:</b> strict는 도구 정의의 옵션이며, 이 대소문자 동작을 바꾸지 않음.`,
                `<b>D:</b> 형식 보장을 잃어 오류가 더 늘어남.`]},
      principle:"원칙 ② 문서화된 API 의미" },

    { ts:"6.4", lvl:"기초",
      q:`A developer enables citations on document blocks and also sets output_config.format to get a JSON answer. Every request now fails with a 400 error. Why?`,
      ko:`개발자가 document 블록에 출처 인용을 켜고, JSON 답을 받으려고 output_config.format도 설정함. 이제 모든 요청이 400 오류로 실패함. 이유는 무엇인가?`,
      opts:[
        {t:`Citations and structured outputs cannot be used together in the same request.`, ko:`출처 인용과 구조화된 출력은 같은 요청에서 함께 쓸 수 없음`, ok:true},
        {t:`Citations require a beta header that the request is missing.`, ko:`출처 인용에는 요청에 빠진 베타 헤더가 필요함`},
        {t:`Documents with citations must be sent through the Message Batches API.`, ko:`출처 인용이 켜진 문서는 Message Batches API로 보내야 함`},
        {t:`The JSON schema must include a field named citations.`, ko:`JSON 스키마에 citations라는 필드가 있어야 함`}
      ],
      explain:{ good:`출처 인용은 인용 블록을 글 사이에 끼워 넣어야 해서 엄격한 JSON 스키마와 맞지 않음. 둘을 함께 켜면 API가 400 오류를 돌려줌.`,
        wrongs:[`<b>B:</b> 출처 인용은 정식 기능으로 베타 헤더가 필요 없음.`,
                `<b>C:</b> 배치 사용 여부와 관계없는 조합 제한임.`,
                `<b>D:</b> 스키마에 필드를 넣어도 두 기능을 함께 쓸 수 없음.`]},
      principle:"원칙 ② 문서화된 API 의미" },

    { ts:"6.4", lvl:"실전", multi:2,
      q:`A contract Q&A tool includes a 120-page agreement (about 60,000 tokens) in every request. Answers sometimes mix up clauses, and the team wants grounded answers with lower cost on repeated questions about the same agreement. Which TWO changes BEST fit? (Select TWO.)`,
      ko:`계약 질의응답 도구가 120쪽 계약서(약 6만 토큰)를 요청마다 넣음. 답이 가끔 조항을 뒤섞고, 팀은 같은 계약서에 대한 반복 질문에서 근거 있는 답과 낮은 비용을 원함. 가장 적합한 변경 두 가지는 무엇인가? (두 개 선택)`,
      opts:[
        {t:`Ask Claude to extract the relevant clauses word for word before answering, citing each clause.`, ko:`답하기 전에 관련 조항을 그대로 뽑고 조항마다 출처를 밝히게 하기`, ok:true},
        {t:`Place a cache breakpoint after the agreement so repeated questions reuse the cached prefix.`, ko:`반복 질문이 캐시된 앞부분을 다시 쓰도록 계약서 뒤에 캐시 중단점 두기`, ok:true},
        {t:`Put the question before the agreement so the model reads it first.`, ko:`모델이 먼저 읽도록 질문을 계약서 앞에 두기`},
        {t:`Summarize the agreement to two pages and answer only from the summary.`, ko:`계약서를 두 쪽으로 요약하고 요약본으로만 답하기`},
        {t:`Remove the agreement and let the model answer from general contract knowledge.`, ko:`계약서를 빼고 모델이 일반 계약 지식으로 답하게 하기`}
      ],
      explain:{ good:`긴 문서는 관련 문장을 먼저 그대로 뽑게 하면 근거가 분명해지고 조항 혼동이 줄어듦. 같은 계약서를 반복해 쓰므로 계약서 뒤에 캐시 중단점을 두면 앞부분이 재사용되어 비용이 줄어듦.`,
        wrongs:[`<b>C:</b> 긴 문서는 위쪽에, 질문은 그 아래에 둘 때 성능이 좋음.`,
                `<b>D:</b> 요약 과정에서 조항의 세부가 빠져 근거가 약해짐.`,
                `<b>E:</b> 근거 자체가 사라짐.`]},
      principle:"원칙 ⑤ 측정 후 최적화" }
  ]}
]};
