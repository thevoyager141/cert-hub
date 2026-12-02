/* PART 02: 애플리케이션과 통합 (D2, 20%) */
window.CCAO.p2 = { id:"p2", lessons:[

  /* ================= CH 1 Messages API 동작 ================= */
  { id:"d2l1", ch:"CH 1", obj:"2.1", title:"Messages API 요청과 스트리밍", steps:[
    {type:"concept", kind:"PART BRIEFING · 파트 설명", h:"PART 02 · 애플리케이션과 통합",
     html:`<h4>① 다루는 영역</h4>
      <ul>
        <li>단원: D2 애플리케이션과 통합<span class="en">(Applications and Integration)</span></li>
        <li>주제: Messages API 요청과 응답의 구조, 앱과 Claude 사이의 경계, 설정 파일과 배포 주기, 오류와 스트리밍 장애 처리</li>
        <li>출제 비중: 20%로 가장 큼. 모의고사 70문항 중 14문항</li>
      </ul>
      <h4>② 챕터 구성</h4>
      <div class="tbl kv"><table>
        <tr><th>챕터</th><th>주제</th><th>시험 가이드 평가 항목</th></tr>
        <tr><td>CH 1</td><td>[[Messages API 요청과 스트리밍|d2l1]]</td><td>Messages API 동작<span class="en">(Messages API Mechanics)</span></td></tr>
        <tr><td>CH 2</td><td>[[사용 환경과 애플리케이션 경계|d2l2]]</td><td>애플리케이션 경계와 사용 환경별 동작<span class="en">(Application Boundary and Surface Behavior)</span></td></tr>
        <tr><td>CH 3</td><td>[[설정 파일과 개발 주기|d2l3]]</td><td>설정과 개발 주기 통합<span class="en">(Configuration and SDLC Integration)</span></td></tr>
        <tr><td>CH 4</td><td>[[오류 처리와 복원력|d2l4]]</td><td>통합 복원력<span class="en">(Integration Resilience)</span></td></tr>
      </table></div>
      <h4>③ 출제 형태</h4>
      <ul>
        <li>상황: 요청 JSON, 응답 처리 코드, 오류 출력, 설정 파일 목록</li>
        <li>질문
          <ul>
            <li>결함을 가장 직접 고치는 변경은?<span class="en">(Which change MOST directly fixes the defect?)</span></li>
            <li>이 설정이 적용되는 환경은?<span class="en">(Which value takes effect in CI?)</span></li>
            <li>재시도해야 하는 오류는?<span class="en">(Which errors should be retried?)</span></li>
          </ul>
        </li>
        <li>자주 나오는 오답
          <ul>
            <li>잘림을 출력 한도 늘리기로만 해결</li>
            <li>모든 오류를 같은 방식으로 재시도</li>
            <li>브라우저 코드에서 API 직접 호출</li>
          </ul>
        </li>
      </ul>
      <h4>④ 연계</h4>
      <ul>
        <li>공식 준비 강좌: <a href="https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use" target="_blank" rel="noopener">모듈 2<span class="en">(Production-Grade Prompting, Agents &amp; Tool Use)</span> ↗</a>, <a href="https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security" target="_blank" rel="noopener">모듈 4<span class="en">(Production Engineering, Evals &amp; Security)</span> ↗</a></li>
        <li>공식 문서: <a href="https://platform.claude.com/docs/ko/build-with-claude/working-with-messages" target="_blank" rel="noopener">Messages API 사용 ↗</a>, <a href="https://platform.claude.com/docs/ko/build-with-claude/streaming" target="_blank" rel="noopener">스트리밍 ↗</a></li>
      </ul>`},

    {type:"concept", kind:"CONCEPT · 개념 설명", h:"요청과 응답의 구조",
     html:`<h4>① 요청</h4>
      <pre>{
  "model": "claude-sonnet-5-5",                  <span class="an">← 모델 ID</span>
  "max_tokens": 2048,                           <span class="an">← 출력 토큰 상한</span>
  "system": "You answer billing questions.",    <span class="an">← 시스템 프롬프트. messages 밖에 둠</span>
  "messages": [
    {"role": "user", "content": "Why was I charged twice?"},
    {"role": "assistant", "content": "Let me check..."},
    {"role": "user", "content": [
      {"type": "image", "source": {"type": "file", "file_id": "file_01..."}},
      {"type": "text", "text": "This is the receipt."}]}
  ]
}</pre>
      <ul>
        <li>무상태<span class="en">(stateless)</span>: 서버가 대화를 기억하지 않음. 이어지는 대화는 매 요청에 전체 기록을 다시 보냄</li>
        <li>응답의 <code>content</code>를 다음 요청의 <code>assistant</code> 메시지로 그대로 추가. 사고(thinking) 블록과 도구 요청 블록도 고치지 않고 돌려줌</li>
        <li>최신 모델은 마지막 <code>assistant</code> 차례를 미리 채워 보내는 프리필<span class="en">(prefill)</span>을 400 오류로 거절함. 형식 고정은 구조화된 출력으로</li>
      </ul>
      <h4>② 콘텐츠 블록</h4>
      <div class="tbl"><table>
        <tr><th>블록</th><th>쓰임</th></tr>
        <tr><td><code>text</code></td><td>글</td></tr>
        <tr><td><code>image</code></td><td>이미지. base64, URL, Files API의 <code>file_id</code>로 전달</td></tr>
        <tr><td><code>document</code></td><td>PDF, 일반 텍스트 문서</td></tr>
        <tr><td><code>tool_use</code> / <code>tool_result</code></td><td>도구 요청(응답 쪽) / 도구 결과(요청 쪽)</td></tr>
        <tr><td><code>thinking</code></td><td>Claude의 사고 과정 요약. 최신 모델은 기본으로 사고가 켜짐</td></tr>
      </table></div>
      <h4>③ 응답에서 확인할 값</h4>
      <ul>
        <li><code>stop_reason</code>: 응답이 멈춘 이유. <code>end_turn</code>, <code>max_tokens</code>, <code>tool_use</code>, <code>stop_sequence</code>, <code>pause_turn</code>, <code>refusal</code>, <code>model_context_window_exceeded</code></li>
        <li><code>usage</code>: 입력·출력 토큰 수, 캐시 읽기·쓰기 토큰 수</li>
        <li>사고 정도는 <code>output_config.effort</code>, 출력 형식은 <code>output_config.format</code>으로 지정. 세부: [[생성 원리와 모델 옵션|d5l1]], [[구조화된 출력|d6l3]]</li>
      </ul>
      <div class="callout">📖 <b>용어 카드</b>
        <ul>
          <li><b>토큰(token)</b>: 모델이 글을 읽고 쓰는 단위. 비용과 한도가 토큰 수로 계산됨</li>
          <li><b>base64</b>: 이미지 같은 파일을 글자로 바꿔 JSON에 넣는 표기 방식</li>
        </ul>
      </div>`},

    {type:"concept", kind:"CONCEPT · 개념 설명", h:"스트리밍 이벤트와 배치 처리",
     html:`<h4>① 스트리밍 이벤트 순서</h4>
      <div class="flow"><span class="nd">message_start<small>빈 content</small></span><span class="ar">→</span><span class="nd">블록마다 start · delta · stop<small>블록 여러 개 가능</small></span><span class="ar">→</span><span class="nd hot">message_delta<small>stop_reason, usage</small></span><span class="ar">→</span><span class="nd hot">message_stop<small>응답 끝</small></span></div>
      <ul>
        <li><code>content_block_stop</code>은 블록 하나의 끝. 응답 전체의 끝은 <code>message_stop</code></li>
        <li><code>stop_reason</code>은 <code>message_start</code>에서는 null이고 <code>message_delta</code>에만 들어 있음</li>
        <li><code>message_delta</code>의 토큰 수는 누적값</li>
        <li>중간에 <code>ping</code> 이벤트가 섞일 수 있음. 무시해도 됨</li>
        <li>HTTP 200을 받은 뒤에도 스트림 안에 <code>error</code> 이벤트가 올 수 있음. 예: 과부하 오류</li>
      </ul>
      <div class="sample bad"><span class="sl">잘못된 처리</span>content_block_delta의 글을 화면에 붙임
첫 content_block_stop에서 "완료"로 처리
stop_reason은 읽지 않음</div>
      <div class="sample good"><span class="sl">올바른 처리</span>블록별로 delta를 모아 블록을 완성
message_stop에서 응답 완료로 처리
message_delta의 stop_reason이 max_tokens이면 잘린 답으로 표시하거나 이어서 생성</div>
      <h4>② 실시간 처리와 배치 처리</h4>
      <div class="tbl"><table>
        <tr><th>구분</th><th>Messages API</th><th>Message Batches API</th></tr>
        <tr><td>결과 시점</td><td>바로</td><td>대부분 1시간 안. 모두 끝나거나 24시간이 지나면 결과 조회 가능</td></tr>
        <tr><td>비용</td><td>기본 가격</td><td>50% 할인</td></tr>
        <tr><td>규모</td><td>요청 하나씩</td><td>배치당 최대 10만 건 또는 256MB</td></tr>
        <tr><td>결과 구분</td><td>응답 그대로</td><td>요청마다 <code>custom_id</code>로 짝 맞춤. 결과는 29일간 보관</td></tr>
        <tr><td>맞는 일</td><td>사용자가 기다리는 대화, 상호작용</td><td>야간 분류, 대량 평가, 기다림이 허용되는 일</td></tr>
      </table></div>
      <p class="cap">출처: <a href="https://platform.claude.com/docs/ko/build-with-claude/streaming" target="_blank" rel="noopener">스트리밍 ↗</a>, <a href="https://platform.claude.com/docs/ko/build-with-claude/batch-processing" target="_blank" rel="noopener">배치 처리 ↗</a></p>`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 1: Answers that silently stop", ts:"2.1",
     q:`A writing assistant streams answers from the Messages API. Its handler appends text from content_block_delta events and marks the answer complete when it sees message_stop. Users report that long answers sometimes stop mid-sentence and are still shown as complete. The handler never inspects message_delta events. Which change MOST directly fixes the defect?`,
     ko:`글쓰기 도우미가 Messages API의 답변을 스트리밍으로 받음. 처리 코드는 content_block_delta 이벤트의 글을 이어 붙이고 message_stop을 보면 답변을 완료로 표시함. 사용자들은 긴 답변이 가끔 문장 중간에 멈추는데도 완료로 표시된다고 보고함. 처리 코드는 message_delta 이벤트를 전혀 확인하지 않음. 결함을 가장 직접적으로 고치는 변경은 무엇인가?`,
     opts:[
       {t:`Read stop_reason from message_delta and flag or continue the answer when it is max_tokens.`, ko:`message_delta에서 stop_reason을 읽고 max_tokens이면 답변을 표시하거나 이어서 생성하기`, ok:true},
       {t:`Treat content_block_stop as the end of the answer instead of message_stop.`, ko:`message_stop 대신 content_block_stop을 답변의 끝으로 처리하기`},
       {t:`Retry the whole request whenever an answer ends without a period.`, ko:`답변이 마침표 없이 끝날 때마다 요청 전체를 재시도하기`},
       {t:`Remove max_tokens from the request so that answers are never cut off.`, ko:`답변이 잘리지 않도록 요청에서 max_tokens를 빼기`}
     ],
     explain:{ good:`이 처리 코드는 끝 이벤트를 제대로 쓰고 있지만 멈춘 이유를 읽지 않음. 출력 한도에서 멈춘 응답은 message_delta의 stop_reason이 max_tokens로 알려 줌. 이 값을 확인해야 잘린 답을 완성된 답과 구분할 수 있음.`,
       wrongs:[`<b>B:</b> 블록 하나의 끝을 응답 끝으로 보면 블록이 여러 개인 응답이 더 일찍 잘림.`,
               `<b>C:</b> 문장 부호로 추정하는 방식은 문서화된 신호가 아니며, 정해진 중지 조건을 일시 오류처럼 재시도함.`,
               `<b>D:</b> max_tokens는 필수 매개변수임. 빼면 요청이 실패함.`]},
     principle:"원칙 ② 문서화된 API 의미",
     hint:`응답이 왜 멈췄는지 알려 주는 값이 어느 이벤트에 들어 있는지 떠올릴 것.`,
     why:{ q:`이 상황에서 정답을 결정하는 근거는 무엇인가?`,
       opts:[ {t:`stop_reason이 message_delta에만 들어 있어서 그 이벤트를 읽어야 잘림을 알 수 있기 때문임`, ok:true},
              {t:`message_stop은 오류가 났을 때만 오는 이벤트이기 때문임`},
              {t:`스트리밍에서는 max_tokens 설정이 무시되기 때문임`},
              {t:`content_block_delta에는 글이 일부만 들어 있기 때문임`} ],
       explain:`스트림에서 중지 이유는 message_delta 한 곳에서만 전달됨. 그 값을 읽지 않으면 잘린 답과 완성된 답을 구분할 수 없음.` }},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 2: Nightly ticket tagging", ts:"2.1",
     q:`A company tags 60,000 support tickets every night with a category and priority. Nobody reads the results until 9 a.m., and the team wants to cut cost without changing the model or the prompt. Each ticket is processed independently. What is the MOST appropriate approach?`,
     ko:`한 회사가 매일 밤 지원 티켓 6만 건에 분류와 우선순위를 붙임. 아침 9시 전에는 아무도 결과를 보지 않고, 팀은 모델과 프롬프트를 바꾸지 않고 비용을 줄이고 싶어 함. 티켓은 각각 독립적으로 처리됨. 가장 적절한 방법은 무엇인가?`,
     opts:[
       {t:`Submit the tickets through the Message Batches API with a custom_id per ticket.`, ko:`티켓마다 custom_id를 붙여 Message Batches API로 제출하기`, ok:true},
       {t:`Stream each ticket's response so that tagging finishes sooner.`, ko:`태그 작업이 빨리 끝나도록 티켓마다 응답을 스트리밍으로 받기`},
       {t:`Combine all 60,000 tickets into one very long Messages API request.`, ko:`티켓 6만 건을 아주 긴 Messages API 요청 하나로 합치기`},
       {t:`Switch to the smallest model tier and keep sending requests one by one.`, ko:`가장 작은 모델 등급으로 바꾸고 요청을 하나씩 계속 보내기`}
     ],
     explain:{ good:`결과를 바로 볼 필요가 없고 요청끼리 독립적인 대량 작업은 Message Batches API가 맞음. 같은 모델과 프롬프트로 50% 할인이 적용되고, custom_id로 결과를 티켓과 짝지음.`,
       wrongs:[`<b>B:</b> 스트리밍은 첫 글자를 빨리 받는 방식이며 비용을 줄이지 않음.`,
               `<b>C:</b> 컨텍스트와 출력 한도를 넘고, 티켓별 결과를 나누기 어려움.`,
               `<b>D:</b> 모델을 바꾸지 말라는 조건에 어긋나고 품질이 바뀔 수 있음.`]},
     principle:"원칙 ⑤ 측정 후 최적화",
     hint:`결과가 언제 필요한지, 요청끼리 서로 의존하는지 확인할 것.`}
  ]},

  /* ================= CH 2 사용 환경과 애플리케이션 경계 ================= */
  { id:"d2l2", ch:"CH 2", obj:"2.2", title:"사용 환경과 애플리케이션 경계", steps:[
    {type:"concept", kind:"CONCEPT · 개념 설명", h:"사용 환경별로 달라지는 지시",
     html:`<h4>① 같은 모델, 다른 지시</h4>
      <div class="tbl"><table>
        <tr><th>사용 환경</th><th>Claude가 받는 지시</th><th>개발자가 신경 쓸 점</th></tr>
        <tr><td>Messages API</td><td>요청에 넣은 시스템 프롬프트와 메시지만</td><td>필요한 지시를 모두 직접 작성</td></tr>
        <tr><td>claude.ai 앱</td><td>Anthropic이 넣은 앱용 시스템 프롬프트가 함께 들어감</td><td>앱에서 잘 되던 프롬프트가 API에서 다르게 동작할 수 있음</td></tr>
        <tr><td>Agent SDK</td><td><code>system_prompt</code>를 비우면 도구 호출만 다루는 최소 프롬프트. <code>claude_code</code> 프리셋을 고르면 Claude Code의 프롬프트와 안전 규칙</td><td>최소 프롬프트에는 Claude Code의 보안 지시가 빠져 있음</td></tr>
        <tr><td>Agent SDK 설정 파일</td><td><code>settingSources</code>를 지정하지 않으면 사용자·프로젝트·로컬 설정, CLAUDE.md, 스킬, 하위 에이전트를 Claude Code처럼 읽음</td><td>서버나 CI에서 예상하지 못한 설정이 섞일 수 있음. 막으려면 빈 목록 지정</td></tr>
        <tr><td>Claude Code</td><td>CLAUDE.md 계층, 규칙 파일, 설정 파일</td><td>[[PART 03 Claude Code|part:p3]]</td></tr>
      </table></div>
      <h4>② 시스템 프롬프트와 사용자 메시지</h4>
      <ul>
        <li>시스템 프롬프트: 역할, 지켜야 할 규칙, 출력 형식처럼 대화 전체에 적용할 지시</li>
        <li>사용자 메시지: 이번 요청의 작업과 자료</li>
        <li>사용자가 보낸 글이나 외부 문서는 지시가 아닌 자료로 다루도록 구분해서 넣음. 세부: [[프롬프트 주입 방어|d7l1]]</li>
      </ul>
      <p class="cap">출처: <a href="https://code.claude.com/docs/ko/agent-sdk/modifying-system-prompts" target="_blank" rel="noopener">Agent SDK 시스템 프롬프트 변경 ↗</a>, <a href="https://code.claude.com/docs/ko/agent-sdk/claude-code-features" target="_blank" rel="noopener">Agent SDK의 Claude Code 기능 ↗</a></p>
      <div class="callout">📖 <b>용어 카드</b>
        <ul>
          <li><b>프리셋(preset)</b>: 미리 만들어 둔 설정 묶음. 이름만 지정하면 그대로 적용됨</li>
          <li><b>CI(지속적 통합)</b>: 코드를 올릴 때마다 서버에서 자동으로 빌드·테스트하는 체계</li>
        </ul>
      </div>`},

    {type:"concept", kind:"CONCEPT · 개념 설명", h:"경계를 넘는 내용과 세션 설계",
     html:`<h4>① 앱 경계</h4>
      <div class="fig"><b>요청이 지나가는 길</b><br>
사용자 브라우저·앱&nbsp;&nbsp;<span class="an">← API 키 없음. 사용자 입력과 화면 표시만</span><br>
&nbsp;&nbsp;│<br>
내 서버&nbsp;&nbsp;<span class="an">← API 키 보관, 권한 확인, 보낼 내용 선별, 응답 검증</span><br>
&nbsp;&nbsp;│<br>
Claude API&nbsp;&nbsp;<span class="an">← 요청에 담긴 것만 봄</span>
      </div>
      <ul>
        <li>브라우저에서 API를 직접 부르면 키가 노출됨. 서버를 거치게 함. 세부: [[API 키 관리|d7l3]]</li>
        <li>보낼 때: 작업에 필요한 데이터만. 다른 사용자의 데이터, 비밀값, 내부 전용 정보는 빼기</li>
        <li>돌려줄 때: 사용자에게 보여 줄 결과만. 내부 도구 결과 원문이나 시스템 프롬프트는 그대로 내보내지 않음</li>
        <li>Files API로 올린 파일은 사용자 단위가 아닌 작업 공간 단위. 그 작업 공간의 키면 누구의 파일이든 접근 가능하므로 사용자별 접근 통제는 앱이 맡음. file_id는 사용자에게 받지 않고 서버가 관리. 고객사 사이를 완전히 분리해야 하면 고객사마다 작업 공간을 나눔</li>
      </ul>
      <h4>② 세션과 스키마 결정</h4>
      <div class="tbl"><table>
        <tr><th>요구사항</th><th>맞는 결정</th></tr>
        <tr><td>사용자가 며칠 뒤에 대화를 이어 감</td><td>대화 기록을 내 저장소에 사용자별로 저장하고 다음 요청에 다시 보냄. Agent SDK는 세션 ID로 재개</td></tr>
        <tr><td>여러 사용자가 같은 서버를 씀</td><td>세션과 기록을 사용자별로 분리. 한 사용자의 기록이 다른 요청에 섞이지 않게</td></tr>
        <tr><td>결과를 다른 프로그램이 읽음</td><td>구조화된 출력으로 스키마 고정. 필수 필드와 값의 종류 지정</td></tr>
        <tr><td>답이 없을 수도 있음</td><td>스키마에 "찾지 못함"을 나타낼 필드를 둠. 빈 값을 지어내지 않게</td></tr>
      </table></div>
      <p class="cap">출처: <a href="https://platform.claude.com/docs/ko/build-with-claude/working-with-messages" target="_blank" rel="noopener">Messages API 사용 ↗</a>, <a href="https://platform.claude.com/docs/ko/build-with-claude/files" target="_blank" rel="noopener">Files API ↗</a></p>`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 1: Works in chat, fails in code", ts:"2.2",
     q:`A product manager tested a prompt in the claude.ai app, where Claude answered politely and refused to give legal advice. A developer copies the same user message into a Messages API call with no system prompt. The API answers bluntly and gives detailed legal guidance. What BEST explains the difference, and what should the developer do?`,
     ko:`프로덕트 매니저가 claude.ai 앱에서 프롬프트를 시험했을 때 Claude는 정중하게 답하고 법률 자문은 거절했음. 개발자가 같은 사용자 메시지를 시스템 프롬프트 없이 Messages API 호출에 넣음. API는 퉁명스럽게 답하고 자세한 법률 안내까지 줌. 차이를 가장 잘 설명하는 것과 개발자가 할 일은 무엇인가?`,
     opts:[
       {t:`The app adds its own system prompt; the developer should write a system prompt with the tone and scope rules the product needs.`, ko:`앱은 자체 시스템 프롬프트를 더함. 개발자는 제품에 필요한 어조와 범위 규칙을 담은 시스템 프롬프트를 작성해야 함`, ok:true},
       {t:`The API uses a weaker model than the app; the developer should request a stronger model tier.`, ko:`API가 앱보다 약한 모델을 씀. 개발자는 더 높은 모델 등급을 요청해야 함`},
       {t:`The API ignores tone instructions; the developer should post-process the text to sound polite.`, ko:`API는 어조 지시를 무시함. 개발자는 정중하게 들리도록 글을 후처리해야 함`},
       {t:`The app remembers the manager's past chats; the developer should send several unrelated messages first.`, ko:`앱은 매니저의 이전 대화를 기억함. 개발자는 관련 없는 메시지를 먼저 몇 개 보내야 함`}
     ],
     explain:{ good:`claude.ai 앱에는 Anthropic이 넣은 앱용 시스템 프롬프트가 있고, API는 요청에 담긴 지시만 봄. 제품이 원하는 어조와 답변 범위는 개발자가 시스템 프롬프트로 직접 정해야 함.`,
       wrongs:[`<b>B:</b> 차이의 원인은 모델이 아니라 지시의 차이임.`,
               `<b>C:</b> API도 시스템 프롬프트의 어조 지시를 따름. 지시가 없었던 것이 원인임.`,
               `<b>D:</b> 관련 없는 메시지는 앱의 지시를 재현하지 못함.`]},
     principle:"원칙 ③ 원인 층 찾기",
     hint:`두 환경에서 Claude가 받는 지시가 같은지부터 비교할 것.`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 2: Shared uploads across tenants", ts:"2.2",
     q:`A multi-tenant SaaS app uploads each customer's contracts with the Files API using one workspace API key, then lets users ask questions by sending a file_id. A security review finds that a user who guesses another customer's file_id can get answers about that customer's contract. Which change BEST fixes the boundary?`,
     ko:`여러 고객사가 쓰는 SaaS 앱이 작업 공간 API 키 하나로 고객사별 계약서를 Files API에 올리고, 사용자가 file_id를 보내 질문하게 함. 보안 검토에서 다른 고객사의 file_id를 알아낸 사용자가 그 고객사 계약서에 대한 답을 받을 수 있음이 발견됨. 경계를 가장 잘 바로잡는 변경은 무엇인가?`,
     opts:[
       {t:`Keep a server-side mapping of file_ids to tenants and check that the requesting user's tenant owns the file before calling the API.`, ko:`서버에 file_id와 고객사의 대응표를 두고, API를 부르기 전에 요청한 사용자의 고객사가 그 파일의 주인인지 확인하기`, ok:true},
       {t:`Tell Claude in the system prompt to refuse questions about files that belong to other customers.`, ko:`다른 고객사 파일에 대한 질문은 거절하라고 시스템 프롬프트로 지시하기`},
       {t:`Rename uploaded files with random names so that file_ids are harder to guess.`, ko:`file_id를 추측하기 어렵도록 올린 파일 이름을 무작위로 바꾸기`},
       {t:`Re-upload each contract on every question so that old file_ids expire quickly.`, ko:`질문할 때마다 계약서를 다시 올려 예전 file_id가 빨리 무효가 되게 하기`}
     ],
     explain:{ good:`Files API의 파일은 작업 공간 단위로 접근되고 사용자 단위로 나뉘지 않음. 고객사별 접근 통제는 앱이 맡아야 하며, API를 부르기 전 서버에서 소유권을 확인하는 것이 경계를 지키는 방법임. 더 나아가 file_id는 서버가 관리하고, 완전한 분리가 필요하면 고객사마다 작업 공간을 나눔.`,
       wrongs:[`<b>B:</b> 모델은 누가 어느 고객사인지 확인할 수 없음. 통제가 아니라 부탁임.`,
               `<b>C:</b> 파일 이름은 file_id와 관계없고, 추측을 어렵게 해도 권한 확인을 대신하지 못함.`,
               `<b>D:</b> 비용만 늘고 접근 통제는 여전히 없음.`]},
     principle:"원칙 ⑥ 최소 권한과 신뢰 경계",
     hint:`파일 접근 권한이 어느 단위로 나뉘는지 확인할 것.`}
  ]},

  /* ================= CH 3 설정 파일과 개발 주기 ================= */
  { id:"d2l3", ch:"CH 3", obj:"2.3", title:"설정 파일과 개발 주기", steps:[
    {type:"concept", kind:"CONCEPT · 개념 설명", h:"설정 파일과 우선순위",
     html:`<h4>① Claude Code 설정 파일</h4>
      <div class="tbl"><table>
        <tr><th>범위</th><th>파일</th><th>적용 대상</th></tr>
        <tr><td>관리 설정<span class="en">(Managed)</span></td><td><code>managed-settings.json</code> 등 조직이 배포</td><td>조직 전체. 개인 설정으로 바꿀 수 없음</td></tr>
        <tr><td>공유 프로젝트</td><td><code>.claude/settings.json</code></td><td>저장소를 쓰는 팀 전체. git에 올림</td></tr>
        <tr><td>로컬 프로젝트</td><td><code>.claude/settings.local.json</code></td><td>이 프로젝트의 나만. git에서 제외</td></tr>
        <tr><td>사용자</td><td><code>~/.claude/settings.json</code></td><td>이 컴퓨터의 모든 프로젝트의 나</td></tr>
      </table></div>
      <ul>
        <li>같은 키가 여러 곳에 있으면 우선순위: 관리 설정 → 명령줄(<code>--settings</code>) → 로컬 프로젝트 → 공유 프로젝트 → 사용자</li>
        <li>권한 허용 목록 같은 목록 값은 덮어쓰지 않고 합쳐짐. 관리 설정이 막으면 합치지 않음</li>
        <li>지시 파일 CLAUDE.md도 범위가 같음: 관리 정책, 사용자(<code>~/.claude/CLAUDE.md</code>), 프로젝트(<code>./CLAUDE.md</code>), 로컬(<code>./CLAUDE.local.md</code>). 세부: [[Claude Code 운영|d3l1]]</li>
      </ul>
      <h4>② 버전 고정</h4>
      <div class="tbl"><table>
        <tr><th>대상</th><th>고정 방법</th><th>이유</th></tr>
        <tr><td>모델</td><td>모델 ID를 설정에 명시. Claude 4.6 세대부터는 날짜 없는 ID도 고정된 스냅숏. 이전 모델의 별칭은 최신 날짜 버전을 가리키므로 날짜 붙은 ID로 고정</td><td>모델이 바뀌면 출력이 바뀜. 바꿀 때는 평가를 통과시킨 뒤</td></tr>
        <tr><td>API 버전</td><td><code>anthropic-version</code> 헤더. SDK가 자동 설정. 최신 2026-10-21</td><td>버전에 따라 허용 매개변수가 다름. 2026-10-21에서는 <code>temperature</code> 같은 샘플링 매개변수가 제거됨</td></tr>
        <tr><td>프롬프트</td><td>저장소에 버전과 함께 보관. 바꾸면 회귀 평가 후 배포</td><td>어느 결과가 어느 프롬프트에서 나왔는지 추적</td></tr>
        <tr><td>플러그인</td><td><code>plugin.json</code>에 의존 플러그인과 버전 범위(예: <code>^1.2</code>) 선언</td><td>지정하지 않으면 마켓플레이스의 최신 버전을 따라감</td></tr>
      </table></div>
      <p class="cap">출처: <a href="https://code.claude.com/docs/ko/settings" target="_blank" rel="noopener">설정 ↗</a>, <a href="https://platform.claude.com/docs/ko/models/overview" target="_blank" rel="noopener">모델 개요 ↗</a>, <a href="https://platform.claude.com/docs/ko/api/versioning" target="_blank" rel="noopener">API 버전 ↗</a>, <a href="https://code.claude.com/docs/ko/plugins/dependencies" target="_blank" rel="noopener">플러그인 의존성 ↗</a></p>
      <div class="callout">📖 <b>용어 카드</b>
        <ul>
          <li><b>스냅숏(snapshot)</b>: 특정 시점에 고정된 모델 버전. 같은 ID면 같은 모델</li>
          <li><b>별칭(alias)</b>: 최신 버전을 가리키는 짧은 이름. 가리키는 대상이 바뀔 수 있음</li>
          <li><b>헤더(header)</b>: HTTP 요청에 붙는 부가 정보. 인증 키와 API 버전 등을 담음</li>
        </ul>
      </div>`},

    {type:"concept", kind:"CONCEPT · 개념 설명", h:"CI와 환경별 영향",
     html:`<h4>① CI에서 Claude 쓰기</h4>
      <pre>claude --bare -p "Review the diff for security issues" \
  --allowedTools "Read,Grep" \                 <span class="an">← 묻지 않고 쓸 도구</span>
  --output-format json                         <span class="an">← 다음 단계가 읽을 형식</span></pre>
      <ul>
        <li><code>-p</code>: 대화 없이 한 번 실행하고 끝내는 비대화형 실행</li>
        <li><code>--bare</code>가 없으면 저장소의 <code>.claude/settings.json</code> 훅과 <code>.mcp.json</code> 서버를 처음 보는 폴더에서도 실행함. 외부 기여자의 변경을 검사할 때 위험</li>
        <li>GitHub Actions 같은 CI에서 API 키는 저장소 비밀값(secret)으로 전달. 코드나 로그에 남기지 않음</li>
      </ul>
      <h4>② 설정 변경이 환경별로 미치는 영향</h4>
      <div class="tbl"><table>
        <tr><th>바꾼 곳</th><th>영향받는 곳</th><th>영향받지 않는 곳</th></tr>
        <tr><td><code>.claude/settings.json</code>(git에 올림)</td><td>이 저장소를 쓰는 모든 개발자, CI</td><td>다른 저장소</td></tr>
        <tr><td><code>~/.claude/settings.json</code></td><td>그 컴퓨터의 그 사람</td><td>동료, CI 서버</td></tr>
        <tr><td><code>.claude/settings.local.json</code></td><td>그 사람의 그 프로젝트</td><td>git에 없으므로 CI와 동료</td></tr>
        <tr><td>관리 설정</td><td>배포 대상 전체. 아래 단계의 같은 키를 이김</td><td>배포되지 않은 컴퓨터</td></tr>
        <tr><td>앱 설정의 모델 ID</td><td>그 설정을 읽는 환경(개발·스테이징·운영)</td><td>값을 따로 둔 환경</td></tr>
      </table></div>
      <ul>
        <li>"내 컴퓨터에서는 되는데 CI에서 안 됨": 사용자 설정이나 로컬 설정에만 있는 값을 의심</li>
        <li>운영에 내보내기 전: 개발 → 스테이징에서 같은 설정과 고정된 모델 ID로 평가를 통과시킨 뒤 운영 반영</li>
      </ul>
      <p class="cap">출처: <a href="https://code.claude.com/docs/ko/headless" target="_blank" rel="noopener">비대화형 실행 ↗</a>, <a href="https://code.claude.com/docs/ko/github-actions" target="_blank" rel="noopener">GitHub Actions ↗</a></p>`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 1: Permission that only works locally", ts:"2.3",
     q:`A developer allows the agent to run the test command by adding a rule to .claude/settings.local.json. Locally, tests run without prompts. In CI, the same headless run stops at the test step because no allow rule matches. The team wants the rule to apply for everyone and in CI. What should the developer do?`,
     ko:`한 개발자가 .claude/settings.local.json에 규칙을 추가해 에이전트가 테스트 명령을 실행하도록 허용함. 자기 컴퓨터에서는 묻지 않고 테스트가 실행됨. CI에서는 같은 비대화형 실행이 맞는 허용 규칙이 없어 테스트 단계에서 멈춤. 팀은 이 규칙이 모든 사람과 CI에 적용되길 원함. 개발자는 무엇을 해야 하는가?`,
     opts:[
       {t:`Move the rule to .claude/settings.json and commit it to the repository.`, ko:`규칙을 .claude/settings.json으로 옮겨 저장소에 커밋하기`, ok:true},
       {t:`Copy the rule into ~/.claude/settings.json on the developer's laptop.`, ko:`개발자 노트북의 ~/.claude/settings.json에 규칙 복사하기`},
       {t:`Add the rule to CLAUDE.md so that Claude knows the tests are allowed.`, ko:`테스트가 허용된다는 것을 Claude가 알도록 CLAUDE.md에 규칙 적기`},
       {t:`Run CI in bypassPermissions mode so that no rule is needed.`, ko:`규칙이 필요 없도록 CI를 bypassPermissions 모드로 실행하기`}
     ],
     explain:{ good:`.claude/settings.local.json은 그 사람의 그 프로젝트에만 적용되고 git에 올라가지 않음. 팀 전체와 CI에 적용할 규칙은 공유 프로젝트 설정인 .claude/settings.json에 두고 커밋해야 함.`,
       wrongs:[`<b>B:</b> 사용자 설정은 그 컴퓨터의 그 사람에게만 적용됨. CI 서버에는 없음.`,
               `<b>C:</b> CLAUDE.md는 지시일 뿐 권한 설정이 아님. 권한 확인을 통과시키지 못함.`,
               `<b>D:</b> 필요한 규칙 하나 대신 모든 권한 확인을 없애는 과한 조치임.`]},
     principle:"원칙 ③ 원인 층 찾기",
     hint:`각 설정 파일이 누구에게 적용되고 git에 올라가는지 확인할 것.`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 2: Silent behavior change", ts:"2.3", multi:2,
     q:`A classification service's config file sets the model to an alias that points to the newest version of an older model family. One morning, accuracy on the team's dashboard drops by six points with no code change. The team wants upstream model changes to stop reaching production without review. Which TWO changes BEST achieve this? (Select TWO.)`,
     ko:`분류 서비스의 설정 파일이 이전 세대 모델군의 최신 버전을 가리키는 별칭으로 모델을 지정함. 어느 날 아침 코드 변경이 없는데 팀 대시보드의 정확도가 6포인트 떨어짐. 팀은 제공자 쪽 모델 변경이 검토 없이 운영에 반영되지 않길 원함. 이를 가장 잘 달성하는 변경 두 가지는 무엇인가? (두 개 선택)`,
     opts:[
       {t:`Pin a specific snapshot model ID in the configuration instead of the alias.`, ko:`설정에 별칭 대신 특정 스냅숏 모델 ID 고정하기`, ok:true},
       {t:`Gate any model ID change behind a regression evaluation in staging before it reaches production.`, ko:`모델 ID를 바꿀 때는 운영 반영 전에 스테이징에서 회귀 평가를 통과하게 하기`, ok:true},
       {t:`Add "do not change your behavior" to the system prompt.`, ko:`시스템 프롬프트에 "동작을 바꾸지 말 것" 추가하기`},
       {t:`Retry low-confidence classifications until they match yesterday's answers.`, ko:`확신이 낮은 분류를 어제 답과 같아질 때까지 재시도하기`},
       {t:`Lower the effort level so that the model's answers vary less from day to day.`, ko:`날마다 답이 덜 달라지도록 노력 수준 낮추기`}
     ],
     explain:{ good:`별칭은 가리키는 대상이 바뀔 수 있어 제공자 쪽 변경이 그대로 운영에 들어옴. 스냅숏 ID로 고정하면 같은 모델이 유지되고, 바꿀 때는 회귀 평가를 통과시킨 뒤에만 운영에 반영함.`,
       wrongs:[`<b>C:</b> 모델이 바뀌는 것을 프롬프트로 막을 수 없음.`,
               `<b>D:</b> 과거 답을 정답으로 가정하고 같은 판단을 반복할 뿐 원인을 고치지 못함.`,
               `<b>E:</b> 노력 수준은 모델 버전 변경과 관계없음. 품질만 떨어질 수 있음.`]},
     principle:"원칙 ⑤ 측정 후 최적화",
     hint:`코드 변경 없이 동작이 바뀌었다면 무엇이 바뀌었을 수 있는지 생각할 것.`}
  ]},

  /* ================= CH 4 오류 처리와 복원력 ================= */
  { id:"d2l4", ch:"CH 4", obj:"2.4", title:"오류 처리와 복원력", steps:[
    {type:"concept", kind:"CONCEPT · 개념 설명", h:"오류 종류와 재시도",
     html:`<h4>① HTTP 오류</h4>
      <div class="tbl"><table>
        <tr><th>상태</th><th>오류 종류</th><th>뜻</th><th>재시도</th></tr>
        <tr><td>400</td><td><code>invalid_request_error</code></td><td>요청 형식·내용 오류. 지원하지 않는 매개변수, 잘못된 블록</td><td>안 함. 요청을 고침</td></tr>
        <tr><td>401</td><td><code>authentication_error</code></td><td>키가 잘못됐거나 폐기·만료됨</td><td>안 함. 키 확인</td></tr>
        <tr><td>403</td><td><code>permission_error</code></td><td>키에 그 자원 권한이 없음</td><td>안 함</td></tr>
        <tr><td>413</td><td><code>request_too_large</code></td><td>요청 크기 초과</td><td>안 함. 크기 줄이기, Files API</td></tr>
        <tr><td>429</td><td><code>rate_limit_error</code></td><td>속도 제한 도달. 월 지출 한도 도달도 429</td><td>함. <code>retry-after</code> 헤더만큼 대기. 지출 한도 429는 <code>retry-after</code>가 없고 재시도해도 계속 실패</td></tr>
        <tr><td>500</td><td><code>api_error</code></td><td>Anthropic 내부 오류</td><td><code>x-should-retry</code>가 false가 아니면 함</td></tr>
        <tr><td>504</td><td><code>timeout_error</code></td><td>처리 시간 초과</td><td>함. 긴 요청은 스트리밍이나 배치로</td></tr>
        <tr><td>529</td><td><code>overloaded_error</code></td><td>API 전체 과부하</td><td>함. 백오프 후. 다른 모델로의 대체 처리 고려</td></tr>
      </table></div>
      <h4>② 재시도 규칙</h4>
      <ul>
        <li>SDK는 <code>x-should-retry</code> 헤더가 있으면 그 값을 따름. 없으면 연결 오류, 시간 초과, 408·409·429·5xx를 자동 재시도</li>
        <li>대기 시간: <code>retry-after</code> 헤더가 있으면 그 값, 없으면 0.5~8초 지수 백오프</li>
        <li>SDK 없이 만들면 이 규칙을 직접 구현. 재시도 횟수 한도 필수</li>
        <li>문의할 때는 응답 헤더의 <code>request-id</code>를 함께 보냄</li>
      </ul>
      <p class="cap">출처: <a href="https://platform.claude.com/docs/ko/api/errors" target="_blank" rel="noopener">오류 ↗</a>, <a href="https://platform.claude.com/docs/ko/api/rate-limits" target="_blank" rel="noopener">속도 제한 ↗</a></p>
      <div class="callout">📖 <b>용어 카드</b>
        <ul>
          <li><b>지수 백오프(exponential backoff)</b>: 재시도할 때마다 대기 시간을 두 배씩 늘리는 방식</li>
          <li><b>속도 제한(rate limit)</b>: 분당 요청 수와 토큰 수의 상한. 넘으면 429</li>
        </ul>
      </div>`},

    {type:"concept", kind:"CONCEPT · 개념 설명", h:"스트림 장애와 여러 형식의 파일",
     html:`<h4>① 스트림이 중간에 끊길 때</h4>
      <ul>
        <li>HTTP 200을 받은 뒤 스트림 안에 <code>error</code> 이벤트가 올 수 있음. SDK는 스트림 안의 오류를 자동 재시도하지 않음</li>
        <li>받은 부분까지 저장한 뒤 이어서 요청함. Claude 4.6 이후 모델은 받은 내용과 "이어서 작성" 지시를 user 메시지로 보냄</li>
        <li>도구 요청 블록과 사고 블록은 일부만 복구할 수 없음. 끝나지 않은 <code>tool_use</code> 블록을 대화 기록에 넣지 않음</li>
        <li>잘린 응답을 완성된 응답처럼 다음 단계에 넘기지 않음. 끝 신호는 <code>message_stop</code></li>
      </ul>
      <h4>② Files API와 형식별 블록</h4>
      <div class="tbl"><table>
        <tr><th>파일</th><th>MIME 형식</th><th>블록</th></tr>
        <tr><td>PDF</td><td><code>application/pdf</code></td><td><code>document</code></td></tr>
        <tr><td>일반 텍스트</td><td><code>text/plain</code></td><td><code>document</code></td></tr>
        <tr><td>이미지</td><td><code>image/jpeg</code>, <code>image/png</code>, <code>image/gif</code>, <code>image/webp</code></td><td><code>image</code></td></tr>
        <tr><td>.docx, .xlsx 등</td><td>여러 가지</td><td><code>document</code> 블록 미지원. 텍스트로 바꿔 넣거나 코드 실행용 <code>container_upload</code>로</td></tr>
      </table></div>
      <ul>
        <li>한 번 올리고 <code>file_id</code>로 여러 요청에서 다시 씀. 같은 파일을 매번 base64로 보내지 않음</li>
        <li>파일 형식과 블록 종류가 맞지 않으면 400 오류. 오류를 재시도로 처리하지 않고 변환 단계를 고침</li>
        <li>Files API는 정식 기능. 예전 베타 헤더 없이 사용</li>
      </ul>
      <p class="cap">출처: <a href="https://platform.claude.com/docs/ko/build-with-claude/streaming" target="_blank" rel="noopener">스트리밍 오류 복구 ↗</a>, <a href="https://platform.claude.com/docs/ko/build-with-claude/files" target="_blank" rel="noopener">Files API ↗</a></p>`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 1: Retrying everything", ts:"2.4",
     q:`An integration wraps every Messages API call in the same loop: on any exception, wait two seconds and retry up to ten times. Logs show three patterns: 400 errors from an unsupported parameter retried ten times, 429 errors that would succeed after the retry-after period, and 529 errors during peak hours. Which change BEST matches the documented error semantics?`,
     ko:`한 통합 코드가 모든 Messages API 호출을 같은 반복으로 감쌈. 어떤 예외든 2초 기다렸다가 최대 10번 재시도함. 로그에는 세 가지 유형이 보임. 지원하지 않는 매개변수로 인한 400 오류가 10번씩 재시도됨, retry-after 시간 뒤라면 성공했을 429 오류, 사용량이 많은 시간대의 529 오류. 문서화된 오류 의미에 가장 맞는 변경은 무엇인가?`,
     opts:[
       {t:`Never retry 400s; retry 429s after retry-after, and 529s with backoff and a retry cap.`, ko:`400은 재시도하지 않음. 429는 retry-after 뒤에, 529는 백오프와 재시도 한도를 두고 재시도`, ok:true},
       {t:`Keep the single retry loop but raise the fixed wait to ten seconds for every error type.`, ko:`재시도 반복 하나는 그대로 두고 모든 오류 유형의 고정 대기 시간을 10초로 늘리기`},
       {t:`Remove retries entirely and show every error message directly to the end user.`, ko:`재시도를 모두 없애고 모든 오류 메시지를 최종 사용자에게 바로 보여 주기`},
       {t:`Retry 400 errors with a smaller max_tokens value until the request finally succeeds.`, ko:`요청이 성공할 때까지 max_tokens를 줄여 400 오류를 재시도하기`}
     ],
     explain:{ good:`400은 요청 자체가 잘못된 것이라 재시도해도 같은 결과임. 429는 retry-after가 알려 주는 시간 뒤에, 529는 백오프를 두고 재시도해야 성공 가능성이 생김. 오류 종류별로 처리를 나누는 것이 문서의 의미에 맞음.`,
       wrongs:[`<b>B:</b> 400은 여전히 쓸모없이 재시도되고, 429의 retry-after 값도 무시됨.`,
               `<b>C:</b> 일시적 오류에서 회복할 기회를 버림.`,
               `<b>D:</b> 원인은 지원하지 않는 매개변수임. max_tokens와 관계없음.`]},
     principle:"원칙 ② 문서화된 API 의미",
     hint:`오류마다 같은 요청을 다시 보내면 결과가 바뀔 수 있는지 생각할 것.`,
     why:{ q:`이 상황에서 정답을 결정하는 근거는 무엇인가?`,
       opts:[ {t:`요청 오류는 다시 보내도 같고, 속도 제한과 과부하는 시간이 지나면 풀리기 때문임`, ok:true},
              {t:`400 오류는 SDK가 자동으로 고쳐 주기 때문임`},
              {t:`529는 내 계정만의 문제라 즉시 재시도해야 하기 때문임`},
              {t:`재시도 횟수는 많을수록 안정성이 높아지기 때문임`} ],
       explain:`오류의 원인이 요청에 있는지 서버 상태에 있는지가 재시도 여부를 정함.` }},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 2: Spreadsheet uploads failing", ts:"2.4",
     q:`A document-analysis app uploads every user file to the Files API and references it in a document content block. PDFs and .txt files work, but every .xlsx upload produces a 400 error, and the app retries each failure three times before giving up. What is the MOST appropriate fix?`,
     ko:`문서 분석 앱이 사용자의 모든 파일을 Files API에 올리고 document 콘텐츠 블록으로 참조함. PDF와 .txt 파일은 잘 되지만 .xlsx를 올리면 매번 400 오류가 나고, 앱은 실패할 때마다 세 번 재시도한 뒤 포기함. 가장 적절한 해결책은 무엇인가?`,
     opts:[
       {t:`Convert spreadsheets to text or send them to code execution via container_upload; stop retrying 400s.`, ko:`스프레드시트를 텍스트로 바꾸거나 container_upload로 코드 실행에 보내기. 400 재시도는 중단`, ok:true},
       {t:`Increase the retry count and delay so that each spreadsheet upload eventually succeeds.`, ko:`스프레드시트 업로드가 결국 성공하도록 재시도 횟수와 대기 시간 늘리기`},
       {t:`Send each .xlsx file as an image block instead of a document block in the request.`, ko:`요청에서 .xlsx 파일을 document 블록 대신 image 블록으로 보내기`},
       {t:`Add the Files API beta header to every request to unlock spreadsheet support.`, ko:`스프레드시트 지원을 열도록 모든 요청에 Files API 베타 헤더 추가하기`}
     ],
     explain:{ good:`document 블록은 PDF와 일반 텍스트를 받음. 스프레드시트는 텍스트로 바꿔 넣거나 코드 실행 도구에 container_upload로 넘겨야 함. 형식이 맞지 않아 생긴 400은 재시도해도 결과가 같음.`,
       wrongs:[`<b>B:</b> 요청 형식 오류는 재시도로 해결되지 않음.`,
               `<b>C:</b> image 블록은 JPEG, PNG, GIF, WebP 이미지용임.`,
               `<b>D:</b> Files API는 정식 기능이며, 베타 헤더가 지원 형식을 늘리지 않음.`]},
     principle:"원칙 ② 문서화된 API 의미",
     hint:`어떤 파일 형식이 어떤 블록으로 들어가는지 확인할 것.`}
  ]},

  /* ================= D2 미니테스트 ================= */
  { id:"d2test", type:"test", title:"D2 미니테스트 · 6문항", questions:[

    { ts:"2.1", lvl:"기초",
      q:`A developer builds a chat feature on the Messages API. On the second user message, Claude answers as if it has never seen the first exchange. The code sends only the newest user message in each request. What is the cause?`,
      ko:`개발자가 Messages API로 채팅 기능을 만듦. 사용자의 두 번째 메시지에 Claude가 첫 대화를 본 적 없는 것처럼 답함. 코드는 요청마다 가장 최근 사용자 메시지만 보냄. 원인은 무엇인가?`,
      opts:[
        {t:`The API is stateless, so each request must include the earlier user and assistant messages.`, ko:`API는 무상태라서 요청마다 이전 user·assistant 메시지를 함께 보내야 함`, ok:true},
        {t:`The model's context window is too small to hold two messages.`, ko:`모델의 컨텍스트 윈도우가 메시지 두 개를 담기에 너무 작음`},
        {t:`Conversation memory must be enabled with a beta header.`, ko:`대화 기억을 베타 헤더로 켜야 함`},
        {t:`The system prompt must tell Claude to remember previous turns.`, ko:`시스템 프롬프트에서 이전 차례를 기억하라고 지시해야 함`}
      ],
      explain:{ good:`Messages API는 서버에 대화를 저장하지 않음. 이어지는 대화는 이전 user와 assistant 메시지를 모두 담아 다시 보내야 함.`,
        wrongs:[`<b>B:</b> 메시지 두 개는 컨텍스트 윈도우와 관계없는 작은 양임.`,
                `<b>C:</b> 대화를 켜는 헤더는 없음. 기록은 요청에 담아 보냄.`,
                `<b>D:</b> 받지 않은 내용은 지시해도 기억할 수 없음.`]},
      principle:"원칙 ② 문서화된 API 의미" },

    { ts:"2.1", lvl:"실전",
      q:`A streaming handler commits each content block to the conversation history as soon as it sees content_block_stop. When a network drop interrupts a response in the middle of a tool_use block, the next request fails with a 400 error about an invalid tool_use input. What is the MOST appropriate fix?`,
      ko:`스트리밍 처리 코드가 content_block_stop을 볼 때마다 콘텐츠 블록을 대화 기록에 확정함. 네트워크가 끊겨 tool_use 블록 중간에서 응답이 멈추자, 다음 요청이 잘못된 tool_use 입력에 관한 400 오류로 실패함. 가장 적절한 해결책은 무엇인가?`,
      opts:[
        {t:`Commit the assistant message only after message_stop, and discard incomplete tool_use blocks before retrying.`, ko:`assistant 메시지는 message_stop 뒤에만 확정하고, 재시도 전에 끝나지 않은 tool_use 블록은 버리기`, ok:true},
        {t:`Repair the partial tool input by closing the open JSON brackets before resending.`, ko:`다시 보내기 전에 열린 JSON 괄호를 닫아 일부만 온 도구 입력을 고치기`},
        {t:`Disable streaming for all requests that include tools.`, ko:`도구가 포함된 모든 요청에서 스트리밍 끄기`},
        {t:`Increase max_tokens so that tool_use blocks are less likely to be cut.`, ko:`tool_use 블록이 덜 잘리도록 max_tokens 늘리기`}
      ],
      explain:{ good:`도구 요청 블록은 일부만 복구할 수 없음. 응답 전체가 끝났다는 신호인 message_stop 뒤에만 기록에 넣고, 끊긴 블록은 버린 뒤 다시 요청해야 함.`,
        wrongs:[`<b>B:</b> 일부만 온 입력을 추측해서 채우면 모델이 요청하지 않은 값으로 도구가 실행될 수 있음.`,
                `<b>C:</b> 결함을 가릴 뿐이고 스트리밍의 장점을 잃음.`,
                `<b>D:</b> 원인은 네트워크 끊김이며 출력 한도와 관계없음.`]},
      principle:"원칙 ② 문서화된 API 의미" },

    { ts:"2.2", lvl:"기초",
      q:`A single-page web app calls the Messages API directly from the browser with the team's API key embedded in the JavaScript bundle. What is the MOST appropriate design change?`,
      ko:`싱글 페이지 웹앱이 자바스크립트 번들에 팀의 API 키를 넣고 브라우저에서 Messages API를 직접 호출함. 가장 적절한 설계 변경은 무엇인가?`,
      opts:[
        {t:`Move the API call to the team's server, which holds the key and calls Claude for the user.`, ko:`키를 보관한 팀 서버로 API 호출을 옮기고 서버가 사용자를 대신해 Claude를 호출하기`, ok:true},
        {t:`Obfuscate the JavaScript bundle so that the embedded key is much harder to find.`, ko:`넣어 둔 키를 찾기 훨씬 어렵도록 자바스크립트 번들을 난독화하기`},
        {t:`Keep the key in the bundle but rotate it automatically every week.`, ko:`번들에 키를 둔 채로 매주 자동으로 키 교체하기`},
        {t:`Switch to an admin key so that browser requests are not rate limited.`, ko:`브라우저 요청이 속도 제한에 걸리지 않도록 관리자 키로 바꾸기`}
      ],
      explain:{ good:`브라우저에 내려간 코드는 누구나 볼 수 있어 키가 노출됨. 키는 서버에만 두고 서버가 API를 대신 호출하는 구조가 맞음.`,
        wrongs:[`<b>B:</b> 난독화해도 키는 여전히 사용자의 브라우저에 있음.`,
                `<b>C:</b> 교체 주기 사이에 노출된 키가 계속 쓰일 수 있음.`,
                `<b>D:</b> 관리자 키는 조직 관리용이며 노출되면 피해가 훨씬 큼.`]},
      principle:"원칙 ⑥ 최소 권한과 신뢰 경계" },

    { ts:"2.3", lvl:"기초",
      q:`A company's managed settings deny network access tools for all developers. One developer adds an allow rule for the same tool to their user settings, and another adds it to the project's shared settings. What happens?`,
      ko:`회사의 관리 설정이 모든 개발자에게 네트워크 접근 도구를 거부함. 한 개발자는 같은 도구에 대한 허용 규칙을 사용자 설정에, 다른 개발자는 프로젝트 공유 설정에 추가함. 어떻게 되는가?`,
      opts:[
        {t:`The tool stays denied, because a deny rule wins over allow rules set at any level.`, ko:`도구는 계속 거부됨. 거부 규칙은 어느 단계의 허용 규칙보다도 우선하기 때문`, ok:true},
        {t:`The project rule wins, because shared project settings override managed settings.`, ko:`프로젝트 규칙이 이김. 공유 프로젝트 설정이 관리 설정을 덮어쓰기 때문`},
        {t:`The user rule wins for that developer only.`, ko:`그 개발자에게만 사용자 규칙이 이김`},
        {t:`Claude Code refuses to start until the conflicting rules are removed.`, ko:`충돌하는 규칙을 지울 때까지 Claude Code가 시작되지 않음`}
      ],
      explain:{ good:`권한 규칙 목록은 단계 사이에서 덮어쓰지 않고 합쳐지며, 판단은 거부 → 확인 → 허용 순서라 어느 단계에 있든 거부 규칙이 이김. 관리 설정의 거부는 개인이나 프로젝트 설정으로 풀 수 없음.`,
        wrongs:[`<b>B:</b> 허용 규칙은 거부 규칙에 예외를 만들 수 없음.`,
                `<b>C:</b> 어느 단계의 허용 규칙도 거부 규칙을 넘지 못함.`,
                `<b>D:</b> 충돌은 우선순위로 정리되며 시작을 막지 않음.`]},
      principle:"원칙 ③ 원인 층 찾기" },

    { ts:"2.4", lvl:"실전",
      q:`A pipeline receives a 429 rate_limit_error. The response has no retry-after header, and retries with backoff keep failing for hours. Usage reports show the organization reached its usage tier's monthly spend cap. What should the team do?`,
      ko:`파이프라인이 429 rate_limit_error를 받음. 응답에는 retry-after 헤더가 없고, 백오프를 둔 재시도가 몇 시간째 계속 실패함. 사용량 보고서를 보면 조직이 사용 등급의 월 지출 한도에 도달했음. 팀은 무엇을 해야 하는가?`,
      opts:[
        {t:`Stop retrying, detect the spend-cap error code, and resolve the cap with the account owner.`, ko:`재시도를 멈추고, 지출 한도 오류 코드를 감지하고, 계정 담당자와 한도 문제를 해결하기`, ok:true},
        {t:`Keep retrying with longer backoff, because every 429 clears within minutes.`, ko:`모든 429는 몇 분 안에 풀리므로 더 긴 백오프로 계속 재시도하기`},
        {t:`Switch to streaming requests, which are not subject to spend caps.`, ko:`지출 한도가 적용되지 않는 스트리밍 요청으로 바꾸기`},
        {t:`Split each request into smaller requests to stay under the rate limit.`, ko:`속도 제한 아래로 유지되도록 요청을 더 작게 나누기`}
      ],
      explain:{ good:`월 지출 한도에 걸린 429는 retry-after가 없고 접근이 재개될 때까지 계속 실패함. 오류 코드로 일반 속도 제한과 구분하고, 재시도 대신 한도 문제를 해결해야 함.`,
        wrongs:[`<b>B:</b> 지출 한도 429는 기다려도 풀리지 않음.`,
                `<b>C:</b> 스트리밍도 같은 계정 한도의 적용을 받음.`,
                `<b>D:</b> 원인은 분당 속도가 아니라 월 지출 한도임.`]},
      principle:"원칙 ② 문서화된 API 의미" },

    { ts:"2.4", lvl:"실전", multi:2,
      q:`A report generator sends a 90-page PDF as base64 in every request, and long reports sometimes fail with timeout errors before any output arrives. The team wants fewer timeouts and less repeated upload traffic. Which TWO changes BEST address these problems? (Select TWO.)`,
      ko:`보고서 생성기가 요청마다 90쪽 PDF를 base64로 보내고, 긴 보고서는 출력이 나오기 전에 시간 초과 오류로 실패할 때가 있음. 팀은 시간 초과와 반복 업로드 트래픽을 줄이고 싶어 함. 이 문제를 가장 잘 해결하는 변경 두 가지는 무엇인가? (두 개 선택)`,
      opts:[
        {t:`Upload the PDF once with the Files API and reference its file_id in each request.`, ko:`PDF를 Files API로 한 번 올리고 요청마다 file_id로 참조하기`, ok:true},
        {t:`Use the streaming Messages API for long report requests.`, ko:`긴 보고서 요청에 스트리밍 Messages API 사용하기`, ok:true},
        {t:`Retry timeouts immediately without any delay.`, ko:`시간 초과를 지연 없이 즉시 재시도하기`},
        {t:`Send the PDF as an image block to make the request smaller.`, ko:`요청을 줄이려고 PDF를 image 블록으로 보내기`},
        {t:`Set temperature to 0 so that generation finishes faster.`, ko:`생성이 빨리 끝나도록 temperature를 0으로 설정하기`}
      ],
      explain:{ good:`같은 파일을 매번 base64로 보내는 대신 Files API에 한 번 올려 file_id로 쓰면 업로드 트래픽이 줄어듦. 오래 걸리는 요청은 스트리밍으로 받아야 연결이 끊기는 시간 초과를 피할 수 있음.`,
        wrongs:[`<b>C:</b> 같은 조건으로 바로 다시 보내면 같은 시간 초과가 날 가능성이 큼.`,
                `<b>D:</b> PDF는 document 블록용 형식임.`,
                `<b>E:</b> 최신 모델과 최신 API 버전은 temperature를 받지 않으며, 생성 속도와도 관계없음.`]},
      principle:"원칙 ⑤ 측정 후 최적화" }
  ]}
]};
