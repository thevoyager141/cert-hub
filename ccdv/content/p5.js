/* PART 05: 모델 선택과 최적화 (D5, 12%) */
window.CCAO.p5 = { id:"p5", lessons:[

  /* ================= CH 1 생성 원리와 모델 옵션 ================= */
  { id:"d5l1", ch:"CH 1", obj:"5.1", title:"생성 원리와 모델 옵션", steps:[
    {type:"concept", kind:"PART BRIEFING · 파트 설명", h:"PART 05 · 모델 선택과 최적화",
     html:`<h4>① 다루는 영역</h4>
      <ul>
        <li>단원: D5 모델 선택과 최적화<span class="en">(Model Selection and Optimization)</span></li>
        <li>주제: 토큰·컨텍스트 창·비결정성·사고·노력 수준으로 동작 설명하기, 품질·지연·비용으로 모델 고르기, 비용의 주된 원인을 찾아 캐싱·배치·예산으로 줄이기</li>
        <li>출제 비중: 12%. 모의고사 70문항 중 8문항</li>
      </ul>
      <h4>② 챕터 구성</h4>
      <div class="tbl kv"><table>
        <tr><th>챕터</th><th>주제</th><th>시험 가이드 평가 항목</th></tr>
        <tr><td>CH 1</td><td>[[생성 원리와 모델 옵션|d5l1]]</td><td>생성 원리와 모델 옵션<span class="en">(Generation Mechanics and Model Options)</span></td></tr>
        <tr><td>CH 2</td><td>[[모델 계층 선택과 릴리스 계획|d5l2]]</td><td>모델 계층 선택과 릴리스 계획<span class="en">(Model Tier Selection and Release Planning)</span></td></tr>
        <tr><td>CH 3</td><td>[[비용 진단과 최적화|d5l3]]</td><td>비용 진단과 최적화<span class="en">(Cost Diagnosis and Optimization)</span></td></tr>
      </table></div>
      <h4>③ 출제 형태</h4>
      <ul>
        <li>상황: 사용량<span class="en">(usage)</span> 데이터, 비용 표, 오류 메시지, 새 모델 출시 공지, 지연 요구사항</li>
        <li>질문
          <ul>
            <li>모델 동작을 바꾸지 않고 비용을 가장 많이 줄이는 변경은?<span class="en">(Which change produces the largest cost reduction without changing the model's behavior?)</span></li>
            <li>요구사항에 맞는 모델 계층과 그 근거는?<span class="en">(Which tier fits, and why?)</span></li>
            <li>관찰된 동작의 원인은?<span class="en">(What explains the observed behavior?)</span></li>
          </ul>
        </li>
        <li>자주 나오는 오답
          <ul>
            <li>비용 문제를 더 작은 모델로만 해결. 품질이 바뀌므로 "동작을 바꾸지 않고" 조건을 어김</li>
            <li>캐시 수명만 늘림. 캐시가 아예 만들어지지 않는 원인은 그대로</li>
            <li>무작위성 매개변수로 일관성 확보. 현재 모델에서는 쓸 수 없음</li>
          </ul>
        </li>
      </ul>
      <h4>④ 연계</h4>
      <ul>
        <li>공식 준비 강좌: <a href="https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations" target="_blank" rel="noopener">모듈 1 ↗</a>(토큰·샘플링·모델군), <a href="https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security" target="_blank" rel="noopener">모듈 4 ↗</a>(비용·지연 예산), <a href="https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution" target="_blank" rel="noopener">모듈 5 ↗</a>(버전 고정)</li>
        <li>공식 문서: <a href="https://platform.claude.com/docs/ko/about-claude/models/choosing-a-model" target="_blank" rel="noopener">모델 선택 ↗</a>, <a href="https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence" target="_blank" rel="noopener">비용과 지능 최적화(영어) ↗</a>, <a href="https://platform.claude.com/docs/ko/build-with-claude/prompt-caching" target="_blank" rel="noopener">프롬프트 캐싱 ↗</a></li>
      </ul>`},

    {type:"concept", kind:"CONCEPT · 개념 설명", h:"토큰과 컨텍스트 창",
     html:`<h4>① 무엇이 컨텍스트 창을 채우나</h4>
      <div class="flow">
        <span class="nd">도구 정의</span><span class="ar">+</span><span class="nd">시스템 프롬프트</span><span class="ar">+</span><span class="nd">messages 전체<br>(도구 결과·이미지·문서 포함)</span><span class="ar">+</span><span class="nd hot">이번 출력<br>(사고 포함)</span>
      </div>
      <ul>
        <li>요청에 들어간 모든 것과 이번 차례의 출력이 컨텍스트 창 안에 들어가야 함</li>
        <li>대화가 이어지면 이전 차례가 그대로 쌓임. 출력은 다음 차례의 입력이 됨</li>
        <li>현재 모델(Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5)은 모두 100만 토큰 컨텍스트 창, 요청당 최대 출력 128K 토큰</li>
        <li>컨텍스트가 길수록 좋은 것은 아님. 길어질수록 정확도와 기억이 떨어질 수 있으므로 필요한 내용만 넣음</li>
      </ul>
      <h4>② 넘쳤을 때의 동작</h4>
      <div class="tbl"><table>
        <tr><th>상황</th><th>결과</th></tr>
        <tr><td>입력만으로 컨텍스트 창 초과</td><td>400 <code>invalid_request_error</code>("prompt is too long"). 모든 모델 공통</td></tr>
        <tr><td>입력 + <code>max_tokens</code>가 창보다 큼</td><td>Claude 4.5 이후 모델은 요청을 받아 줌. 생성 중 한계에 닿으면 <code>stop_reason: "model_context_window_exceeded"</code></td></tr>
        <tr><td>출력이 <code>max_tokens</code>에 닿음</td><td><code>stop_reason: "max_tokens"</code>. 사고 토큰도 이 한도에 포함</td></tr>
      </table></div>
      <h4>③ 토큰 세기</h4>
      <ul>
        <li>토큰 세기 API<span class="en">(token counting)</span>: 보내기 전에 입력 토큰 수를 추정. 무료이며 메시지 생성과 별도의 분당 요청 한도 적용. 결과는 추정치</li>
        <li>Claude 4.7 이후 모델은 같은 글이 약 30% 더 많은 토큰이 됨. 예전 모델에서 잰 토큰 수로 비용이나 창 크기를 추정하지 말고, 쓸 모델 ID로 다시 셈</li>
        <li>응답의 <code>usage</code> 필드가 실제로 쓴 토큰을 알려 줌. 비용 진단의 출발점</li>
      </ul>
      <p class="cap">출처: <a href="https://platform.claude.com/docs/ko/build-with-claude/context-windows" target="_blank" rel="noopener">컨텍스트 창 ↗</a>, <a href="https://platform.claude.com/docs/ko/build-with-claude/token-counting" target="_blank" rel="noopener">토큰 세기 ↗</a>, <a href="https://platform.claude.com/docs/ko/models/overview" target="_blank" rel="noopener">모델 개요 ↗</a></p>
      <div class="callout">📖 <b>용어 카드</b>
        <ul>
          <li><b>토큰(token)</b>: 모델이 글을 읽고 쓰는 단위. 단어보다 작은 조각. 요금과 한도가 모두 토큰으로 계산됨</li>
          <li><b>컨텍스트 창(context window)</b>: 한 번의 요청에서 모델이 참고할 수 있는 전체 분량. 입력과 이번 출력을 합한 크기</li>
        </ul>
      </div>`},

    {type:"concept", kind:"CONCEPT · 개념 설명", h:"비결정성, 사고, 노력 수준",
     html:`<h4>① 비결정성</h4>
      <ul>
        <li>같은 요청을 보내도 출력이 매번 같지 않을 수 있음. 평가와 테스트는 이 변동을 전제로 설계</li>
        <li>과거에는 <code>temperature</code>, <code>top_p</code>, <code>top_k</code>로 무작위성을 조절했음. Claude 4.7 이후 모델에서는 기본값이 아닌 값을 보내면 400 오류, API 버전 <code>2026-10-21</code>부터는 모든 모델에서 세 매개변수 자체가 제거되어 값을 보내기만 해도 400 오류</li>
        <li>지금은 요청에서 빼고 아래 방법으로 일관성을 높임</li>
      </ul>
      <div class="tbl"><table>
        <tr><th>필요한 것</th><th>방법</th></tr>
        <tr><td>정해진 JSON 형식</td><td>구조화된 출력<span class="en">(structured outputs)</span>. 스키마 준수 보장</td></tr>
        <tr><td>일정한 판단 기준</td><td>출력 형식을 정확히 지정하고 서로 다른 예시 3~5개 제공</td></tr>
        <tr><td>사실에 기반한 답</td><td>검색한 자료를 넣고 그 안에서만 답하게 하기</td></tr>
        <tr><td>여러 단계가 섞인 작업</td><td>단계를 나눈 프롬프트 연결</td></tr>
      </table></div>
      <h4>② 적응형 사고와 노력 수준</h4>
      <ul>
        <li>적응형 사고<span class="en">(adaptive thinking)</span>: 모델이 사고할지, 얼마나 할지를 스스로 정함. Opus 5.5와 Fable 5.2는 항상 켜져 있고, Opus 5.5에서 <code>thinking: {"type": "disabled"}</code>를 보내면 400 오류</li>
        <li><code>budget_tokens</code>로 사고 분량을 정하던 방식(<code>"enabled"</code>)은 현재 모델에서 400 오류. 사고 깊이는 노력 수준으로 조절</li>
        <li>노력 수준<span class="en">(effort)</span>: <code>output_config.effort</code>. 사고뿐 아니라 응답 글, 도구 호출 수까지 모든 출력 토큰에 영향. 엄격한 한도가 아니라 행동 신호</li>
      </ul>
      <div class="tbl"><table>
        <tr><th>수준</th><th>쓰임</th></tr>
        <tr><td><code>low</code></td><td>단순하고 빠르고 싸야 하는 작업. 하위 에이전트</td></tr>
        <tr><td><code>medium</code></td><td>속도·비용·성능 균형. Opus 5.5와 Haiku 5.5의 기본값</td></tr>
        <tr><td><code>high</code></td><td>어려운 추론·코딩·에이전트 작업. 그 밖의 모델 기본값</td></tr>
        <tr><td><code>xhigh</code></td><td>30분 넘게 이어지는 장기 코딩·에이전트 작업</td></tr>
        <tr><td><code>max</code></td><td>시간과 토큰을 따지지 않는 최고 성능 측정</td></tr>
      </table></div>
      <ul>
        <li>노력 수준을 높이면 사고와 응답이 함께 늘어나므로 <code>max_tokens</code>도 넉넉하게. 사고 토큰도 출력 한도에 포함됨</li>
        <li>Haiku 5.5는 사고가 기본으로 켜져 있어 <code>max_tokens</code>가 작으면 글이 나오기 전에 응답이 끝날 수 있음. 한도를 올리거나 노력 수준을 낮춤</li>
        <li>대화 중간에 최상위 노력 수준을 바꾸면 프롬프트 캐시가 깨질 수 있음. 지원 모델에서는 메시지별 노력 수준으로 바꿔 캐시 유지</li>
      </ul>
      <p class="cap">출처: <a href="https://platform.claude.com/docs/ko/build-with-claude/effort" target="_blank" rel="noopener">노력 수준 ↗</a>, <a href="https://platform.claude.com/docs/ko/build-with-claude/working-with-messages" target="_blank" rel="noopener">Messages API 사용 ↗</a>, <a href="https://platform.claude.com/docs/ko/api/versioning" target="_blank" rel="noopener">API 버전 ↗</a>, <a href="https://platform.claude.com/docs/ko/test-and-evaluate/strengthen-guardrails/increase-consistency" target="_blank" rel="noopener">출력 일관성 높이기 ↗</a></p>`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 1: Deterministic settings rejected", ts:"5.1",
     q:`A team moves a contract-tagging service to Claude Opus 5.5. The old code sent temperature 0 and top_p 1 so that the same contract would always get the same tags. Every request now fails with a 400 error. The team still wants tags to be as consistent as possible. What should they do?`,
     ko:`팀이 계약서 태그 서비스를 Claude Opus 5.5로 옮김. 예전 코드는 같은 계약서에 항상 같은 태그가 붙도록 temperature 0과 top_p 1을 보냈음. 이제 모든 요청이 400 오류로 실패함. 팀은 여전히 태그가 최대한 일관되길 원함. 어떻게 해야 하는가?`,
     opts:[
       {t:`Remove the sampling parameters and use structured outputs plus clear tag definitions with examples.`, ko:`샘플링 매개변수를 빼고 구조화된 출력과 예시가 있는 분명한 태그 정의 쓰기`, ok:true},
       {t:`Keep temperature 0 and pin the request to an older API version that still accepts it.`, ko:`temperature 0을 유지하고 그 값을 아직 받아 주는 예전 API 버전으로 요청 고정하기`},
       {t:`Send top_k 1 instead, since only temperature and top_p are rejected on this model.`, ko:`이 모델에서는 temperature와 top_p만 거절되므로 대신 top_k 1 보내기`},
       {t:`Lower the effort level to low so the model has less room to vary between calls.`, ko:`호출마다 달라질 여지가 줄도록 노력 수준을 low로 낮추기`}
     ],
     explain:{ good:`Claude 4.7 이후 모델은 기본값이 아닌 샘플링 매개변수를 거절함. 매개변수를 빼고, 형식은 구조화된 출력으로, 판단 기준은 정의와 예시로 고정하는 것이 문서가 권하는 방법임.`,
       wrongs:[`<b>B:</b> 이 제한은 API 버전이 아니라 모델 기준임. 예전 버전에서도 Claude 4.7 이후 모델은 기본값이 아닌 값을 거절함.`,
               `<b>C:</b> top_k도 같은 제한 대상임.`,
               `<b>D:</b> 노력 수준은 출력 분량과 깊이를 조절할 뿐 일관성을 보장하지 않고, 품질이 떨어질 수 있음.`]},
     principle:"원칙 ② 문서화된 API 의미",
     hint:`거절의 원인이 어떤 매개변수에 있고, 일관성은 무엇으로 대신 확보하는지 생각할 것.`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 2: Empty replies on a small model", ts:"5.1",
     q:`A support router on Claude Haiku 5.5 sends max_tokens 300 to keep replies short. Logs show that some hard tickets return stop_reason "max_tokens" with no text block at all, only a thinking block. What explains this, and what is the BEST fix?`,
     ko:`Claude Haiku 5.5로 만든 지원 라우터가 답을 짧게 하려고 max_tokens 300을 보냄. 로그를 보면 어려운 티켓 일부가 글 블록 없이 사고 블록만 남긴 채 stop_reason "max_tokens"로 끝남. 원인과 가장 좋은 해결책은 무엇인가?`,
     opts:[
       {t:`Thinking counts toward max_tokens; raise the cap or lower effort, and ask for brevity in the prompt.`, ko:`사고도 max_tokens에 포함됨. 한도를 올리거나 노력 수준을 낮추고, 짧은 답은 프롬프트로 요청하기`, ok:true},
       {t:`The model hit its context window; split each ticket across two separate requests.`, ko:`모델이 컨텍스트 창에 닿았으므로 티켓마다 요청을 두 개로 나누기`},
       {t:`The router is rate limited; add exponential backoff and resend the same request.`, ko:`라우터가 요청 한도에 걸렸으므로 지수 백오프를 넣고 같은 요청 다시 보내기`},
       {t:`Thinking is disabled by default; enable it with a budget_tokens value of 300.`, ko:`사고가 기본으로 꺼져 있으므로 budget_tokens 300으로 켜기`}
     ],
     explain:{ good:`Haiku 5.5는 사고가 기본으로 켜져 있고 사고 토큰도 max_tokens에 포함됨. 어려운 티켓에서 사고가 한도를 다 쓰면 글이 나오기 전에 끝남. 한도를 올리거나 노력 수준을 낮추고, 답의 길이는 프롬프트로 조절함.`,
       wrongs:[`<b>B:</b> 300토큰은 컨텍스트 창과 무관하며 stop_reason도 다름.`,
               `<b>C:</b> 요청 한도 초과는 429 오류로 나타나며 응답이 오지 않음.`,
               `<b>D:</b> 사고는 이미 켜져 있고, budget_tokens 방식은 현재 모델에서 400 오류임.`]},
     principle:"원칙 ③ 원인 층 찾기",
     hint:`stop_reason과 블록 구성이 무엇을 알려 주는지, 출력 한도에 무엇이 포함되는지 생각할 것.`,
     why:{ q:`이 상황에서 정답을 결정하는 근거는 무엇인가?`,
       opts:[ {t:`사고 토큰도 max_tokens 한도에 포함되어 사고만으로 한도를 다 쓸 수 있기 때문임`, ok:true},
              {t:`Haiku 계열은 짧은 답을 만들 수 없기 때문임`},
              {t:`max_tokens는 입력 토큰에만 적용되기 때문임`},
              {t:`사고 블록은 글 블록보다 먼저 지워지기 때문임`} ],
       explain:`stop_reason "max_tokens"와 사고 블록만 있는 응답은 출력 한도가 사고 단계에서 소진됐다는 신호임.` }}
  ]},

  /* ================= CH 2 모델 계층 선택과 릴리스 계획 ================= */
  { id:"d5l2", ch:"CH 2", obj:"5.2", title:"모델 계층 선택과 릴리스 계획", steps:[
    {type:"concept", kind:"CONCEPT · 개념 설명", h:"모델 계층 고르기",
     html:`<h4>① 현재 모델</h4>
      <div class="tbl"><table>
        <tr><th>모델</th><th>입력/출력 가격(100만 토큰당)</th><th>기본 노력 수준</th><th>맞는 작업</th></tr>
        <tr><td>Claude Fable 5.2<br><code>claude-fable-5-2</code></td><td>$8 / $40</td><td>high</td><td>몇 시간 이어지는 에이전트, 깊은 리서치, 가장 어려운 추론</td></tr>
        <tr><td>Claude Opus 5.5<br><code>claude-opus-5-5</code></td><td>$4 / $20</td><td>medium</td><td>장시간 코딩 에이전트, 복잡한 기업 업무. 대부분 작업의 출발점</td></tr>
        <tr><td>Claude Sonnet 5.5<br><code>claude-sonnet-5-5</code></td><td>$2 / $10</td><td>high</td><td>일상적인 코딩·에이전트·데이터 분석에서 속도와 성능 균형</td></tr>
        <tr><td>Claude Haiku 5.5<br><code>claude-haiku-5-5</code></td><td>$0.10 / $0.50부터</td><td>medium</td><td>실시간 응답, 대량 처리, 결과를 검사할 수 있는 작업, 하위 에이전트</td></tr>
      </table></div>
      <ul>
        <li>Haiku 5.5는 프롬프트가 10만 토큰을 넘으면 출력까지 모든 토큰이 5배 요금</li>
        <li>출력 토큰은 입력의 5배 가격. 에이전트 루프에서는 출력이 다음 차례의 입력으로 다시 들어가므로 긴 답이 반복 과금됨</li>
      </ul>
      <h4>② 고르는 순서</h4>
      <div class="flow">
        <span class="nd">요구사항과 제약<br>(품질·지연·비용)</span><span class="ar">→</span><span class="nd">후보 계층을<br>여러 노력 수준으로 평가</span><span class="ar">→</span><span class="nd hot">완료된 작업당 비용<br>비교</span><span class="ar">→</span><span class="nd">어려운 10% 작업<br>따로 확인</span>
      </div>
      <ul>
        <li>토큰당 가격이 아니라 완료된 작업당 비용으로 비교. 더 강한 모델이 더 적은 작업량으로 끝내면 비싼 토큰 가격이 상쇄될 수 있음</li>
        <li>모델을 바꾸기 전에 노력 수준부터 조절. 같은 모델 안에서 지능과 비용을 맞바꾸는 쪽이 더 나은 경우가 많음</li>
        <li>실패한 작업도 토큰을 청구하고, 재시도 비용과 후속 피해까지 생김. 싼 모델이 실패하는 작업이 전체 비용을 정함</li>
        <li>지연이 결정적 제약이면 작은 계층이나 낮은 노력 수준, 스트리밍으로 첫 토큰을 빨리 보여 주기를 함께 검토</li>
        <li>출발점 두 가지: 효율 우선(Haiku 5.5로 시작해 부족할 때만 올림), 성능 우선(Opus 5.5로 시작해 노력 수준을 낮추거나 계층을 내림)</li>
      </ul>
      <p class="cap">출처: <a href="https://platform.claude.com/docs/ko/about-claude/models/choosing-a-model" target="_blank" rel="noopener">모델 선택 ↗</a>, <a href="https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence" target="_blank" rel="noopener">비용과 지능 최적화(영어) ↗</a>, <a href="https://platform.claude.com/docs/ko/about-claude/pricing" target="_blank" rel="noopener">요금 ↗</a></p>`},

    {type:"concept", kind:"CONCEPT · 개념 설명", h:"버전 고정과 릴리스 계획",
     html:`<h4>① 모델 ID는 고정된 스냅숏</h4>
      <ul>
        <li>모델 ID 하나는 고정된 모델 버전 하나. 같은 ID의 가중치와 설정은 바뀌지 않고, 새 버전은 새 ID로 나옴</li>
        <li>Claude 4.6 세대부터 ID에 날짜가 없음(<code>claude-opus-5-5</code>). 날짜가 없어도 최신 버전을 가리키는 별칭이 아니라 그 자체가 스냅숏</li>
        <li>4.6 이전 모델은 날짜가 붙은 ID(<code>claude-haiku-4-5-20251001</code>)와 짧은 별칭이 따로 있음. 별칭은 가리키는 대상이 바뀔 수 있으므로 운영에서는 날짜 ID 사용</li>
        <li>Amazon Bedrock, Google Cloud 같은 실행 위치마다 ID 형식이 조금씩 다름</li>
      </ul>
      <h4>② 모델 수명 주기</h4>
      <div class="tbl"><table>
        <tr><th>상태</th><th>뜻</th></tr>
        <tr><td>Active</td><td>완전 지원, 사용 권장</td></tr>
        <tr><td>Legacy</td><td>더 이상 업데이트 없음. 앞으로 지원 중단될 수 있음</td></tr>
        <tr><td>Deprecated</td><td>작동하지만 권장하지 않음. 대체 모델과 종료 날짜 공지</td></tr>
        <tr><td>Retired</td><td>사용 불가. Claude API에서는 404 <code>not_found_error</code></td></tr>
      </table></div>
      <ul>
        <li>공개 모델은 종료 최소 60일 전에 공지. Console의 Usage 페이지에서 내보낸 CSV로 API 키별·모델별 사용을 확인해 남은 사용처를 찾음</li>
      </ul>
      <h4>③ 새 모델로 옮기는 절차</h4>
      <div class="flow">
        <span class="nd">운영 로그에서<br>실제 작업 추출</span><span class="ar">→</span><span class="nd hot">회귀 평가를<br>새 모델로 실행</span><span class="ar">→</span><span class="nd">노력 수준 비교<br>프롬프트 점검</span><span class="ar">→</span><span class="nd">일부 트래픽에<br>섀도 실행</span><span class="ar">→</span><span class="nd">고정 ID 교체</span>
      </div>
      <ul>
        <li>예전 모델의 노력 수준 설정을 그대로 옮기지 말고 새 모델에서 다시 비교. Opus 5.5의 기본값은 medium으로, 예전 Opus의 high보다 한 단계 낮음</li>
        <li>예전 모델의 약점을 메우려고 넣은 지시("두 번 확인할 것" 같은)는 새 모델에서 불필요한 작업과 비용을 늘릴 수 있으므로 점검</li>
        <li>마이그레이션 가이드의 호환성이 깨지는 변경 확인. 예: 샘플링 매개변수, 도구 호출 강제, 사고 끄기가 400 오류</li>
      </ul>
      <p class="cap">출처: <a href="https://platform.claude.com/docs/ko/about-claude/models/model-ids-and-versions" target="_blank" rel="noopener">모델 ID와 버전 ↗</a>, <a href="https://platform.claude.com/docs/ko/about-claude/model-deprecations" target="_blank" rel="noopener">모델 지원 중단 ↗</a>, <a href="https://platform.claude.com/docs/ko/about-claude/models/migration-guide" target="_blank" rel="noopener">마이그레이션 가이드 ↗</a></p>
      <div class="callout">📖 <b>용어 카드</b>
        <ul>
          <li><b>회귀 평가(regression eval)</b>: 바꾸기 전에 잘 되던 것이 바꾼 뒤에도 잘 되는지 같은 문항으로 다시 확인하는 평가</li>
          <li><b>섀도 실행(shadow run)</b>: 사용자에게는 기존 결과를 보여 주면서 같은 요청을 새 설정으로도 몰래 돌려 비교하는 방식</li>
        </ul>
      </div>`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 1: Tier for a high-volume step", ts:"5.2",
     q:`A marketplace classifies 2 million product listings a day into 40 categories. A reply must arrive within one second, and a rules-based checker can flag misclassified items for review. A pilot on Claude Opus 5.5 meets the accuracy target, but the monthly cost is far above budget. Which approach should the team evaluate FIRST?`,
     ko:`한 마켓플레이스가 하루 200만 건의 상품 목록을 40개 분류로 나눔. 응답은 1초 안에 와야 하고, 규칙 기반 검사기가 잘못 분류된 항목을 검토 대상으로 표시할 수 있음. Claude Opus 5.5 시범 운영은 정확도 목표를 맞췄지만 월 비용이 예산을 크게 넘음. 팀이 가장 먼저 평가해야 할 방법은 무엇인가?`,
     opts:[
       {t:`Run the same eval on Claude Haiku 5.5 and compare cost per correct item, with the checker catching errors.`, ko:`같은 평가를 Claude Haiku 5.5로 돌리고, 검사기가 오류를 잡는 조건에서 정답 1건당 비용 비교하기`, ok:true},
       {t:`Move to Claude Fable 5.2 at low effort, since the strongest model needs fewer retries per listing.`, ko:`가장 강한 모델은 재시도가 적으므로 Claude Fable 5.2를 low 노력 수준으로 쓰기`},
       {t:`Keep Opus 5.5 and send every listing through the Batch API to cut the token price in half.`, ko:`Opus 5.5를 유지하고 토큰 가격을 절반으로 줄이도록 모든 목록을 Batch API로 보내기`},
       {t:`Keep Opus 5.5 and set max_tokens to 5 so that each reply contains only a category label.`, ko:`Opus 5.5를 유지하고 답에 분류 이름만 담기도록 max_tokens를 5로 설정하기`}
     ],
     explain:{ good:`대량이고 지연에 민감하며 결과를 검사할 수 있는 작업은 Haiku 5.5가 맞는 출발점임. 같은 평가로 정답 1건당 비용을 비교하면 선택의 근거가 생김.`,
       wrongs:[`<b>B:</b> 가장 비싼 계층이며 이 작업에는 그만한 능력이 필요하다는 근거가 없음.`,
               `<b>C:</b> 배치는 결과가 최대 24시간 걸릴 수 있어 1초 응답 요구를 어김.`,
               `<b>D:</b> 한도는 모델이 모르는 채로 답을 자를 뿐이며, 사고도 한도에 포함되어 답이 비게 될 수 있음.`]},
     principle:"원칙 ⑤ 측정 후 최적화",
     hint:`작업의 양, 지연 요구, 결과를 검사할 수 있는지 세 가지 조건이 어떤 계층을 가리키는지 생각할 것.`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 2: A deprecation notice", ts:"5.2",
     q:`A legal-summary product pins a model that has just been marked Deprecated, with a retirement date three months away. The team has a 300-case regression eval with expected outputs. Which plan BEST manages the change?`,
     ko:`법률 요약 제품이 고정해 쓰는 모델이 방금 Deprecated로 표시되었고 종료일은 3개월 뒤임. 팀에는 기대 출력이 있는 300건 회귀 평가가 있음. 이 변화를 가장 잘 관리하는 계획은 무엇인가?`,
     opts:[
       {t:`Run the eval on the replacement at several effort levels, audit prompts, shadow traffic, then switch the ID.`, ko:`대체 모델로 여러 노력 수준에서 평가를 돌리고, 프롬프트를 점검하고, 섀도 실행한 뒤 ID 교체하기`, ok:true},
       {t:`Wait until the retirement date, since the model keeps working and requests fail only after that.`, ko:`종료일 전까지는 계속 작동하고 그 뒤에야 실패하므로 종료일까지 기다리기`},
       {t:`Change the ID to the replacement today and copy the old effort setting so behavior stays the same.`, ko:`오늘 ID를 대체 모델로 바꾸고 동작이 같도록 예전 노력 수준 설정을 그대로 옮기기`},
       {t:`Switch to an evergreen alias that always points to the newest model, so retirements no longer matter.`, ko:`항상 최신 모델을 가리키는 별칭으로 바꿔 종료 일정에 신경 쓰지 않게 하기`}
     ],
     explain:{ good:`지원 중단 공지는 계획된 교체 기회임. 회귀 평가를 대체 모델에서 여러 노력 수준으로 돌리고, 예전 모델용 지시를 점검하고, 섀도 실행으로 확인한 뒤 고정 ID를 바꾸는 순서가 안전함.`,
       wrongs:[`<b>B:</b> 종료일에 요청이 404로 실패하고, 그때는 검증할 시간이 없음.`,
               `<b>C:</b> 평가 없이 바꾸고, 설정은 모델마다 의미가 달라 그대로 옮기면 안 됨.`,
               `<b>D:</b> 날짜 없는 ID도 고정 스냅숏이며, 최신을 따라가는 별칭은 동작이 예고 없이 바뀌어 회귀를 관리할 수 없음.`]},
     principle:"원칙 ⑤ 측정 후 최적화",
     hint:`종료일 전에 무엇을 근거로 바꿀지, 바꾼 뒤 동작을 어떻게 확인할지 생각할 것.`,
     why:{ q:`이 상황에서 정답을 결정하는 근거는 무엇인가?`,
       opts:[ {t:`모델이 바뀌면 동작이 바뀌므로 같은 평가로 확인하고 설정도 새 모델에서 다시 정해야 하기 때문임`, ok:true},
              {t:`Deprecated 모델은 공지 즉시 요청을 거절하기 때문임`},
              {t:`회귀 평가는 같은 모델 안에서만 의미가 있기 때문임`},
              {t:`대체 모델은 예전 모델과 출력이 똑같이 보장되기 때문임`} ],
       explain:`고정 ID는 동작을 안정시키고, 교체 시점의 동작 변화는 회귀 평가로 드러냄.` }}
  ]},

  /* ================= CH 3 비용 진단과 최적화 ================= */
  { id:"d5l3", ch:"CH 3", obj:"5.3", title:"비용 진단과 최적화", steps:[
    {type:"concept", kind:"CONCEPT · 개념 설명", h:"비용의 주된 원인 찾기",
     html:`<h4>① usage 필드 읽기</h4>
      <pre>"usage": {
  "cache_read_input_tokens": 9800,       <span class="an">← 캐시에서 읽은 입력 (싸다)</span>
  "cache_creation_input_tokens": 0,      <span class="an">← 이번에 캐시에 쓴 입력 (조금 비싸다)</span>
  "input_tokens": 240,                   <span class="an">← 마지막 중단점 뒤의 입력 (정가)</span>
  "output_tokens": 410                   <span class="an">← 출력 (입력의 5배 가격)</span>
}</pre>
      <ul>
        <li>전체 입력 = <code>cache_read_input_tokens</code> + <code>cache_creation_input_tokens</code> + <code>input_tokens</code></li>
        <li><code>input_tokens</code>는 마지막 캐시 중단점 뒤의 토큰만 뜻함. 이 값만 보고 입력이 작다고 판단하면 안 됨</li>
      </ul>
      <h4>② 가격 배수</h4>
      <div class="tbl"><table>
        <tr><th>항목</th><th>입력 정가 대비</th></tr>
        <tr><td>캐시 쓰기, 5분 수명</td><td>1.25배</td></tr>
        <tr><td>캐시 쓰기, 1시간 수명</td><td>2배</td></tr>
        <tr><td>캐시 읽기</td><td>0.1배. Opus 5.5·Sonnet 5.5는 0.05배, Fable 5.2·Fable 5.1은 0.025배</td></tr>
        <tr><td>Batch API</td><td>모든 토큰 50% 할인. 캐시 토큰 포함</td></tr>
        <tr><td>출력</td><td>입력의 5배</td></tr>
      </table></div>
      <h4>③ 증상별 원인과 처방</h4>
      <div class="tbl"><table>
        <tr><th>데이터에서 보이는 것</th><th>주된 원인</th><th>처방</th></tr>
        <tr><td>캐시 읽기가 거의 0, 매 요청 정가 입력이 큼</td><td>중단점이 매번 바뀌는 블록에 있음</td><td>바뀌지 않는 마지막 블록에 중단점, 변경 주기별로 나눔</td></tr>
        <tr><td>캐시 쓰기가 매 요청 반복</td><td>중단점 앞에 시각·요청 ID 같은 바뀌는 값</td><td>바뀌는 값을 마지막 중단점 뒤로 이동</td></tr>
        <tr><td>기다리는 사람이 없는 대량 요청</td><td>정가 실시간 처리</td><td>Batch API 50%</td></tr>
        <tr><td>출력 토큰이 비용 대부분</td><td>필요 이상으로 긴 답</td><td>답 형식과 길이를 프롬프트로 지정, 노력 수준 조정</td></tr>
        <tr><td>소수 작업이 비용 대부분</td><td>긴 에이전트 실행</td><td>세션 예산, 작업 예산, 작업 공간 지출 한도</td></tr>
        <tr><td>매 요청에 쓰지 않는 도구 정의 수백 개</td><td>도구 스키마 토큰</td><td>도구 검색과 지연 로딩<span class="en">(defer_loading)</span></td></tr>
      </table></div>
      <p class="cap">출처: <a href="https://platform.claude.com/docs/ko/build-with-claude/prompt-caching" target="_blank" rel="noopener">프롬프트 캐싱 ↗</a>, <a href="https://platform.claude.com/docs/ko/about-claude/pricing" target="_blank" rel="noopener">요금 ↗</a>, <a href="https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence" target="_blank" rel="noopener">비용과 지능 최적화(영어) ↗</a></p>`},

    {type:"concept", kind:"CONCEPT · 개념 설명", h:"캐시 중단점 배치",
     html:`<h4>① 캐시가 작동하는 방식</h4>
      <ul>
        <li>캐시는 앞부분<span class="en">(prefix)</span>을 재사용함. 순서는 <code>tools</code> → <code>system</code> → <code>messages</code></li>
        <li><code>cache_control</code>을 붙인 블록이 중단점. 그 블록까지의 앞부분이 캐시에 쓰이고, 다음 요청에서 앞부분이 똑같으면 읽힘</li>
        <li>중단점은 요청당 최대 4개. 중단점 자체에는 비용이 없고 실제 쓰기·읽기만 과금</li>
        <li>각 중단점에서 최대 20개 블록 앞까지 이전에 쓰인 항목을 찾음. 대화가 한 번에 20블록 이상 늘면 놓치므로 중간에 중단점을 하나 더 둠</li>
        <li>현재 모델의 최소 캐시 길이는 512토큰. 그보다 짧으면 오류 없이 캐시되지 않음</li>
        <li>기본 수명 5분. 쓸 때마다 갱신. 1시간 수명은 쓰기 가격이 2배</li>
        <li>캐시 항목은 첫 응답이 시작된 뒤에야 쓸 수 있음. 병렬 요청에서 캐시를 읽으려면 첫 응답을 기다린 뒤 나머지를 보냄</li>
      </ul>
      <h4>② 세 가지 배치 방식</h4>
      <div class="tbl"><table>
        <tr><th>방식</th><th>위치</th><th>맞는 상황</th></tr>
        <tr><td>단일<span class="en">(single)</span></td><td>바뀌지 않는 마지막 블록 하나</td><td>고정된 시스템 프롬프트와 도구 뒤에 매번 다른 질문</td></tr>
        <tr><td>계층<span class="en">(layered)</span></td><td>변경 주기가 다른 구간마다 하나씩</td><td>거의 안 바뀌는 지시·도구, 하루 몇 번 바뀌는 문서, 매번 바뀌는 질문</td></tr>
        <tr><td>이동<span class="en">(rolling)</span></td><td>대화의 가장 최근 차례. 차례마다 앞으로 이동</td><td>길어지는 다중 턴 대화, 에이전트 루프. 자동 캐싱이 이 방식</td></tr>
      </table></div>
      <h4>③ 공식 샘플 2의 구조</h4>
      <div class="flow">
        <span class="nd">시스템 프롬프트 + 도구<br>(수천 토큰, 항상 같음)</span><span class="ar">→</span><span class="nd">고객별 정책 문서<br>(하루 몇 번 바뀜)</span><span class="ar">→</span><span class="nd hot">사용자 질문<br>(매번 다름)</span>
      </div>
      <div class="sample bad"><span class="sl">중단점 하나를 질문 뒤에</span>질문이 매번 달라서 그 위치까지의 앞부분이 다음 요청과 일치하지 않음
쓰기만 반복되고 읽기는 거의 없음. 수명을 늘려도 일치할 항목이 없으므로 효과 없음</div>
      <div class="sample good"><span class="sl">계층 중단점 두 개</span>시스템 프롬프트와 도구 뒤에 하나: 모든 고객이 공유
정책 문서 뒤에 하나: 같은 고객의 요청끼리 공유. 문서가 바뀔 때만 다시 씀
모델이 받는 내용은 그대로이므로 동작이 바뀌지 않음</div>
      <h4>④ 캐시를 깨는 변경</h4>
      <div class="tbl"><table>
        <tr><th>바꾼 것</th><th>무효가 되는 범위</th></tr>
        <tr><td>도구 정의</td><td>전체(tools, system, messages)</td></tr>
        <tr><td>웹 검색·출처 인용 켜고 끄기</td><td>system과 messages</td></tr>
        <tr><td>tool_choice, 이미지 추가·삭제</td><td>messages</td></tr>
        <tr><td>사고 설정, 최상위 노력 수준</td><td>messages. 모델에 따라 tools와 system까지</td></tr>
      </table></div>
      <ul>
        <li>요청마다 바뀌는 글(현재 시각, 상태 줄)은 가장 최근 사용자 차례의 끝, 마지막 중단점 뒤에 둠. 이전 차례는 보낸 그대로 유지</li>
      </ul>
      <p class="cap">출처: <a href="https://platform.claude.com/docs/ko/build-with-claude/prompt-caching" target="_blank" rel="noopener">프롬프트 캐싱 ↗</a>, <a href="https://platform.claude.com/docs/ko/build-with-claude/cache-diagnostics" target="_blank" rel="noopener">캐시 진단 ↗</a>, <a href="https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946771/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf#page=10" target="_blank" rel="noopener">시험 가이드 샘플 2(PDF) ↗</a></p>
      <div class="callout">📖 <b>용어 카드</b>
        <ul>
          <li><b>캐시 중단점(cache breakpoint)</b>: "여기까지의 앞부분을 저장해 다음 요청에서 다시 쓰라"고 표시하는 지점</li>
          <li><b>수명(TTL)</b>: 캐시 항목이 쓰이지 않고도 유지되는 시간. 기본 5분</li>
        </ul>
      </div>`},

    {type:"concept", kind:"CONCEPT · 개념 설명", h:"배치, 한도와 예산, 효과 계산",
     html:`<h4>① 그 밖의 수단</h4>
      <div class="tbl"><table>
        <tr><th>수단</th><th>효과</th><th>주의</th></tr>
        <tr><td>Batch API</td><td>모든 토큰 50% 할인, 캐싱과 함께 사용 가능</td><td>결과가 최대 24시간 뒤. 평가 실행, 백필, 정기 작업처럼 기다리는 사람이 없는 작업에만</td></tr>
        <tr><td><code>max_tokens</code></td><td>응답 하나의 길이 상한</td><td>모델은 한도를 모름. 낮춰도 아껴 쓰지 않고 잘린 응답만 남음. 에이전트 작업은 64,000 권장</td></tr>
        <tr><td>짧은 답 요청</td><td>출력 토큰 감소</td><td>읽을 답의 형식을 지정. 화려한 형식은 정확도를 높이지 않고 비용만 늘림</td></tr>
        <tr><td>작업 예산<span class="en">(task budget, 베타)</span></td><td>에이전트 루프 전체의 토큰 예산을 모델에 알려 줌</td><td>모델이 남은 양을 보며 스스로 조절하는 권고 성격</td></tr>
        <tr><td>Managed Agents 세션 예산</td><td>세션당 달러 상한. 넘으면 <code>budget_reached</code>로 멈춤</td><td>플랫폼이 강제</td></tr>
        <tr><td>작업 공간 지출 한도</td><td>모든 수단의 마지막 안전장치</td><td>Console에서 작업 공간별로 설정</td></tr>
      </table></div>
      <h4>② 효과 계산 예시</h4>
      <p>가정: Sonnet 5.5(입력 $2, 캐시 읽기 $0.10, 100만 토큰당), 하루 5만 건, 요청마다 고정 앞부분 1만 토큰 + 질문 300토큰. 대부분의 요청이 5분 안에 이어져 캐시를 읽는다고 봄</p>
      <div class="tbl"><table>
        <tr><th>구성</th><th>계산</th><th>하루 입력 비용</th></tr>
        <tr><td>캐시 없음</td><td>10,300 × 50,000 = 5억 1,500만 토큰 × $2</td><td>약 $1,030</td></tr>
        <tr><td>계층 캐시</td><td>읽기 5억 토큰 × $0.10 + 정가 1,500만 토큰 × $2</td><td>약 $80 + 쓰기 비용</td></tr>
      </table></div>
      <ul>
        <li>쓰기 비용은 문서가 바뀌는 횟수와 캐시가 만료되는 횟수에 따라 달라짐. 적용 뒤 <code>usage</code>의 캐시 읽기 비율로 실제 효과 확인</li>
        <li>잘 만든 에이전트 루프는 입력의 대부분을 캐시에서 읽음. 비율이 낮으면 캐시를 깨는 원인부터 찾음</li>
      </ul>
      <p class="cap">출처: <a href="https://platform.claude.com/docs/ko/build-with-claude/batch-processing" target="_blank" rel="noopener">배치 처리 ↗</a>, <a href="https://platform.claude.com/docs/ko/build-with-claude/task-budgets" target="_blank" rel="noopener">작업 예산 ↗</a>, <a href="https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence" target="_blank" rel="noopener">비용과 지능 최적화(영어) ↗</a></p>`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 1: A timestamp in the prefix", ts:"5.3",
     q:`An assistant's system prompt starts with "Current time: 2026-12-02T09:14:37Z" followed by 8,000 tokens of fixed instructions, and a cache breakpoint sits at the end of the system prompt. Usage shows cache_creation_input_tokens of about 8,000 on every request and cache_read_input_tokens of 0. Which change fixes the cost without changing what the model knows?`,
     ko:`어시스턴트의 시스템 프롬프트가 "Current time: 2026-12-02T09:14:37Z"로 시작하고 그 뒤에 고정 지시 8,000토큰이 이어짐. 캐시 중단점은 시스템 프롬프트 끝에 있음. 사용량을 보면 매 요청 cache_creation_input_tokens가 약 8,000, cache_read_input_tokens는 0임. 모델이 아는 내용을 바꾸지 않고 비용을 고치는 변경은 무엇인가?`,
     opts:[
       {t:`Move the time to the end of the latest user turn, after the last breakpoint, and keep the instructions first.`, ko:`시각을 마지막 중단점 뒤, 가장 최근 사용자 차례 끝으로 옮기고 지시는 앞에 두기`, ok:true},
       {t:`Switch the breakpoint to the 1-hour lifetime so the written entry stays available for longer.`, ko:`쓰인 항목이 더 오래 남도록 중단점을 1시간 수명으로 바꾸기`},
       {t:`Round the time to the nearest second so that it changes less often between requests.`, ko:`요청 사이에 덜 바뀌도록 시각을 가장 가까운 초 단위로 반올림하기`},
       {t:`Remove the breakpoint, since caching does not work when the system prompt is this long.`, ko:`시스템 프롬프트가 이렇게 길면 캐싱이 안 되므로 중단점 없애기`}
     ],
     explain:{ good:`앞부분 맨 앞의 시각이 매번 달라 중단점까지의 앞부분이 한 번도 일치하지 않음. 바뀌는 값을 마지막 중단점 뒤로 옮기면 고정 지시가 캐시에서 읽히고, 모델은 여전히 시각을 받음.`,
       wrongs:[`<b>B:</b> 수명이 길어도 앞부분이 매번 다르면 일치할 항목이 없음. 쓰기 가격만 2배가 됨.`,
               `<b>C:</b> 이미 초 단위라 여전히 요청마다 바뀜.`,
               `<b>D:</b> 길이는 문제가 아님. 512토큰 이상이면 캐시 대상이며, 중단점을 없애면 할인 기회 자체가 사라짐.`]},
     principle:"원칙 ③ 원인 층 찾기",
     hint:`쓰기만 있고 읽기가 0이라는 것은 앞부분이 어디서 달라진다는 뜻인지 생각할 것.`,
     why:{ q:`이 상황에서 정답을 결정하는 근거는 무엇인가?`,
       opts:[ {t:`캐시는 앞부분이 바이트 단위로 같을 때만 읽히므로 바뀌는 값이 앞에 있으면 매번 새로 쓰기 때문임`, ok:true},
              {t:`시스템 프롬프트는 캐시할 수 없고 messages만 캐시되기 때문임`},
              {t:`캐시 쓰기는 하루에 한 번만 가능하기 때문임`},
              {t:`시각 정보는 모델이 읽지 않기 때문임`} ],
       explain:`캐시 일치는 앞부분 전체가 같아야 성립함. 바뀌는 값의 위치가 캐시 효과를 결정함.` }},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 2: The nightly eval bill", ts:"5.3",
     q:`A team runs a 20,000-request regression eval every night on Claude Sonnet 5.5. Results are reviewed the next morning. Each request shares a 6,000-token rubric and test harness prompt. Cost data shows the eval is now a quarter of the monthly bill. Which combination gives the largest saving without changing scores?`,
     ko:`팀이 매일 밤 Claude Sonnet 5.5로 2만 건 회귀 평가를 돌림. 결과는 다음 날 아침에 검토함. 요청마다 6,000토큰짜리 채점 기준과 평가 실행 프롬프트를 공유함. 비용 데이터를 보면 이 평가가 월 청구액의 4분의 1임. 점수를 바꾸지 않고 가장 크게 절약하는 조합은 무엇인가?`,
     opts:[
       {t:`Submit the run through the Batch API and cache the shared 6,000-token prefix.`, ko:`Batch API로 실행을 제출하고 공유하는 6,000토큰 앞부분을 캐시하기`, ok:true},
       {t:`Run the eval on Claude Haiku 5.5 instead, since nightly results need less accuracy.`, ko:`야간 결과는 정확도가 덜 필요하므로 Claude Haiku 5.5로 평가 돌리기`},
       {t:`Lower effort to low for the eval run, since no person is waiting for the results.`, ko:`결과를 기다리는 사람이 없으므로 평가 실행의 노력 수준을 low로 낮추기`},
       {t:`Cut the eval to 2,000 randomly chosen requests and extrapolate the full score.`, ko:`평가를 무작위 2,000건으로 줄이고 전체 점수를 추정하기`}
     ],
     explain:{ good:`아무도 기다리지 않는 작업은 Batch API로 모든 토큰을 50% 할인받고, 공유 앞부분은 캐시로 다시 줄일 수 있음. 모델과 입력이 그대로이므로 점수가 바뀌지 않음.`,
       wrongs:[`<b>B:</b> 운영 모델과 다른 모델로 평가하면 회귀 평가의 의미가 사라지고 점수도 바뀜.`,
               `<b>C:</b> 노력 수준은 출력 품질을 바꾸므로 운영 설정과 다른 점수가 나옴.`,
               `<b>D:</b> 표본을 줄이면 드문 회귀를 놓치고 점수가 추정치가 됨.`]},
     principle:"원칙 ⑤ 측정 후 최적화",
     hint:`"점수를 바꾸지 않고"라는 조건에서 모델과 설정을 건드리는 선택지를 먼저 지울 것.`}
  ]},

  /* ================= D5 미니테스트 ================= */
  { id:"d5test", type:"test", title:"D5 미니테스트 · 6문항", questions:[

    { ts:"5.1", lvl:"기초",
      q:`A developer sends a 980,000-token prompt to a model with a 1M-token context window and sets max_tokens to 64,000. The request is accepted, but the response stops early. Which stop_reason should the developer expect, and why?`,
      ko:`개발자가 100만 토큰 컨텍스트 창 모델에 98만 토큰 프롬프트를 보내고 max_tokens를 64,000으로 설정함. 요청은 받아들여졌지만 응답이 일찍 멈춤. 어떤 stop_reason이 예상되며 그 이유는 무엇인가?`,
      opts:[
        {t:`model_context_window_exceeded, because input plus output reached the window limit first.`, ko:`model_context_window_exceeded. 입력과 출력을 합한 양이 먼저 창 한계에 닿았기 때문`, ok:true},
        {t:`max_tokens, because the response used all 64,000 output tokens it was allowed.`, ko:`max_tokens. 응답이 허용된 출력 64,000토큰을 모두 썼기 때문`},
        {t:`end_turn, because the model shortens its answer when the prompt is very long.`, ko:`end_turn. 프롬프트가 아주 길면 모델이 답을 줄이기 때문`},
        {t:`refusal, because prompts over 900,000 tokens are declined by safety classifiers.`, ko:`refusal. 90만 토큰이 넘는 프롬프트는 안전 분류기가 거절하기 때문`}
      ],
      explain:{ good:`Claude 4.5 이후 모델은 입력 + max_tokens가 창보다 커도 요청을 받아 주고, 생성 중 창 한계에 닿으면 model_context_window_exceeded로 멈춤. 남은 공간은 2만 토큰뿐이었음.`,
        wrongs:[`<b>B:</b> 2만 토큰 남짓에서 창이 먼저 찼으므로 64,000에 닿지 않음.`,
                `<b>C:</b> 일찍 멈춘 원인은 공간 부족이며 정상 종료가 아님.`,
                `<b>D:</b> 길이를 이유로 거절하는 규칙은 없음.`]},
      principle:"원칙 ② 문서화된 API 의미" },

    { ts:"5.1", lvl:"실전",
      q:`A coding agent on Claude Opus 5.5 is accurate but slow, and most of its tasks are simple renames and small edits. The team wants faster, cheaper runs on those tasks while keeping full reasoning for complex ones. Which setting change BEST fits?`,
      ko:`Claude Opus 5.5 기반 코딩 에이전트가 정확하지만 느리고, 작업 대부분은 단순한 이름 변경과 작은 수정임. 팀은 이런 작업은 더 빠르고 싸게 돌리고 복잡한 작업에는 충분한 추론을 유지하고 싶음. 가장 맞는 설정 변경은 무엇인가?`,
      opts:[
        {t:`Route simple tasks at low effort and complex ones at medium or higher, then compare on the eval.`, ko:`단순 작업은 low, 복잡한 작업은 medium 이상 노력 수준으로 보내고 평가로 비교하기`, ok:true},
        {t:`Send thinking type disabled on simple tasks so the model skips reasoning on them.`, ko:`단순 작업에는 thinking type disabled를 보내 추론을 건너뛰게 하기`},
        {t:`Set temperature to 0 on simple tasks so the model reaches an answer more quickly.`, ko:`단순 작업에는 temperature를 0으로 설정해 모델이 더 빨리 답에 이르게 하기`},
        {t:`Lower max_tokens to 500 on every task so the model plans shorter, cheaper responses.`, ko:`모든 작업의 max_tokens를 500으로 낮춰 모델이 더 짧고 싼 응답을 계획하게 하기`}
      ],
      explain:{ good:`노력 수준은 사고, 도구 호출, 응답을 포함한 모든 출력에 영향을 줌. 작업 난이도에 따라 다르게 보내고 평가로 품질을 확인하는 것이 문서가 권하는 방법임.`,
        wrongs:[`<b>B:</b> Opus 5.5는 사고를 끌 수 없어 400 오류가 남.`,
                `<b>C:</b> 현재 모델에서 temperature는 400 오류이고 속도와도 관계없음.`,
                `<b>D:</b> 모델은 한도를 모르므로 짧게 계획하지 않음. 응답이 잘릴 뿐이며 복잡한 작업도 망가짐.`]},
      principle:"원칙 ⑤ 측정 후 최적화" },

    { ts:"5.2", lvl:"기초",
      q:`A team worries that claude-sonnet-5-5 will silently change behavior because its ID has no date, unlike older IDs such as claude-haiku-4-5-20251001. What is accurate?`,
      ko:`팀은 claude-sonnet-5-5가 claude-haiku-4-5-20251001 같은 예전 ID와 달리 날짜가 없어서 동작이 몰래 바뀔까 걱정함. 맞는 설명은 무엇인가?`,
      opts:[
        {t:`It is a pinned snapshot; Anthropic ships updates under new IDs, not by changing this one.`, ko:`고정 스냅숏임. Anthropic은 이 ID를 바꾸지 않고 새 ID로 업데이트를 냄`, ok:true},
        {t:`It is an alias that moves to each new Sonnet release, so it should be avoided in production.`, ko:`새 Sonnet이 나올 때마다 옮겨 가는 별칭이므로 운영에서는 피해야 함`},
        {t:`It is pinned only on the Claude API; cloud platforms update it to the newest weights.`, ko:`Claude API에서만 고정이고, 클라우드 플랫폼에서는 최신 가중치로 바뀜`},
        {t:`It stays fixed until the model is deprecated, then it switches to the replacement model.`, ko:`지원 중단 전까지만 고정이고, 그 뒤에는 대체 모델로 전환됨`}
      ],
      explain:{ good:`Claude 4.6 세대부터 날짜 없는 ID가 정식 모델 ID이며 고정된 스냅숏 하나에 대응함. 새 버전은 새 ID로 나옴.`,
        wrongs:[`<b>B:</b> 날짜 없는 ID를 최신을 따라가는 별칭으로 보는 것이 문서가 지적한 대표적인 오해임.`,
                `<b>C:</b> 실행 위치마다 ID 형식은 달라도 스냅숏 고정은 같음.`,
                `<b>D:</b> 종료되면 요청이 404로 실패할 뿐 다른 모델로 자동 전환되지 않음.`]},
      principle:"원칙 ② 문서화된 API 의미" },

    { ts:"5.2", lvl:"실전",
      q:`A research-report agent runs for hours and must finish multi-step analysis into a final document. On Claude Opus 5.5 at xhigh and max effort, its eval scores still fall short of the target. Cost is a secondary concern. What should the team try next?`,
      ko:`리서치 보고서 에이전트가 몇 시간 동안 실행되며 여러 단계 분석을 최종 문서로 마무리해야 함. Claude Opus 5.5를 xhigh와 max 노력 수준으로 써도 평가 점수가 목표에 못 미침. 비용은 부차적인 고려사항임. 팀이 다음에 시도할 것은 무엇인가?`,
      opts:[
        {t:`Evaluate Claude Fable 5.2, starting at its default high effort, on the same eval suite.`, ko:`같은 평가 세트로 Claude Fable 5.2를 기본값 high 노력 수준부터 평가하기`, ok:true},
        {t:`Move to Claude Sonnet 5.5 at max effort, since higher effort matters more than tier.`, ko:`노력 수준이 계층보다 중요하므로 Claude Sonnet 5.5를 max 노력 수준으로 쓰기`},
        {t:`Keep Opus 5.5 and add a system prompt line telling it to reason more carefully.`, ko:`Opus 5.5를 유지하고 더 신중하게 추론하라는 시스템 프롬프트 한 줄 추가하기`},
        {t:`Split the agent into many Claude Haiku 5.5 calls so more total tokens are spent.`, ko:`더 많은 토큰을 쓰도록 에이전트를 여러 Claude Haiku 5.5 호출로 나누기`}
      ],
      explain:{ good:`모델 선택 문서는 Opus 5.5를 xhigh나 max로 평가해도 부족한 어려운 추론·장시간 에이전트 작업에 Fable 5.2를 권함. 같은 평가 세트로 비교해야 판단 근거가 생김.`,
        wrongs:[`<b>B:</b> 이미 같은 수준을 써 본 상위 계층보다 낮은 계층임.`,
                `<b>C:</b> 노력 수준을 최대로 올린 뒤라 지시 한 줄로는 능력 한계를 넘지 못함.`,
                `<b>D:</b> 토큰을 더 쓴다고 능력이 올라가지 않고, 긴 분석의 일관성이 깨짐.`]},
      principle:"원칙 ⑤ 측정 후 최적화" },

    { ts:"5.3", lvl:"실전",
      q:`A chat product caches the system prompt only. In long conversations, usage shows cache reads covering just the system prompt while input_tokens grows with every turn and dominates cost. Which change gives the biggest reduction?`,
      ko:`채팅 제품이 시스템 프롬프트만 캐시함. 긴 대화에서 사용량을 보면 캐시 읽기는 시스템 프롬프트 분량뿐이고, input_tokens는 차례마다 늘어나 비용 대부분을 차지함. 가장 크게 줄이는 변경은 무엇인가?`,
      opts:[
        {t:`Add a rolling breakpoint on the latest turn, or use automatic caching, so history is read from cache.`, ko:`가장 최근 차례에 이동 중단점을 두거나 자동 캐싱을 써서 대화 기록을 캐시에서 읽게 하기`, ok:true},
        {t:`Switch the system prompt breakpoint to the 1-hour lifetime to keep it warm longer.`, ko:`시스템 프롬프트 중단점을 1시간 수명으로 바꿔 더 오래 유지하기`},
        {t:`Move the system prompt to the end of each request so it is closer to the question.`, ko:`시스템 프롬프트를 질문에 가깝도록 요청 끝으로 옮기기`},
        {t:`Truncate the conversation to the last two turns so that fewer tokens are sent.`, ko:`보내는 토큰이 줄도록 대화를 최근 두 차례로 자르기`}
      ],
      explain:{ good:`비용을 키우는 것은 차례마다 다시 보내는 대화 기록임. 가장 최근 차례에 중단점을 두면 이전 기록 전체가 캐시에서 읽히고, 새 부분만 쓰기 가격을 냄. 자동 캐싱이 이 방식을 대신 해 줌.`,
        wrongs:[`<b>B:</b> 이미 읽히고 있는 부분이라 늘어나는 기록 문제와 관계없음.`,
                `<b>C:</b> 순서상 앞부분이 아니게 되어 오히려 캐시가 깨지고, 지시 효과도 달라짐.`,
                `<b>D:</b> 대화 맥락을 잃어 동작이 바뀜.`]},
      principle:"원칙 ③ 원인 층 찾기" },

    { ts:"5.3", lvl:"실전", multi:2,
      q:`An extraction service on Claude Opus 5.5 handles 300,000 documents a month. Each request carries a fixed 12,000-token instruction and schema prefix, a document of about 3,000 tokens, and returns about 800 output tokens. Results feed a weekly report. Usage shows almost no cache reads. Which TWO changes cut the most cost without changing outputs? (Select TWO.)`,
      ko:`Claude Opus 5.5 기반 추출 서비스가 한 달에 30만 건의 문서를 처리함. 요청마다 고정된 12,000토큰 지시·스키마 앞부분, 약 3,000토큰 문서가 들어가고, 출력은 약 800토큰임. 결과는 주간 보고서에 쓰임. 사용량을 보면 캐시 읽기가 거의 없음. 출력을 바꾸지 않고 비용을 가장 많이 줄이는 변경 두 가지는? (2개 선택)`,
      opts:[
        {t:`Place a cache breakpoint at the end of the fixed 12,000-token prefix.`, ko:`고정 12,000토큰 앞부분 끝에 캐시 중단점 두기`, ok:true},
        {t:`Submit the documents through the Batch API, since results are needed only weekly.`, ko:`결과가 주 단위로만 필요하므로 문서를 Batch API로 제출하기`, ok:true},
        {t:`Lower max_tokens to 400 so that each response costs half as much output.`, ko:`응답마다 출력 비용이 절반이 되도록 max_tokens를 400으로 낮추기`},
        {t:`Switch to Claude Haiku 5.5, since extraction is a simple, repetitive task.`, ko:`추출은 단순 반복 작업이므로 Claude Haiku 5.5로 바꾸기`},
        {t:`Shorten the schema descriptions in the prefix to reduce input tokens.`, ko:`입력 토큰이 줄도록 앞부분의 스키마 설명 줄이기`}
      ],
      explain:{ good:`입력의 80%가 고정 앞부분이므로 캐시로 그 부분을 0.05배 가격에 읽고, 주간 보고서용이라 Batch API로 모든 토큰을 50% 할인받음. 둘 다 모델이 받는 내용을 바꾸지 않음.`,
        wrongs:[`<b>C:</b> 800토큰이 필요한 출력을 400에서 자르면 결과가 망가짐.`,
                `<b>D:</b> 모델이 바뀌면 출력 품질이 바뀌므로 조건을 어김.`,
                `<b>E:</b> 설명은 출력 품질에 영향을 주며, 캐시를 쓰면 줄이는 효과도 작음.`]},
      principle:"원칙 ⑤ 측정 후 최적화" }
  ]}
]};
