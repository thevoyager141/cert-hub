/* PART 01: 에이전트와 워크플로 (D1, 17%) */
window.CCAO.p1 = { id:"p1", lessons:[

  /* ================= CH 1 구조와 실행 환경 선택 ================= */
  { id:"d1l1", ch:"CH 1", obj:"1.1", title:"워크플로와 에이전트, 실행 환경 선택", steps:[
    {type:"concept", kind:"PART BRIEFING · 파트 설명", h:"PART 01 · 에이전트와 워크플로",
     html:`<h4>① 다루는 영역</h4>
      <ul>
        <li>단원: D1 에이전트와 워크플로<span class="en">(Agents and Workflows)</span></li>
        <li>주제: 작업을 정해진 순서로 돌릴지 Claude에게 순서를 맡길지 정하기, Agent SDK로 에이전트 만들기, 잘못 동작하는 에이전트의 원인 찾기</li>
        <li>출제 비중: 17%. 모의고사 70문항 중 12문항</li>
      </ul>
      <h4>② 챕터 구성</h4>
      <div class="tbl kv"><table>
        <tr><th>챕터</th><th>주제</th><th>시험 가이드 평가 항목</th></tr>
        <tr><td>CH 1</td><td>[[워크플로와 에이전트, 실행 환경 선택|d1l1]]</td><td>구조와 실행 환경 선택<span class="en">(Architecture and Runtime Selection)</span></td></tr>
        <tr><td>CH 2</td><td>[[Agent SDK 구성과 훅|d1l2]]</td><td>Agent SDK 구성과 훅<span class="en">(Agent SDK Construction and Hooks)</span></td></tr>
        <tr><td>CH 3</td><td>[[에이전트 패턴 진단|d1l3]]</td><td>에이전트 패턴 진단<span class="en">(Agent Pattern Diagnosis)</span></td></tr>
      </table></div>
      <h4>③ 출제 형태</h4>
      <ul>
        <li>상황: 업무 요구사항(오류 허용 범위, 감사 요구), 에이전트 정의 코드, 훅 설정, 실행 기록(트레이스)</li>
        <li>질문
          <ul>
            <li>요구사항에 맞는 구조는?<span class="en">(Which architecture BEST fits the requirements?)</span></li>
            <li>필수 동작이 반드시 실행되게 하려면?<span class="en">(How can the team guarantee the step always runs?)</span></li>
            <li>빠진 패턴은?<span class="en">(Which pattern is missing?)</span></li>
          </ul>
        </li>
        <li>자주 나오는 오답
          <ul>
            <li>필수 동작을 시스템 프롬프트에 "반드시"로 적기</li>
            <li>감사가 필요한 고정 절차에 자율 에이전트 쓰기</li>
            <li>원인 확인 없이 더 큰 모델로 교체</li>
          </ul>
        </li>
      </ul>
      <h4>④ 연계</h4>
      <ul>
        <li>공식 준비 강좌: <a href="https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use" target="_blank" rel="noopener">모듈 2 운영 수준의 프롬프트·에이전트·도구 사용<span class="en">(Production-Grade Prompting, Agents &amp; Tool Use)</span> ↗</a></li>
        <li>공식 문서: <a href="https://code.claude.com/docs/ko/agent-sdk/overview" target="_blank" rel="noopener">Agent SDK 개요 ↗</a>, <a href="https://platform.claude.com/docs/ko/managed-agents/overview" target="_blank" rel="noopener">Claude Managed Agents 개요 ↗</a></li>
      </ul>`},

    {type:"concept", kind:"CONCEPT · 개념 설명", h:"워크플로와 에이전트",
     html:`<h4>① 두 구조의 차이</h4>
      <div class="tbl"><table>
        <tr><th>구분</th><th>워크플로<span class="en">(workflow)</span></th><th>에이전트<span class="en">(agent)</span></th></tr>
        <tr><td>순서를 정하는 주체</td><td>개발자가 코드로 정한 순서</td><td>Claude가 상황을 보고 다음 행동을 고름</td></tr>
        <tr><td>맞는 일</td><td>단계가 미리 정해진 일. 예: 문서 분류 → 필드 추출 → 검증</td><td>필요한 단계 수와 순서를 미리 알 수 없는 일. 예: 버그 원인 찾기</td></tr>
        <tr><td>예측 가능성</td><td>높음. 같은 입력이면 같은 경로</td><td>낮음. 입력마다 경로가 달라짐</td></tr>
        <tr><td>감사<span class="en">(audit)</span></td><td>경로가 고정되어 단계별 기록과 검증이 쉬움</td><td>경로가 달라 기록 설계가 더 필요함</td></tr>
        <tr><td>비용·지연</td><td>호출 수가 정해져 있어 예측 가능</td><td>호출 수가 늘어날 수 있음. 횟수·예산 한도 필요</td></tr>
      </table></div>
      <ul>
        <li>판단 기준: 업무 요구사항, 오류를 어디까지 허용하는지, 감사 요구</li>
        <li>가장 단순하게 충분한 구조부터. 단계가 정해져 있으면 워크플로, 정해지지 않으면 에이전트</li>
        <li>한 시스템 안에서 섞어 쓸 수 있음. 예: 고정 워크플로의 한 단계에서만 에이전트가 조사</li>
      </ul>
      <h4>② 오케스트레이터와 하위 에이전트</h4>
      <div class="fig"><b>오케스트레이터-하위 에이전트 구성</b><br>
오케스트레이터&nbsp;&nbsp;<span class="an">← 작업을 나누고 결과를 모음</span><br>
&nbsp;├─ 하위 에이전트 A: 로그 분석&nbsp;&nbsp;<span class="an">← 자기 컨텍스트에서 작업, 요약만 돌려줌</span><br>
&nbsp;├─ 하위 에이전트 B: 코드 검색<br>
&nbsp;└─ 하위 에이전트 C: 테스트 실행
      </div>
      <ul>
        <li>나누는 기준: 서로 독립적이고, 중간 결과가 많아 컨텍스트를 크게 차지하는 하위 작업</li>
        <li>얻는 것: 컨텍스트 분리, 병렬 실행, 하위 작업별 지시와 도구 제한</li>
        <li>나누지 않는 경우: 단계마다 앞 결과에 강하게 의존하는 순차 작업. 나누면 전달 과정에서 정보가 빠짐</li>
      </ul>
      <div class="callout">📖 <b>용어 카드</b>
        <ul>
          <li><b>오케스트레이터(orchestrator)</b>: 작업을 나눠 하위 에이전트에 맡기고 결과를 모으는 상위 에이전트</li>
          <li><b>감사(audit)</b>: 누가 언제 무엇을 했는지 기록하고 나중에 확인하는 일</li>
        </ul>
      </div>`},

    {type:"concept", kind:"CONCEPT · 개념 설명", h:"실행 환경 선택",
     html:`<h4>① 두 가지 실행 환경</h4>
      <div class="tbl"><table>
        <tr><th>구분</th><th>직접 운영하는 실행 구조<span class="en">(self-hosted harness)</span></th><th>Claude Managed Agents</th></tr>
        <tr><td>정체</td><td>Messages API로 직접 만든 반복 실행 코드, 또는 내 서버에서 돌리는 Agent SDK</td><td>Anthropic이 운영하는 실행 구조. 클라우드 샌드박스나 자체 호스팅 샌드박스에서 실행</td></tr>
        <tr><td>맞는 일</td><td>실행 반복을 세밀하게 통제해야 하는 일</td><td>오래 걸리는 작업, 비동기 작업</td></tr>
        <tr><td>직접 맡는 것</td><td>반복 실행, 도구 실행 환경, 격리, 상태 저장</td><td>에이전트 정의와 권한 정책. 실행 인프라는 관리형</td></tr>
        <tr><td>상태</td><td>대화 기록을 직접 저장하고 매 요청에 보냄</td><td>세션이 서버에 남음. 직접 지울 때까지 기록 유지</td></tr>
      </table></div>
      <h4>② Managed Agents 구성 요소</h4>
      <div class="tbl kv"><table>
        <tr><th>요소</th><th>내용</th></tr>
        <tr><td>에이전트<span class="en">(Agent)</span></td><td>모델, 시스템 프롬프트, 도구, MCP 서버, 스킬. 한 번 만들고 ID로 재사용</td></tr>
        <tr><td>환경<span class="en">(Environment)</span></td><td>세션이 실행될 곳. Anthropic 관리 클라우드 샌드박스 또는 자체 호스팅 샌드박스</td></tr>
        <tr><td>세션<span class="en">(Session)</span></td><td>환경 안에서 실행 중인 에이전트 하나</td></tr>
        <tr><td>이벤트<span class="en">(Events)</span></td><td>앱과 에이전트가 주고받는 메시지. 사용자 입력, 도구 결과, 상태 알림</td></tr>
      </table></div>
      <h4>③ 선택 기준</h4>
      <ul>
        <li>데이터 보관 규정이 엄격함: Managed Agents는 세션 기록이 서버에 남음. 무보관(ZDR) 대상이 아님. 예외는 서비스 전체를 자체 인프라에서 운영하는 자체 호스팅 Claude Managed Agents뿐. 샌드박스만 자체 호스팅하면 기록은 그대로 Anthropic 서비스에 남음</li>
        <li>반복 실행의 단계마다 사람 승인이나 자체 검증을 끼워야 함: 직접 운영하는 실행 구조가 유리</li>
        <li>몇 시간씩 도는 작업을 서버 관리 없이 돌려야 함: Managed Agents</li>
      </ul>
      <p class="cap">출처: <a href="https://platform.claude.com/docs/ko/managed-agents/overview" target="_blank" rel="noopener">Claude Managed Agents 개요 ↗</a>, <a href="https://platform.claude.com/docs/ko/managed-agents/choosing-an-environment" target="_blank" rel="noopener">환경 선택 ↗</a>. Managed Agents는 베타 기능</p>
      <div class="callout">📖 <b>용어 카드</b>
        <ul>
          <li><b>샌드박스(sandbox)</b>: 다른 시스템에 영향을 주지 않도록 격리된 실행 공간</li>
          <li><b>무보관(ZDR, zero data retention)</b>: 요청과 응답을 처리 후 저장하지 않는 계약 조건</li>
        </ul>
      </div>`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 1: Fixed claims pipeline", ts:"1.1",
     q:`An insurer processes every incoming claim the same way: classify the claim type, extract eight fields, check the fields against the policy record, and write a decision note. Regulators require that each run can be audited step by step, and a wrong field must be caught before the note is written. A developer proposes giving one autonomous agent all the tools and letting it decide the order. Which architecture BEST fits these requirements?`,
     ko:`보험사는 들어오는 모든 청구를 같은 방식으로 처리함. 청구 유형 분류, 필드 8개 추출, 보험 계약 기록과 필드 대조, 결정 메모 작성 순서임. 규제 기관은 실행마다 단계별 감사가 가능할 것을 요구하고, 잘못된 필드는 메모 작성 전에 걸러져야 함. 한 개발자가 자율 에이전트 하나에 모든 도구를 주고 순서를 맡기자고 제안함. 이 요구사항에 가장 적합한 구조는 무엇인가?`,
     opts:[
       {t:`A code-defined workflow that runs the four steps in order, with a validation check after extraction.`, ko:`네 단계를 순서대로 실행하고 추출 뒤에 검증 단계를 둔 코드 정의 워크플로`, ok:true},
       {t:`A single autonomous agent with all tools, plus a system prompt telling it to follow the four steps.`, ko:`모든 도구를 가진 자율 에이전트 하나와 네 단계를 따르라는 시스템 프롬프트`},
       {t:`An orchestrator that spawns a subagent per claim and lets each subagent choose its own steps.`, ko:`청구마다 하위 에이전트를 만들고 각 하위 에이전트가 단계를 스스로 고르게 하는 오케스트레이터`},
       {t:`A single agent on the most capable model, so it is less likely to skip the validation step.`, ko:`검증 단계를 건너뛸 가능성이 낮도록 가장 역량 높은 모델을 쓰는 에이전트 하나`}
     ],
     explain:{ good:`단계와 순서가 미리 정해져 있고 단계별 감사와 추출 뒤 검증이 필수인 일은 워크플로가 맞음. 경로가 코드로 고정되므로 실행마다 같은 단계가 기록되고, 검증 단계가 반드시 실행됨.`,
       wrongs:[`<b>B:</b> 프롬프트로 순서를 지시해도 실제 순서는 모델이 정함. 검증이 반드시 실행된다는 보장이 없음.`,
               `<b>C:</b> 정해진 절차에 하위 에이전트마다 다른 경로를 허용하면 감사가 더 어려워짐.`,
               `<b>D:</b> 더 좋은 모델도 단계 실행을 보장하지 못함. 구조 문제를 모델로 풀려는 선택.`]},
     principle:"원칙 ① 결정적 통제",
     hint:`단계가 미리 정해져 있는지, 그리고 감사 요구가 무엇을 뜻하는지 생각할 것.`,
     why:{ q:`이 상황에서 정답을 결정하는 근거는 무엇인가?`,
       opts:[ {t:`순서가 고정된 절차이고 단계별 감사와 필수 검증이 요구되기 때문임`, ok:true},
              {t:`워크플로가 에이전트보다 항상 비용이 낮기 때문임`},
              {t:`자율 에이전트는 보험 업무에 쓸 수 없다는 규정이 있기 때문임`},
              {t:`도구가 네 개 이하이면 에이전트를 만들 수 없기 때문임`} ],
       explain:`경로가 정해진 일에 자율성을 주면 예측 가능성과 감사 가능성만 잃음. 요구사항이 구조를 정함.` }},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 2: Overnight migration agent", ts:"1.1",
     q:`A team wants an agent that upgrades a large codebase overnight. It reads files, runs commands and tests in an isolated environment, and may run for several hours without anyone watching. The team does not want to build or operate the sandbox, the agent loop, or session storage themselves. Their data policy allows session transcripts to be stored by the provider. Which execution environment BEST fits?`,
     ko:`팀은 큰 코드베이스를 밤사이 업그레이드하는 에이전트를 원함. 에이전트는 격리된 환경에서 파일을 읽고 명령과 테스트를 실행하며, 지켜보는 사람 없이 몇 시간 동안 돌 수 있음. 팀은 샌드박스, 에이전트 반복 실행, 세션 저장을 직접 만들거나 운영하고 싶지 않음. 데이터 정책상 제공자가 세션 기록을 보관해도 됨. 가장 적합한 실행 환경은 무엇인가?`,
     opts:[
       {t:`Claude Managed Agents, with an agent definition and an Anthropic-managed cloud environment.`, ko:`에이전트 정의와 Anthropic 관리 클라우드 환경을 쓰는 Claude Managed Agents`, ok:true},
       {t:`A custom Messages API loop on a developer laptop that stays open overnight.`, ko:`밤새 켜 둔 개발자 노트북에서 돌리는 Messages API 직접 반복 실행`},
       {t:`A single long Messages API request with a very large max_tokens value.`, ko:`max_tokens 값을 아주 크게 준 Messages API 요청 한 번`},
       {t:`The Message Batches API, submitting each file as a separate request.`, ko:`파일마다 요청을 따로 넣는 Message Batches API`}
     ],
     explain:{ good:`오래 걸리고 지켜보는 사람이 없는 비동기 작업이며, 실행 인프라를 직접 운영하지 않으려는 상황임. Managed Agents가 실행 구조와 샌드박스, 세션 상태를 맡음. 세션 기록 보관이 허용된다는 조건도 충족됨.`,
       wrongs:[`<b>B:</b> 실행 환경과 상태 저장을 직접 운영하는 방식이고, 노트북이 꺼지면 작업이 끊김.`,
               `<b>C:</b> 요청 한 번은 도구를 실행하는 반복 구조가 아님. 명령 실행과 테스트를 할 수 없음.`,
               `<b>D:</b> 배치는 서로 독립된 요청을 비동기로 처리하는 기능임. 파일 사이를 오가는 작업 흐름을 만들 수 없음.`]},
     principle:"원칙 ③ 원인 층 찾기",
     hint:`누가 실행 환경을 운영하는지, 작업이 얼마나 오래 걸리는지 확인할 것.`}
  ]},

  /* ================= CH 2 Agent SDK 구성과 훅 ================= */
  { id:"d1l2", ch:"CH 2", obj:"1.2", title:"Agent SDK 구성과 훅", steps:[
    {type:"concept", kind:"CONCEPT · 개념 설명", h:"Agent SDK의 구성",
     html:`<h4>① Agent SDK</h4>
      <ul>
        <li>Claude Code와 같은 에이전트 실행 구조를 내 프로그램에서 쓰게 해 주는 라이브러리. Python과 TypeScript 제공</li>
        <li>반복 실행, 기본 도구(파일 읽기·쓰기, 명령 실행, 검색), 권한 검사, 컨텍스트 압축을 SDK가 처리</li>
      </ul>
      <h4>② 주요 옵션</h4>
      <pre>options = ClaudeAgentOptions(
    system_prompt="You review pull requests.",   <span class="an">← 에이전트 지시</span>
    allowed_tools=["Read", "Grep"],              <span class="an">← 묻지 않고 허용할 도구</span>
    disallowed_tools=["Bash(rm *)"],             <span class="an">← 항상 거부할 도구</span>
    permission_mode="default",                   <span class="an">← 권한 모드</span>
    agents={"tester": AgentDefinition(           <span class="an">← 하위 에이전트 정의</span>
        description="Runs the test suite",
        prompt="Run tests and report failures.",
        tools=["Bash", "Read"])},
    hooks={"PreToolUse": [HookMatcher(matcher="Write|Edit",
                                      hooks=[protect_env_files])]},
    max_turns=30,                                <span class="an">← 반복 횟수 한도</span>
    max_budget_usd=5.0)                          <span class="an">← 예상 비용 한도</span></pre>
      <ul>
        <li><code>max_turns</code>, <code>max_budget_usd</code>에 걸리면 결과 메시지(ResultMessage)의 종류가 <code>error_max_turns</code>, <code>error_max_budget_usd</code>로 끝남. 성공은 <code>success</code></li>
        <li>하위 에이전트 정의의 <code>description</code>은 Claude가 언제 그 하위 에이전트를 부를지 판단하는 근거</li>
      </ul>
      <h4>③ 권한 판단 순서</h4>
      <div class="flow"><span class="nd">① 훅<small>거부하거나 넘김</small></span><span class="ar">→</span><span class="nd">② 거부 규칙<small>bypass 모드에서도 적용</small></span><span class="ar">→</span><span class="nd">③ 확인 규칙<small>콜백으로 확인</small></span><span class="ar">→</span><span class="nd">④ 권한 모드</span><span class="ar">→</span><span class="nd">⑤ 허용 규칙·콜백</span></div>
      <ul>
        <li>훅이 허용을 돌려줘도 거부 규칙과 확인 규칙 검사는 그대로 진행됨</li>
        <li>거부 규칙은 모든 권한 검사를 건너뛰는 <code>bypassPermissions</code> 모드에서도 적용됨</li>
      </ul>
      <p class="cap">출처: <a href="https://code.claude.com/docs/ko/agent-sdk/agent-loop" target="_blank" rel="noopener">에이전트 반복 실행 ↗</a>, <a href="https://code.claude.com/docs/ko/agent-sdk/permissions" target="_blank" rel="noopener">권한 ↗</a></p>
      <div class="callout">📖 <b>용어 카드</b>
        <ul>
          <li><b>라이브러리(library)</b>: 내 코드에서 불러 쓰는 남이 만든 코드 묶음</li>
          <li><b>콜백(callback)</b>: 특정 상황이 되면 SDK가 대신 호출해 주는, 내가 등록한 함수</li>
        </ul>
      </div>`},

    {type:"concept", kind:"CONCEPT · 개념 설명", h:"훅으로 동작 보장하기",
     html:`<h4>① 훅</h4>
      <ul>
        <li>에이전트 실행 중 정해진 시점에 내 코드가 실행되는 장치. 모델 판단과 상관없이 항상 실행됨</li>
        <li>프롬프트의 지시는 모델이 따를 가능성을 높일 뿐임. 반드시 지켜야 하는 규칙은 훅이나 권한 규칙으로</li>
      </ul>
      <div class="tbl"><table>
        <tr><th>훅 이벤트</th><th>실행 시점</th><th>쓰임 예</th></tr>
        <tr><td><code>PreToolUse</code></td><td>도구 실행 직전</td><td>위험한 명령 차단, 입력 수정, 승인 요청</td></tr>
        <tr><td><code>PostToolUse</code></td><td>도구 실행 직후</td><td>변경 기록 남기기, 결과에 정보 덧붙이기</td></tr>
        <tr><td><code>UserPromptSubmit</code></td><td>사용자 입력이 들어올 때</td><td>입력 검사, 맥락 추가</td></tr>
        <tr><td><code>Stop</code></td><td>에이전트가 멈출 때</td><td>세션 상태 저장, 마무리 점검</td></tr>
        <tr><td><code>SubagentStart</code>, <code>SubagentStop</code></td><td>하위 에이전트 시작·종료</td><td>병렬 작업 추적, 결과 모으기</td></tr>
        <tr><td><code>PreCompact</code></td><td>컨텍스트 압축 직전</td><td>압축 전 전체 기록 보관</td></tr>
      </table></div>
      <h4>② PreToolUse 훅의 결정</h4>
      <pre>async def protect_env_files(input_data, tool_use_id, context):
    path = input_data["tool_input"].get("file_path", "")
    if path.endswith(".env"):
        return {"hookSpecificOutput": {
            "hookEventName": "PreToolUse",
            "permissionDecision": "deny",                  <span class="an">← 실행 차단</span>
            "permissionDecisionReason": "Cannot modify .env files"}}
    return {}                                              <span class="an">← 결정 없음. 다음 검사로</span></pre>
      <ul>
        <li>결정 값: <code>allow</code>, <code>deny</code>, <code>ask</code>, <code>defer</code></li>
        <li>훅 여러 개가 다른 결정을 내면 <code>deny</code>가 가장 우선</li>
        <li><code>matcher</code>: 훅이 적용될 도구 이름 패턴. 예: <code>"Write|Edit"</code>, <code>"Bash"</code></li>
        <li><code>updatedInput</code>: 도구 입력을 바꿔서 실행. 예: 파일 경로를 샌드박스 폴더로 변경</li>
      </ul>
      <h4>③ 요구사항별 장치</h4>
      <div class="tbl"><table>
        <tr><th>요구사항</th><th>장치</th></tr>
        <tr><td>특정 파일은 절대 수정하지 않음</td><td>거부 규칙 또는 <code>PreToolUse</code> 훅의 <code>deny</code></td></tr>
        <tr><td>모든 파일 변경을 감사 기록에 남김</td><td><code>PostToolUse</code> 훅</td></tr>
        <tr><td>돈이 나가는 도구는 사람이 승인</td><td><code>PreToolUse</code> 훅의 <code>ask</code> 또는 확인 규칙과 승인 콜백</td></tr>
        <tr><td>실행 비용 상한</td><td><code>max_budget_usd</code></td></tr>
        <tr><td>무한 반복 방지</td><td><code>max_turns</code></td></tr>
      </table></div>
      <p class="cap">출처: <a href="https://code.claude.com/docs/ko/agent-sdk/hooks" target="_blank" rel="noopener">Agent SDK 훅 ↗</a></p>`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 1: Audit log that sometimes misses writes", ts:"1.2",
     q:`A compliance team requires that every file an Agent SDK agent writes is recorded in an audit log. The current agent's system prompt says, "After every file write, call the log_change tool with the path." Reviews show that about one write in twenty is missing from the log, usually late in long sessions. Which change MOST reliably meets the requirement?`,
     ko:`컴플라이언스 팀은 Agent SDK 에이전트가 쓰는 모든 파일이 감사 기록에 남을 것을 요구함. 현재 에이전트의 시스템 프롬프트에는 "파일을 쓸 때마다 경로와 함께 log_change 도구를 호출할 것"이라고 적혀 있음. 검토 결과 파일 쓰기 20건 중 1건 정도가 기록에서 빠지며, 주로 긴 세션의 후반부에서 발생함. 요구사항을 가장 확실하게 충족하는 변경은 무엇인가?`,
     opts:[
       {t:`Register a PostToolUse hook matching Write and Edit that records the file path in the audit log.`, ko:`Write와 Edit에 맞춘 PostToolUse 훅을 등록해 파일 경로를 감사 기록에 남기기`, ok:true},
       {t:`Repeat the logging instruction at the end of the system prompt in capital letters.`, ko:`시스템 프롬프트 끝에 기록 지시를 대문자로 한 번 더 적기`},
       {t:`Lower max_turns so that sessions end before the model starts to forget the instruction.`, ko:`모델이 지시를 잊기 전에 세션이 끝나도록 max_turns 낮추기`},
       {t:`Ask the agent to list every file it wrote in its final message and parse that list.`, ko:`에이전트에게 마지막 메시지에서 쓴 파일을 모두 나열하게 하고 그 목록을 파싱하기`}
     ],
     explain:{ good:`도구가 실행된 뒤 항상 실행되는 PostToolUse 훅은 모델의 판단과 상관없이 모든 쓰기를 기록함. 요구사항이 "모든"이므로 모델이 따를 가능성에 기대는 방식으로는 충족할 수 없음.`,
       wrongs:[`<b>B:</b> 강조해도 여전히 모델이 따를지 말지에 달려 있음. 긴 세션에서 빠지는 문제는 그대로임.`,
               `<b>C:</b> 증상이 나타나는 구간을 줄일 뿐이고, 정상적인 긴 작업도 중간에 끊김.`,
               `<b>D:</b> 모델이 작성한 목록이므로 같은 누락이 생길 수 있음. 기록의 근거가 실제 도구 실행이 아님.`]},
     principle:"원칙 ① 결정적 통제",
     hint:`"모든 쓰기"를 보장하려면 모델의 판단이 끼어들지 않는 장치가 필요함.`,
     why:{ q:`이 상황에서 정답을 결정하는 근거는 무엇인가?`,
       opts:[ {t:`훅은 도구 실행 시점마다 코드로 실행되어 모델이 지시를 놓쳐도 빠지지 않기 때문임`, ok:true},
              {t:`PostToolUse 훅은 토큰을 쓰지 않아 비용이 줄기 때문임`},
              {t:`시스템 프롬프트는 긴 세션에서 삭제되기 때문임`},
              {t:`감사 기록은 반드시 Python으로 작성해야 하기 때문임`} ],
       explain:`필수 동작을 모델의 선택에 맡기면 확률의 문제가 됨. 훅은 실행 시점에 결정적으로 동작함.` }},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 2: Hook allow versus deny rule", ts:"1.2",
     q:`An agent runs in bypassPermissions mode inside a disposable container. The team added "Bash(git push *)" to disallowed_tools so that the agent can never push. A teammate also adds a PreToolUse hook that returns permissionDecision "allow" for every Bash command to speed things up. What happens when the agent tries to run git push origin main?`,
     ko:`에이전트가 일회용 컨테이너 안에서 bypassPermissions 모드로 실행됨. 팀은 에이전트가 절대 push하지 못하도록 disallowed_tools에 "Bash(git push *)"를 넣었음. 동료가 속도를 높이려고 모든 Bash 명령에 permissionDecision "allow"를 돌려주는 PreToolUse 훅도 추가함. 에이전트가 git push origin main을 실행하려 하면 어떻게 되는가?`,
     opts:[
       {t:`The call is denied, because deny rules are checked even after a hook allows and even in bypassPermissions mode.`, ko:`거부됨. 거부 규칙은 훅이 허용한 뒤에도, bypassPermissions 모드에서도 검사되기 때문`, ok:true},
       {t:`The call runs, because a hook decision overrides every rule that comes after it.`, ko:`실행됨. 훅의 결정이 뒤의 모든 규칙보다 우선하기 때문`},
       {t:`The call runs, because bypassPermissions skips both hooks and deny rules.`, ko:`실행됨. bypassPermissions는 훅과 거부 규칙을 모두 건너뛰기 때문`},
       {t:`The agent stops with an error, because a hook and a rule cannot target the same tool.`, ko:`에이전트가 오류로 멈춤. 훅과 규칙이 같은 도구를 대상으로 할 수 없기 때문`}
     ],
     explain:{ good:`권한 판단은 훅, 거부 규칙, 확인 규칙, 권한 모드 순서로 진행됨. 훅의 allow는 거부 규칙 검사를 건너뛰게 하지 않고, 거부 규칙은 bypassPermissions 모드에서도 적용됨. 그래서 push는 거부됨.`,
       wrongs:[`<b>B:</b> 훅의 allow가 거부·확인 규칙을 건너뛰지 않음.`,
               `<b>C:</b> bypassPermissions는 확인 절차를 생략하는 모드이며 거부 규칙은 그대로 적용됨.`,
               `<b>D:</b> 같은 도구에 훅과 규칙을 함께 둘 수 있음. 오류가 나지 않음.`]},
     principle:"원칙 ⑥ 최소 권한과 신뢰 경계",
     hint:`권한 판단 순서에서 거부 규칙이 어느 단계에 있고 어떤 모드에서 적용되는지 떠올릴 것.`}
  ]},

  /* ================= CH 3 에이전트 패턴 진단 ================= */
  { id:"d1l3", ch:"CH 3", obj:"1.3", title:"에이전트 패턴 진단", steps:[
    {type:"concept", kind:"CONCEPT · 개념 설명", h:"도구 사용 반복과 종료 조건",
     html:`<h4>① 도구 사용 반복 구조</h4>
      <pre>messages = [{"role": "user", "content": task}]
for turn in range(MAX_TURNS):                       <span class="an">← 횟수 한도</span>
    resp = client.messages.create(model=MODEL, max_tokens=4096,
                                  tools=TOOLS, messages=messages)
    messages.append({"role": "assistant", "content": resp.content})
    if resp.stop_reason != "tool_use":              <span class="an">← 도구 요청이 없으면 종료</span>
        break
    results = [run_tool(b) for b in resp.content if b.type == "tool_use"]
    messages.append({"role": "user", "content": results})   <span class="an">← 결과를 user 차례로</span></pre>
      <ul>
        <li>Claude가 도구를 요청하면 응답의 <code>stop_reason</code>이 <code>tool_use</code>. 도구를 실행하고 결과를 <code>tool_result</code> 블록으로 돌려줌</li>
        <li>결과 블록마다 요청 블록의 <code>tool_use_id</code>를 그대로 넣음. 한 응답에 도구 요청이 여러 개면 결과도 모두 한 메시지에 담음</li>
        <li>종료 판단은 <code>stop_reason</code>으로. 응답 글에 "완료" 같은 단어가 있는지로 판단하지 않음</li>
        <li>횟수 한도가 없으면 같은 도구를 계속 부르는 반복이 끝나지 않을 수 있음</li>
      </ul>
      <h4>② 종료 조건별 처리</h4>
      <div class="tbl"><table>
        <tr><th>stop_reason</th><th>뜻</th><th>반복 처리</th></tr>
        <tr><td><code>tool_use</code></td><td>도구 요청</td><td>도구 실행 후 계속</td></tr>
        <tr><td><code>end_turn</code></td><td>자연스럽게 답을 마침</td><td>종료</td></tr>
        <tr><td><code>max_tokens</code></td><td>출력 한도에 걸려 잘림</td><td>잘린 것으로 처리. 한도를 올리거나 이어서 생성</td></tr>
        <tr><td><code>pause_turn</code></td><td>서버 도구 반복이 횟수 한도에 걸림</td><td>받은 내용을 그대로 다시 보내 이어서 진행</td></tr>
        <tr><td><code>refusal</code></td><td>Claude가 응답을 거절</td><td><code>stop_details</code>로 범주 확인. 같은 요청을 대체 모델로 재시도. <code>reasoning_extraction</code>이면 프롬프트 수정</td></tr>
      </table></div>
      <p class="cap">출처: <a href="https://platform.claude.com/docs/ko/build-with-claude/handling-stop-reasons" target="_blank" rel="noopener">중지 이유 처리 ↗</a>, <a href="https://platform.claude.com/docs/ko/agents-and-tools/tool-use/handle-tool-calls" target="_blank" rel="noopener">도구 호출 처리 ↗</a></p>
      <div class="callout">📖 <b>용어 카드</b>
        <ul>
          <li><b>트레이스(trace)</b>: 에이전트가 한 요청, 도구 호출, 결과를 순서대로 남긴 실행 기록</li>
          <li><b>서버 도구(server tool)</b>: 웹 검색처럼 Anthropic 서버에서 실행되는 도구. 내 코드가 실행하는 도구는 클라이언트 도구</li>
        </ul>
      </div>`},

    {type:"concept", kind:"TOPIC · 주제 설명", h:"증상으로 빠진 패턴 찾기",
     html:`<h4>① 증상과 빠진 패턴</h4>
      <div class="tbl"><table>
        <tr><th>트레이스에서 보이는 증상</th><th>빠지거나 잘못 쓴 패턴</th><th>고치는 방법</th></tr>
        <tr><td>같은 도구를 끝없이 다시 부름</td><td>반복 종료 조건</td><td><code>stop_reason</code> 기준 종료, 횟수·예산 한도, 실패한 도구 결과에 원인 설명</td></tr>
        <tr><td>첫 도구 결과를 받은 뒤 작업이 끝남</td><td>반복 구조 자체</td><td>도구 결과를 돌려준 뒤 다시 모델을 부르는 반복</td></tr>
        <tr><td>하위 작업의 중간 기록이 주 대화를 채워 후반 품질이 떨어짐</td><td>하위 에이전트 분리</td><td>하위 작업을 하위 에이전트로. 주 대화에는 요약만</td></tr>
        <tr><td>다음 세션에서 앞서 정한 결정을 모름</td><td>메모리</td><td>세션 재개, 메모리 도구나 외부 저장소에 결정 기록</td></tr>
        <tr><td>긴 작업 후반에 초기 지시를 놓침</td><td>컨텍스트 윈도우 관리</td><td>압축, 서버 쪽 컨텍스트 편집(<code>clear_tool_uses</code>)으로 오래된 도구 결과 정리, 새 세션 시작</td></tr>
        <tr><td>도구 결과가 엉뚱한 요청에 연결됨</td><td>요청과 결과 짝 맞추기</td><td>결과마다 맞는 <code>tool_use_id</code></td></tr>
      </table></div>
      <h4>② 메모리의 범위</h4>
      <div class="tbl"><table>
        <tr><th>범위</th><th>방법</th><th>맞는 정보</th></tr>
        <tr><td>한 세션 안</td><td>대화 기록 자체</td><td>지금 작업의 진행 상황</td></tr>
        <tr><td>세션을 이어서</td><td>Agent SDK 세션 재개(resume), 분기(fork)</td><td>같은 작업을 나중에 계속할 때</td></tr>
        <tr><td>여러 세션에 걸쳐</td><td>메모리 도구, 데이터베이스 같은 외부 저장소</td><td>사용자 선호, 프로젝트 결정, 학습한 사실</td></tr>
      </table></div>
      <ul>
        <li>모든 기록을 계속 대화에 쌓으면 컨텍스트 비용이 늘고 품질이 떨어짐. 필요한 사실만 골라 저장하고 필요할 때 불러옴</li>
        <li>메모리 도구: Claude가 <code>/memories</code> 폴더의 파일을 읽고 쓰도록 요청하면 내 앱이 실제 저장을 실행하는 도구</li>
      </ul>
      <p class="cap">출처: <a href="https://code.claude.com/docs/ko/agent-sdk/subagents" target="_blank" rel="noopener">Agent SDK 하위 에이전트 ↗</a>, <a href="https://code.claude.com/docs/ko/agent-sdk/sessions" target="_blank" rel="noopener">세션 ↗</a>, <a href="https://platform.claude.com/docs/ko/agents-and-tools/tool-use/memory-tool" target="_blank" rel="noopener">메모리 도구 ↗</a></p>`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 1: Loop that never ends", ts:"1.3",
     q:`A custom agent loop keeps calling the model until the response text contains the word "DONE". In one trace, a search tool returns an empty list, and the agent calls the same search with the same arguments 140 times until the job is killed. The final answer never contained "DONE". Which change MOST directly corrects the design?`,
     ko:`직접 만든 에이전트 반복 구조는 응답 글에 "DONE"이라는 단어가 나올 때까지 모델을 계속 호출함. 한 트레이스에서 검색 도구가 빈 목록을 돌려주자 에이전트가 같은 인자로 같은 검색을 140번 호출했고 결국 작업이 강제 종료됨. 최종 답에는 "DONE"이 한 번도 나오지 않았음. 설계를 가장 직접적으로 바로잡는 변경은 무엇인가?`,
     opts:[
       {t:`End the loop based on stop_reason, add a turn limit, and return an explanatory result when the search finds nothing.`, ko:`stop_reason 기준으로 반복을 끝내고, 횟수 한도를 두고, 검색 결과가 없을 때 이유를 설명하는 결과를 돌려주기`, ok:true},
       {t:`Tell the model in the system prompt to always write "DONE" when it finishes.`, ko:`끝나면 항상 "DONE"을 쓰라고 시스템 프롬프트에 지시하기`},
       {t:`Switch to a more capable model that is less likely to repeat the same call.`, ko:`같은 호출을 반복할 가능성이 낮은 더 역량 높은 모델로 바꾸기`},
       {t:`Retry the search tool with exponential backoff whenever it returns an empty list.`, ko:`검색 도구가 빈 목록을 돌려줄 때마다 지수 백오프로 재시도하기`}
     ],
     explain:{ good:`종료를 응답 글의 단어로 판단한 것이 근본 결함임. 문서화된 신호인 stop_reason으로 종료하고, 횟수 한도로 최악의 경우를 막고, 빈 결과에 이유를 담아 모델이 다른 행동을 고를 수 있게 해야 함.`,
       wrongs:[`<b>B:</b> 여전히 모델이 특정 단어를 쓸지에 종료가 달려 있음. 한도 없는 반복도 그대로임.`,
               `<b>C:</b> 구조의 결함을 모델로 덮는 선택. 종료 조건이 없는 반복은 어떤 모델에서도 위험함.`,
               `<b>D:</b> 빈 결과는 일시 오류가 아님. 같은 결과를 다시 받는 호출만 늘어남.`]},
     principle:"원칙 ② 문서화된 API 의미",
     hint:`반복을 끝낼지 판단하는 신호가 무엇이어야 하는지 생각할 것.`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 2: Main context flooded by research", ts:"1.3", multi:2,
     q:`A research agent reads dozens of web pages per question. Traces show each page's full text staying in the main conversation, and answers late in the session ignore constraints that the user stated at the start. The agent must keep the user's constraints and produce a short cited summary. Which TWO changes BEST address the cause? (Select TWO.)`,
     ko:`리서치 에이전트가 질문마다 웹 페이지 수십 개를 읽음. 트레이스를 보면 페이지마다 전체 본문이 주 대화에 남아 있고, 세션 후반의 답변은 사용자가 처음에 밝힌 제약을 무시함. 에이전트는 사용자의 제약을 유지하면서 출처가 달린 짧은 요약을 만들어야 함. 원인을 가장 잘 해결하는 변경 두 가지는 무엇인가? (두 개 선택)`,
     opts:[
       {t:`Delegate page reading to a subagent that returns only the relevant findings with their sources.`, ko:`페이지 읽기를 하위 에이전트에 맡기고 관련 내용과 출처만 돌려받기`, ok:true},
       {t:`Use context editing to clear old tool results once they have been summarized.`, ko:`컨텍스트 편집으로 요약이 끝난 오래된 도구 결과 정리하기`, ok:true},
       {t:`Repeat the user's constraints in every tool description.`, ko:`사용자 제약을 모든 도구 설명에 반복해서 적기`},
       {t:`Raise max_tokens so that the final answer has room to mention every constraint.`, ko:`최종 답에 모든 제약을 언급할 여유가 있도록 max_tokens 올리기`},
       {t:`Lower the effort level so that the agent reads fewer pages.`, ko:`에이전트가 페이지를 덜 읽도록 노력 수준 낮추기`}
     ],
     explain:{ good:`원인은 도구 결과가 주 대화에 쌓여 앞부분 지시가 묻힌 것임. 하위 에이전트는 자기 컨텍스트에서 페이지를 읽고 요약만 돌려주며, 컨텍스트 편집으로 이미 쓴 도구 결과를 정리하면 컨텍스트가 다시 가벼워짐. 앱이 이전 도구 결과를 직접 고쳐 쓰면 최신 모델에서는 그 뒤의 사고 블록이 무효가 되므로 서버 쪽 기능을 씀.`,
       wrongs:[`<b>C:</b> 도구 설명이 길어져 컨텍스트가 더 늘어남. 쌓인 페이지 본문은 그대로임.`,
               `<b>D:</b> 출력 한도는 입력 쪽 컨텍스트 과부하와 관계없음.`,
               `<b>E:</b> 읽는 양이 줄어 품질이 떨어질 수 있고, 남은 결과가 쌓이는 구조는 그대로임.`]},
     principle:"원칙 ③ 원인 층 찾기",
     hint:`후반 품질 저하의 원인이 무엇이 쌓였기 때문인지부터 확인할 것.`}
  ]},

  /* ================= D1 미니테스트 ================= */
  { id:"d1test", type:"test", title:"D1 미니테스트 · 6문항", questions:[

    { ts:"1.1", lvl:"기초",
      q:`A support team wants Claude to answer billing questions. Every request follows the same path: look up the account, fetch the last three invoices, and draft a reply that a human approves. The team needs predictable latency and cost per request. What is the MOST appropriate design?`,
      ko:`지원팀은 Claude가 청구 관련 질문에 답하길 원함. 모든 요청이 같은 경로를 따름. 계정 조회, 최근 청구서 세 건 조회, 사람이 승인할 답장 초안 작성 순서임. 팀은 요청마다 예측 가능한 지연 시간과 비용이 필요함. 가장 적절한 설계는 무엇인가?`,
      opts:[
        {t:`A fixed workflow that calls the two lookups in code and then asks Claude to draft the reply.`, ko:`두 조회를 코드에서 호출한 뒤 Claude에게 답장 초안을 요청하는 고정 워크플로`, ok:true},
        {t:`An autonomous agent that decides which lookups to run for each question.`, ko:`질문마다 어떤 조회를 할지 스스로 정하는 자율 에이전트`},
        {t:`An orchestrator with one subagent per invoice so the lookups run in parallel.`, ko:`조회가 병렬로 실행되도록 청구서마다 하위 에이전트를 두는 오케스트레이터`},
        {t:`A Managed Agents session per request so the provider handles the lookups.`, ko:`조회를 제공자가 처리하도록 요청마다 Managed Agents 세션 사용`}
      ],
      explain:{ good:`경로가 항상 같고 비용·지연 예측이 필요하므로 코드가 순서를 정하는 워크플로가 맞음. 조회는 코드에서 결정적으로 실행하고 Claude는 초안 작성만 맡음.`,
        wrongs:[`<b>B:</b> 정해진 경로에 자율성을 주면 호출 수와 비용이 요청마다 달라짐.`,
                `<b>C:</b> 조회 두 번에 하위 에이전트를 두면 구조만 복잡해지고 비용이 늘어남.`,
                `<b>D:</b> 오래 걸리는 비동기 작업용 실행 환경임. 짧은 고정 절차에는 맞지 않음.`]},
      principle:"원칙 ① 결정적 통제" },

    { ts:"1.1", lvl:"실전",
      q:`A legal-tech company is building an agent that reviews contracts. A regulated customer requires that conversation data is not retained by the model provider after processing, and that every tool call is approved by the customer's own policy engine before it runs. Which execution environment BEST meets these constraints?`,
      ko:`리걸테크 회사가 계약서를 검토하는 에이전트를 만들고 있음. 규제 대상 고객은 처리 후 모델 제공자가 대화 데이터를 보관하지 않을 것, 그리고 모든 도구 호출이 실행 전에 고객사 자체 정책 엔진의 승인을 받을 것을 요구함. 이 제약을 가장 잘 충족하는 실행 환경은 무엇인가?`,
      opts:[
        {t:`A self-hosted harness built on the Agent SDK or Messages API, with a PreToolUse check that calls the policy engine.`, ko:`정책 엔진을 호출하는 PreToolUse 검사를 둔, Agent SDK나 Messages API로 만든 직접 운영 실행 구조`, ok:true},
        {t:`Claude Managed Agents in an Anthropic-managed cloud environment, with the policy described in the system prompt.`, ko:`정책을 시스템 프롬프트에 설명한, Anthropic 관리 클라우드 환경의 Claude Managed Agents`},
        {t:`The Message Batches API, so that requests are processed asynchronously without stored sessions.`, ko:`저장되는 세션 없이 비동기로 처리되도록 Message Batches API 사용`},
        {t:`Claude Code in bypassPermissions mode on the customer's laptop.`, ko:`고객 노트북에서 bypassPermissions 모드로 실행하는 Claude Code`}
      ],
      explain:{ good:`Managed Agents의 클라우드 세션은 기록이 서버에 남아 무보관 조건에 맞지 않음. 직접 운영하는 실행 구조에서는 무보관 계약을 적용할 수 있고, 도구 실행 직전 훅에서 고객 정책 엔진을 호출해 승인을 강제할 수 있음.`,
        wrongs:[`<b>B:</b> 세션 기록이 보관되고, 정책을 프롬프트로 설명해도 승인이 강제되지 않음.`,
                `<b>C:</b> 배치는 도구를 실행하는 에이전트 반복 구조가 아님.`,
                `<b>D:</b> 승인 절차를 없애는 모드라 요구사항과 정반대임.`]},
      principle:"원칙 ⑥ 최소 권한과 신뢰 경계" },

    { ts:"1.2", lvl:"기초",
      q:`An Agent SDK agent must never delete files outside the project's tmp/ folder, no matter what instructions appear in files it reads. Where should this rule be enforced?`,
      ko:`Agent SDK 에이전트는 읽은 파일에 어떤 지시가 있더라도 프로젝트의 tmp/ 폴더 밖의 파일을 절대 삭제해서는 안 됨. 이 규칙은 어디에서 강제해야 하는가?`,
      opts:[
        {t:`In a PreToolUse hook or deny rule that blocks delete commands targeting paths outside tmp/.`, ko:`tmp/ 밖의 경로를 대상으로 하는 삭제 명령을 막는 PreToolUse 훅이나 거부 규칙`, ok:true},
        {t:`In the system prompt, stated as the agent's most important rule.`, ko:`가장 중요한 규칙으로 적은 시스템 프롬프트`},
        {t:`In the description of the subagent that performs cleanup.`, ko:`정리 작업을 하는 하위 에이전트의 설명`},
        {t:`In a Stop hook that checks for deleted files after the run ends.`, ko:`실행이 끝난 뒤 삭제된 파일을 확인하는 Stop 훅`}
      ],
      explain:{ good:`"어떤 지시가 있더라도"라는 조건은 모델이 조작될 수 있음을 전제함. 도구 실행 직전에 코드로 검사하는 훅이나 거부 규칙만이 결정적으로 막을 수 있음.`,
        wrongs:[`<b>B:</b> 파일 안의 지시가 프롬프트를 이길 수 있음. 강제 수단이 아님.`,
                `<b>C:</b> 설명은 언제 부를지 정하는 데 쓰임. 권한을 제한하지 않음.`,
                `<b>D:</b> 이미 삭제된 뒤에 확인하는 것이라 예방이 되지 않음.`]},
      principle:"원칙 ① 결정적 통제" },

    { ts:"1.2", lvl:"실전", multi:2,
      q:`A team's Agent SDK agent sometimes spends far more than expected on hard tickets, and once looped for hours. Finance wants a hard stop on spend per run, and the team wants to know in code whether a run finished or hit a limit. Which TWO changes BEST meet these needs? (Select TWO.)`,
      ko:`한 팀의 Agent SDK 에이전트가 어려운 티켓에서 예상보다 훨씬 많은 비용을 쓸 때가 있고, 한 번은 몇 시간 동안 반복됨. 재무팀은 실행당 비용에 확실한 상한을 원하고, 팀은 실행이 끝났는지 한도에 걸렸는지 코드에서 알고 싶어 함. 이 요구를 가장 잘 충족하는 변경 두 가지는 무엇인가? (두 개 선택)`,
      opts:[
        {t:`Set max_budget_usd and max_turns on the agent options.`, ko:`에이전트 옵션에 max_budget_usd와 max_turns 설정하기`, ok:true},
        {t:`Check the ResultMessage subtype for success, error_max_turns, or error_max_budget_usd.`, ko:`ResultMessage의 subtype이 success, error_max_turns, error_max_budget_usd 중 무엇인지 확인하기`, ok:true},
        {t:`Ask the agent in the system prompt to stop when it thinks it has spent too much.`, ko:`비용을 너무 많이 썼다고 판단하면 멈추라고 시스템 프롬프트로 요청하기`},
        {t:`Parse the final assistant text for the word "finished" to detect success.`, ko:`최종 응답 글에서 "finished"라는 단어를 찾아 성공 여부 판단하기`},
        {t:`Run every ticket on the smallest model so that costs cannot grow.`, ko:`비용이 늘 수 없도록 모든 티켓을 가장 작은 모델로 실행하기`}
      ],
      explain:{ good:`비용과 반복 횟수의 상한은 SDK 옵션으로 강제하고, 실행 결과는 결과 메시지의 종류로 구분함. 둘 다 모델 판단과 관계없이 동작함.`,
        wrongs:[`<b>C:</b> 모델은 실제 비용을 알지 못하며, 멈출지는 여전히 모델 판단임.`,
                `<b>D:</b> 응답 글의 단어는 문서화된 결과 신호가 아님.`,
                `<b>E:</b> 상한이 생기지 않고 어려운 티켓의 품질만 떨어짐.`]},
      principle:"원칙 ② 문서화된 API 의미" },

    { ts:"1.3", lvl:"기초",
      q:`In a trace, the model requests two tools in one response. The harness runs both, then sends back only the first tool_result and drops the second. On the next turn, the model calls the second tool again. Which defect does this trace show?`,
      ko:`한 트레이스에서 모델이 한 응답에서 도구 두 개를 요청함. 실행 구조는 두 도구를 모두 실행했지만 첫 번째 tool_result만 돌려보내고 두 번째는 빠뜨림. 다음 차례에서 모델이 두 번째 도구를 다시 호출함. 이 트레이스가 보여 주는 결함은 무엇인가?`,
      opts:[
        {t:`Every tool_use block needs a matching tool_result, returned together in the next user message.`, ko:`모든 tool_use 블록에는 짝이 맞는 tool_result가 필요하며 다음 user 메시지에 함께 돌려줘야 함`, ok:true},
        {t:`Parallel tool calls are not supported, so the model should be told to call one tool at a time.`, ko:`병렬 도구 호출은 지원되지 않으므로 한 번에 도구 하나만 부르라고 지시해야 함`},
        {t:`The second tool's description is unclear, so the model keeps choosing it.`, ko:`두 번째 도구 설명이 불명확해서 모델이 그 도구를 계속 고름`},
        {t:`The harness should raise max_tokens so that both results fit in one response.`, ko:`두 결과가 한 응답에 들어가도록 max_tokens를 올려야 함`}
      ],
      explain:{ good:`한 응답의 도구 요청마다 같은 tool_use_id를 가진 결과를 다음 user 메시지에 모두 담아야 함. 결과가 빠지면 모델은 그 요청이 처리되지 않은 것으로 보고 다시 부름.`,
        wrongs:[`<b>B:</b> 병렬 도구 호출은 지원됨. 결함은 결과를 빠뜨린 실행 구조에 있음.`,
                `<b>C:</b> 모델은 결과를 받지 못해 다시 부른 것임. 도구 선택 문제가 아님.`,
                `<b>D:</b> 도구 결과는 내가 보내는 입력임. 출력 한도와 관계없음.`]},
      principle:"원칙 ② 문서화된 API 의미" },

    { ts:"1.3", lvl:"실전",
      q:`A coding assistant built on the Agent SDK helps the same developer across many days. Each new session starts by re-reading the whole repository, and it keeps proposing a library the developer rejected last week. The developer wants decisions to carry over without loading every past transcript. What is the MOST appropriate fix?`,
      ko:`Agent SDK로 만든 코딩 도우미가 같은 개발자를 여러 날에 걸쳐 도움. 새 세션마다 저장소 전체를 다시 읽고, 개발자가 지난주에 거절한 라이브러리를 계속 제안함. 개발자는 지난 기록을 모두 불러오지 않고도 결정 사항이 이어지길 원함. 가장 적절한 해결책은 무엇인가?`,
      opts:[
        {t:`Store accepted and rejected decisions in persistent memory and load them when a session starts.`, ko:`채택하거나 거절한 결정을 영구 메모리에 저장하고 세션이 시작될 때 불러오기`, ok:true},
        {t:`Append every previous session's full transcript to the system prompt of each new session.`, ko:`새 세션마다 이전 세션의 전체 기록을 모두 시스템 프롬프트에 붙이기`},
        {t:`Switch to a model with a larger context window so that more history fits in each session.`, ko:`세션마다 더 많은 기록이 들어가도록 컨텍스트 윈도우가 더 큰 모델로 바꾸기`},
        {t:`Ask the developer to restate the rejected libraries at the start of every new session.`, ko:`새 세션을 시작할 때마다 거절한 라이브러리를 개발자가 다시 말하게 하기`}
      ],
      explain:{ good:`세션을 넘어 유지할 정보는 필요한 사실만 골라 메모리 도구나 프로젝트 저장소 같은 영구 저장소에 두고 필요할 때 불러오는 메모리 패턴이 맞음. 전체 기록을 다시 싣지 않아 컨텍스트 비용도 늘지 않음.`,
        wrongs:[`<b>B:</b> 컨텍스트 비용이 계속 늘고 오래된 내용이 지시를 묻음.`,
                `<b>C:</b> 창이 커져도 이전 세션 내용은 자동으로 들어오지 않음.`,
                `<b>D:</b> 사람이 매번 기억을 대신하는 방식이라 문제를 해결하지 못함.`]},
      principle:"원칙 ③ 원인 층 찾기" }
  ]}
]};
