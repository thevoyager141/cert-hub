/* PART 04: 평가·테스트·디버깅 (D4, 10%) */
window.CCAO.p4 = { id:"p4", lessons:[

  /* ================= CH 1 평가 설계 ================= */
  { id:"d4l1", ch:"CH 1", obj:"4.1", title:"평가 설계", steps:[
    {type:"concept", kind:"PART BRIEFING · 파트 설명", h:"PART 04 · 평가·테스트·디버깅",
     html:`<h4>① 다루는 영역</h4>
      <ul>
        <li>단원: D4 평가·테스트·디버깅<span class="en">(Eval, Testing, and Debugging)</span></li>
        <li>주제: 품질 목표를 재는 평가 만들기(LLM 채점자 보정, 정답 세트, 회귀 테스트, 동작 검사, 지표), 트레이스로 실패 유형을 찾고 원인이 연동 코드인지 모델 출력인지 가르기</li>
        <li>출제 비중: 10%. 모의고사 70문항 중 7문항</li>
      </ul>
      <h4>② 챕터 구성</h4>
      <div class="tbl kv"><table>
        <tr><th>챕터</th><th>주제</th><th>시험 가이드 평가 항목</th></tr>
        <tr><td>CH 1</td><td>[[평가 설계|d4l1]]</td><td>평가 설계<span class="en">(Evaluation Design)</span></td></tr>
        <tr><td>CH 2</td><td>[[실패 유형 진단|d4l2]]</td><td>실패 유형 진단<span class="en">(Failure-Mode Diagnosis)</span></td></tr>
      </table></div>
      <h4>③ 출제 형태</h4>
      <ul>
        <li>상황: 품질 목표, 사람이 라벨을 단 데이터, 채점 결과 표, 트레이스 일부, 재현 절차</li>
        <li>질문
          <ul>
            <li>이 목표를 가장 잘 재는 평가는?<span class="en">(Which evaluation best measures the stated goal?)</span></li>
            <li>이 실패의 유형과 원인 층은?<span class="en">(What failure mode is this, and where does it originate?)</span></li>
            <li>증상이 아니라 원인을 고치는 조치는?<span class="en">(Which recovery addresses the cause rather than the symptom?)</span></li>
          </ul>
        </li>
        <li>자주 나오는 오답
          <ul>
            <li>LLM 채점자를 사람 판단과 비교하지 않고 바로 씀</li>
            <li>연동 코드 버그를 프롬프트로 고치려 함</li>
            <li>재시도나 더 큰 모델로 증상만 덮음</li>
          </ul>
        </li>
      </ul>
      <h4>④ 연계</h4>
      <ul>
        <li>공식 준비 강좌: <a href="https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security" target="_blank" rel="noopener">모듈 4 ↗</a>(평가, 보정된 LLM 채점자, 테스트·추적)</li>
        <li>공식 문서: <a href="https://platform.claude.com/docs/ko/test-and-evaluate/develop-tests" target="_blank" rel="noopener">성공 기준과 평가 만들기 ↗</a>, <a href="https://www.anthropic.com/research/demystifying-evals-for-ai-agents" target="_blank" rel="noopener">에이전트 평가(영어) ↗</a></li>
      </ul>`},

    {type:"concept", kind:"CONCEPT · 개념 설명", h:"성공 기준과 평가 종류",
     html:`<h4>① 성공 기준부터</h4>
      <div class="sample bad"><span class="sl">흐린 기준</span>"분류를 잘해야 함", "안전한 출력"</div>
      <div class="sample good"><span class="sl">잴 수 있는 기준</span>"실제 분포를 닮은 1만 건 보류 세트에서 F1 0.85 이상, 현재 기준보다 5% 향상"
"1만 번 시도 중 유해 판정 0.1% 미만"</div>
      <ul>
        <li>구체적이고, 잴 수 있고, 달성 가능하고, 용도에 맞아야 함</li>
        <li>대부분 여러 기준을 함께 봄: 과제 정확도, 일관성, 관련성, 말투, 개인정보 보호, 컨텍스트 활용, 지연, 비용</li>
      </ul>
      <h4>② 평가 종류</h4>
      <div class="tbl"><table>
        <tr><th>종류</th><th>무엇을 재나</th><th>예</th></tr>
        <tr><td>정답 세트<span class="en">(golden set)</span></td><td>기대 출력과 비교한 정확도</td><td>라벨이 있는 티켓 500건의 분류 정확도</td></tr>
        <tr><td>회귀 테스트</td><td>바꾼 뒤에도 전에 되던 것이 되는지</td><td>프롬프트·모델 변경마다 같은 세트 재실행</td></tr>
        <tr><td>동작 검사<span class="en">(behavioral check)</span></td><td>특정 행동을 하는지 안 하는지</td><td>환불 전에 승인 도구를 부르는가, 문서에 없으면 "모른다"고 하는가</td></tr>
        <tr><td>LLM 채점</td><td>규칙으로 판정하기 어려운 품질</td><td>요약이 원문에 충실한가, 말투가 기준에 맞는가</td></tr>
      </table></div>
      <h4>③ 설계 원칙</h4>
      <ul>
        <li>실제 작업 분포를 닮게. 경계 사례 포함: 관련 없거나 없는 입력, 지나치게 긴 입력, 사람도 판단이 갈리는 애매한 사례</li>
        <li>자동 채점이 가능하게 설계. 손으로 채점한 소수보다 자동 채점한 다수가 나음</li>
        <li>채점 방식은 빠르고 믿을 수 있는 순서로: 코드 채점(정확히 일치, 문자열 포함) → LLM 채점 → 사람 채점(느리고 비쌈)</li>
        <li>에이전트 평가는 최종 결과물을 채점. 정해진 경로를 따랐는지만 보면 더 나은 다른 경로를 실패로 처리하게 됨</li>
        <li>운영 로그에서 실패 사례를 계속 평가 세트에 추가</li>
      </ul>
      <p class="cap">출처: <a href="https://platform.claude.com/docs/ko/test-and-evaluate/develop-tests" target="_blank" rel="noopener">성공 기준과 평가 만들기 ↗</a>, <a href="https://www.anthropic.com/research/demystifying-evals-for-ai-agents" target="_blank" rel="noopener">에이전트 평가(영어) ↗</a></p>
      <div class="callout">📖 <b>용어 카드</b>
        <ul>
          <li><b>보류 세트(held-out set)</b>: 프롬프트를 다듬을 때 보지 않고 따로 남겨 둔 평가 문항. 과적합을 막음</li>
          <li><b>F1</b>: 정밀도(맞다고 한 것 중 실제로 맞은 비율)와 재현율(실제로 맞는 것 중 찾아낸 비율)을 함께 반영한 점수</li>
        </ul>
      </div>`},

    {type:"concept", kind:"CONCEPT · 개념 설명", h:"LLM 채점자 보정과 지표 선택",
     html:`<h4>① 보정 절차</h4>
      <div class="flow">
        <span class="nd">사람이 라벨을 단<br>표본 준비</span><span class="ar">→</span><span class="nd">같은 표본을<br>LLM 채점자로 채점</span><span class="ar">→</span><span class="nd hot">일치율 측정<br>불일치 사례 분석</span><span class="ar">→</span><span class="nd">채점 기준 수정<br>다시 측정</span><span class="ar">→</span><span class="nd">기준 통과 후<br>대규모 적용</span>
      </div>
      <ul>
        <li>LLM 채점자는 먼저 신뢰도를 확인하고 나서 규모를 키움. 사람 판단과 얼마나 일치하는지가 채점자의 품질</li>
        <li>불일치가 특정 유형에 몰리면 그 유형의 채점 기준을 구체화</li>
        <li>운영 중에도 일부를 정기적으로 사람이 다시 채점해 채점자가 어긋나지 않는지 확인</li>
      </ul>
      <h4>② 채점 프롬프트</h4>
      <ul>
        <li>자세하고 분명한 기준: "첫 문장에 회사명이 없으면 incorrect"</li>
        <li>정해진 형식의 결과: <code>correct</code>/<code>incorrect</code>, 또는 1~5 척도. 서술형 평가는 빠르게 모으기 어려움</li>
        <li>채점 모델의 사고를 켜서 판단 전에 추론하게 함</li>
        <li>채점할 답과 기준을 태그로 나눠 넣음</li>
      </ul>
      <h4>③ 지표 고르기</h4>
      <div class="tbl"><table>
        <tr><th>목표</th><th>맞는 지표</th></tr>
        <tr><td>놓치면 안 되는 사례 찾기(사기, 위험 신호)</td><td>재현율. 거짓 음성 비율</td></tr>
        <tr><td>잘못 막으면 안 되는 경우(정상 거래 차단)</td><td>정밀도. 거짓 양성 비율</td></tr>
        <tr><td>분류가 불균형할 때</td><td>분류별 F1. 전체 정확도는 다수 분류에 가려짐</td></tr>
        <tr><td>운영 요구</td><td>응답 시간, 완료된 작업당 비용</td></tr>
        <tr><td>에이전트 신뢰성</td><td>여러 번 시도 중 성공 비율. 출력이 매번 달라질 수 있으므로 한 번 실행으로 판단하지 않음</td></tr>
      </table></div>
      <p class="cap">출처: <a href="https://platform.claude.com/docs/ko/test-and-evaluate/develop-tests" target="_blank" rel="noopener">성공 기준과 평가 만들기 ↗</a>, <a href="https://www.anthropic.com/research/demystifying-evals-for-ai-agents" target="_blank" rel="noopener">에이전트 평가(영어) ↗</a></p>`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 1: A judge nobody checked", ts:"4.1",
     q:`A team uses Claude as an LLM judge to score 5,000 support replies a day for "policy compliance." Scores look excellent, but a manual audit of 50 replies finds that the judge passed 9 replies that violated the refund policy. What should the team do FIRST?`,
     ko:`팀이 Claude를 LLM 채점자로 써서 하루 5,000건의 지원 답변을 "정책 준수"로 채점함. 점수는 매우 좋은데, 50건을 사람이 감사해 보니 환불 정책을 어긴 답변 9건을 채점자가 통과시켰음. 팀이 가장 먼저 해야 할 일은 무엇인가?`,
     opts:[
       {t:`Score a human-labeled sample with the judge, analyze disagreements, and tighten the rubric until agreement is high.`, ko:`사람이 라벨을 단 표본을 채점자로 채점하고, 불일치를 분석하고, 일치율이 높아질 때까지 기준 다듬기`, ok:true},
       {t:`Switch the judge to a larger model so that it catches subtle policy violations by itself.`, ko:`미묘한 위반도 스스로 잡도록 채점자를 더 큰 모델로 바꾸기`},
       {t:`Average three runs of the same judge prompt so that random grading errors cancel out.`, ko:`무작위 채점 오류가 상쇄되도록 같은 채점 프롬프트를 세 번 돌려 평균 내기`},
       {t:`Drop the judge and have people grade all 5,000 replies by hand every single day.`, ko:`채점자를 없애고 매일 5,000건 전부를 사람이 손으로 채점하기`}
     ],
     explain:{ good:`채점자가 사람 판단과 얼마나 일치하는지 확인하지 않은 것이 원인임. 라벨이 있는 표본으로 일치율을 재고, 불일치 사례에서 드러난 기준의 빈틈을 고친 뒤 다시 재는 것이 보정 절차임.`,
       wrongs:[`<b>B:</b> 모델을 바꿔도 기준이 모호하면 같은 유형을 놓칠 수 있고, 여전히 보정되지 않은 채점자임.`,
               `<b>C:</b> 같은 기준의 체계적 오류는 평균 내도 사라지지 않음.`,
               `<b>D:</b> 느리고 비싸며 규모를 감당할 수 없음. 사람은 보정과 정기 점검에 씀.`]},
     principle:"원칙 ⑤ 측정 후 최적화",
     hint:`채점자 자체를 무엇과 비교해야 믿을 수 있는지 생각할 것.`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 2: Measuring the right thing", ts:"4.1",
     q:`A fraud-screening step flags transactions for human review. Fraud is about 1% of traffic. A new prompt raises overall accuracy from 97% to 99%, and the team wants to ship it. Missing fraud is far more costly than reviewing a false alarm. Which evaluation result should decide the release?`,
     ko:`사기 탐지 단계가 거래를 사람 검토 대상으로 표시함. 사기는 전체의 약 1%임. 새 프롬프트가 전체 정확도를 97%에서 99%로 올렸고, 팀은 배포하려 함. 사기를 놓치는 비용이 잘못된 경보를 검토하는 비용보다 훨씬 큼. 배포를 결정할 평가 결과는 무엇인가?`,
     opts:[
       {t:`Recall on the fraud class from a labeled set, compared between the old and new prompts.`, ko:`라벨이 있는 세트에서 사기 분류의 재현율을 이전과 새 프롬프트로 비교한 결과`, ok:true},
       {t:`Overall accuracy on the same set, since it already improved by two full points.`, ko:`이미 2%p 올랐으므로 같은 세트의 전체 정확도`},
       {t:`The average length of the explanations each prompt gives for its decisions.`, ko:`각 프롬프트가 판단마다 내놓는 설명의 평균 길이`},
       {t:`The share of transactions that each prompt flags, where fewer flags is better.`, ko:`각 프롬프트가 표시하는 거래 비율. 적을수록 좋음`}
     ],
     explain:{ good:`사기가 1%뿐이라 전부 정상으로 판정해도 정확도가 99%임. 놓치는 비용이 큰 목표에는 사기 분류의 재현율을 비교해야 함.`,
       wrongs:[`<b>B:</b> 불균형한 데이터에서 전체 정확도는 다수 분류에 가려져 사기 탐지 성능을 보여 주지 못함.`,
               `<b>C:</b> 설명 길이는 탐지 성능과 관계없음.`,
               `<b>D:</b> 표시를 줄이면 사기를 더 놓칠 수 있어 목표와 반대 방향임.`]},
     principle:"원칙 ⑤ 측정 후 최적화",
     hint:`데이터가 불균형할 때 전체 정확도가 무엇을 숨기는지 생각할 것.`,
     why:{ q:`이 상황에서 정답을 결정하는 근거는 무엇인가?`,
       opts:[ {t:`지표는 품질 목표와 실패 비용에 맞춰 골라야 하며, 놓치는 비용이 크면 재현율이 핵심이기 때문임`, ok:true},
              {t:`정확도는 LLM 평가에 쓸 수 없는 지표이기 때문임`},
              {t:`재현율은 항상 정밀도보다 중요하기 때문임`},
              {t:`라벨이 있는 세트는 정확도 계산에 쓸 수 없기 때문임`} ],
       explain:`어떤 오류가 더 비싼지가 지표를 정함.` }}
  ]},

  /* ================= CH 2 실패 유형 진단 ================= */
  { id:"d4l2", ch:"CH 2", obj:"4.2", title:"실패 유형 진단", steps:[
    {type:"concept", kind:"CONCEPT · 개념 설명", h:"실패 유형과 처방",
     html:`<h4>① 여섯 가지 실패 유형</h4>
      <div class="tbl"><table>
        <tr><th>유형</th><th>트레이스에서 보이는 것</th><th>원인을 고치는 처방</th></tr>
        <tr><td>환각<span class="en">(hallucination)</span></td><td>자료에 없는 사실, 지어낸 인용·숫자</td><td>"모르면 모른다" 허용, 긴 문서는 인용 먼저 뽑기, 출처 인용, 주어진 자료만 쓰라고 지시</td></tr>
        <tr><td>거절<span class="en">(refusal)</span></td><td><code>stop_reason: "refusal"</code>, HTTP 200</td><td><code>stop_details.category</code> 확인. 부분 출력은 버림. 정상 작업이면 요청 표현 점검, 대체 모델로 넘기기</td></tr>
        <tr><td>덜 행동함<span class="en">(under-acting)</span></td><td>바꾸라는 뜻이었는데 제안만 하거나, 도구를 부르지 않고 끝냄</td><td>"제안해 줘" 대신 "바꿔라"처럼 행동을 명시. 기본으로 실행하라는 시스템 프롬프트</td></tr>
        <tr><td>컨텍스트 손실<span class="en">(context loss)</span></td><td>긴 대화 뒤 앞서 정한 규칙·결정을 잊음</td><td>규칙을 시스템 프롬프트나 매 요청에 유지, 압축 시 보존할 내용 지정, 상태를 파일·메모리로 외부화</td></tr>
        <tr><td>형식 이탈<span class="en">(format drift)</span></td><td>처음엔 맞던 JSON·필드가 점점 어긋남</td><td>구조화된 출력이나 엄격한 도구 사용으로 스키마 보장</td></tr>
        <tr><td>일관성 부족<span class="en">(inconsistent output)</span></td><td>같은 입력에 매번 다른 판단</td><td>판단 기준 명시, 서로 다른 예시, 출력 형식 고정. 여러 번 실행해 차이를 측정</td></tr>
      </table></div>
      <h4>② 거절 응답 다루기</h4>
      <ul>
        <li>거절은 오류가 아니라 정상 응답(200). 재시도 로직이 오류 코드만 보면 놓침</li>
        <li><code>category</code>: <code>cyber</code>, <code>bio</code>, <code>frontier_llm</code>, <code>reasoning_extraction</code>, <code>general_harms</code>. <code>explanation</code>은 문구가 바뀔 수 있으므로 파싱하지 말고 표시만</li>
        <li><code>reasoning_extraction</code>: 응답이나 JSON 필드에 사고 과정을 그대로 쓰라고 요구할 때 생김. <code>&lt;thinking&gt;</code> 칸, <code>reasoning</code> 필드를 빼고, 필요하면 사고 요약 표시(<code>display: "summarized"</code>)를 씀</li>
        <li>스트리밍 중간에 거절되면 이미 받은 부분 출력은 불완전하므로 버림</li>
      </ul>
      <p class="cap">출처: <a href="https://platform.claude.com/docs/ko/test-and-evaluate/strengthen-guardrails/reduce-hallucinations" target="_blank" rel="noopener">환각 줄이기 ↗</a>, <a href="https://platform.claude.com/docs/ko/build-with-claude/refusals-and-fallback" target="_blank" rel="noopener">거절과 대체 모델 ↗</a>, <a href="https://platform.claude.com/docs/ko/build-with-claude/prompt-engineering/claude-prompting-best-practices" target="_blank" rel="noopener">프롬프트 모범 사례 ↗</a></p>`},

    {type:"concept", kind:"CONCEPT · 개념 설명", h:"연동 코드인가, 모델 출력인가",
     html:`<h4>① 원인 층 가르기</h4>
      <div class="flow">
        <span class="nd">증상</span><span class="ar">→</span><span class="nd hot">실제로 보낸 요청<br>원본 확인</span><span class="ar">→</span><span class="nd">응답 원본과<br>stop_reason 확인</span><span class="ar">→</span><span class="nd">우리 코드가<br>응답을 어떻게 처리했나</span>
      </div>
      <ul>
        <li>모델이 받은 것과 돌려준 것을 원본 그대로 확인하기 전에는 프롬프트를 고치지 않음</li>
        <li>요청이 의도와 다르면 연동 코드 문제, 요청은 맞는데 응답이 틀리면 모델 출력 문제</li>
      </ul>
      <h4>② 연동 코드에서 자주 생기는 원인</h4>
      <div class="tbl"><table>
        <tr><th>증상</th><th>연동 코드 원인</th></tr>
        <tr><td>JSON이 중간에 끊겨 파싱 실패</td><td><code>max_tokens</code>에서 잘렸는데 <code>stop_reason</code>을 확인하지 않음</td></tr>
        <tr><td>모델이 이미 받은 도구 결과를 다시 요청</td><td><code>tool_result</code>를 대화에 붙이지 않았거나 <code>tool_use_id</code>를 잘못 짝지음</td></tr>
        <tr><td>스트리밍 답의 글자가 빠지거나 섞임</td><td>블록 순번을 무시하고 델타를 이어 붙임</td></tr>
        <tr><td>사고가 조용히 꺼지거나 400 오류</td><td>도구 결과와 함께 사고 블록을 수정하거나 빼고 돌려보냄</td></tr>
        <tr><td>엉뚱한 고객 자료로 답함</td><td>검색 단계가 다른 문서를 넣음, 템플릿 변수 누락</td></tr>
        <tr><td>지시를 무시한 것처럼 보임</td><td>지시가 담긴 블록이 실제 요청에 빠짐(조건문, 잘린 컨텍스트)</td></tr>
      </table></div>
      <h4>③ 증상이 아니라 원인</h4>
      <div class="sample bad"><span class="sl">증상 덮기</span>파싱 실패마다 같은 요청 재시도
"반드시 완전한 JSON을 출력할 것" 한 줄 추가
더 큰 모델로 교체</div>
      <div class="sample good"><span class="sl">원인 고치기</span>잘림이면 한도 조정과 <code>stop_reason</code> 분기
형식 문제면 구조화된 출력
코드 버그면 코드 수정 후 그 사례를 회귀 테스트에 추가</div>
      <p class="cap">출처: <a href="https://platform.claude.com/docs/ko/build-with-claude/handling-stop-reasons" target="_blank" rel="noopener">중지 이유 다루기 ↗</a>, <a href="https://platform.claude.com/docs/ko/agents-and-tools/tool-use/troubleshooting-tool-use" target="_blank" rel="noopener">도구 사용 문제 해결 ↗</a>, <a href="https://platform.claude.com/docs/ko/build-with-claude/streaming" target="_blank" rel="noopener">스트리밍 ↗</a></p>
      <div class="callout">📖 <b>용어 카드</b>
        <ul>
          <li><b>트레이스(trace)</b>: 요청, 응답, 도구 호출과 결과를 순서대로 기록한 실행 기록</li>
          <li><b>연동 코드(integration layer)</b>: API를 부르고 응답을 처리하는 우리 쪽 코드. 프롬프트 조립, 도구 실행, 파싱 포함</li>
        </ul>
      </div>`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 1: Truncated JSON", ts:"4.2",
     q:`An extraction service parses Claude's reply as JSON. About 3% of long contracts fail with "Unexpected end of JSON input." The developer's fix so far is to retry failures and to add "Always return complete JSON" to the prompt, which has not helped. The trace for a failure shows stop_reason "max_tokens." What is the cause, and what is the right fix?`,
     ko:`추출 서비스가 Claude의 답을 JSON으로 파싱함. 긴 계약서의 약 3%가 "Unexpected end of JSON input"으로 실패함. 개발자는 지금까지 실패를 재시도하고 프롬프트에 "항상 완전한 JSON을 반환할 것"을 추가했지만 효과가 없었음. 실패 사례의 트레이스를 보면 stop_reason이 "max_tokens"임. 원인과 맞는 해결책은 무엇인가?`,
     opts:[
       {t:`Output hit the token cap; raise max_tokens, check stop_reason before parsing, and use structured outputs.`, ko:`출력이 토큰 한도에 닿음. max_tokens를 올리고, 파싱 전에 stop_reason을 확인하고, 구조화된 출력 쓰기`, ok:true},
       {t:`The model is hallucinating fields; add examples of valid JSON and lower the effort level.`, ko:`모델이 필드를 지어냄. 올바른 JSON 예시를 넣고 노력 수준 낮추기`},
       {t:`The model refused part of the contract; rephrase the prompt to avoid triggering a refusal.`, ko:`모델이 계약서 일부를 거절함. 거절이 나오지 않도록 프롬프트 표현 바꾸기`},
       {t:`The API is unstable for long inputs; keep retrying with exponential backoff until it parses.`, ko:`긴 입력에서 API가 불안정함. 파싱될 때까지 지수 백오프로 계속 재시도하기`}
     ],
     explain:{ good:`stop_reason "max_tokens"는 출력이 한도에서 잘렸다는 뜻이며, 원인은 연동 코드의 한도 설정과 확인 누락임. 한도를 올리고 파싱 전에 stop_reason으로 분기하며, 형식은 구조화된 출력으로 보장함.`,
       wrongs:[`<b>B:</b> 지어낸 것이 아니라 잘린 것임. 노력 수준을 낮춰도 한도 문제는 그대로임.`,
               `<b>C:</b> 거절이면 stop_reason이 "refusal"임.`,
               `<b>D:</b> 같은 한도로 재시도하면 같은 곳에서 다시 잘림.`]},
     principle:"원칙 ③ 원인 층 찾기",
     hint:`트레이스의 stop_reason이 무엇을 알려 주는지부터 볼 것.`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 2: Suggestions instead of edits", ts:"4.2",
     q:`An internal coding agent receives tickets such as "Can you suggest how to fix the date parsing bug in utils.py?" Engineers expect the file to be changed, but the agent replies with a description of possible fixes and makes no edits. Tool definitions and permissions are correct. Which change addresses the cause?`,
     ko:`사내 코딩 에이전트가 "utils.py의 날짜 파싱 버그를 어떻게 고칠지 제안해 줄래?" 같은 티켓을 받음. 엔지니어는 파일이 수정되길 기대하지만, 에이전트는 가능한 수정 방법을 설명만 하고 파일은 바꾸지 않음. 도구 정의와 권한은 정상임. 원인을 고치는 변경은 무엇인가?`,
     opts:[
       {t:`State in the system prompt that the agent should implement changes by default rather than only suggest them.`, ko:`제안만 하지 말고 기본으로 변경을 실행하라고 시스템 프롬프트에 명시하기`, ok:true},
       {t:`Force tool_choice to the edit tool on every turn so that the agent must change a file each time.`, ko:`매 차례 수정 도구로 tool_choice를 강제해 에이전트가 항상 파일을 바꾸게 하기`},
       {t:`Switch to a larger model, since the current one cannot handle multi-step code changes.`, ko:`현재 모델은 여러 단계 코드 변경을 못 하므로 더 큰 모델로 바꾸기`},
       {t:`Retry each ticket until a response arrives that contains an edit tool call.`, ko:`수정 도구 호출이 담긴 응답이 올 때까지 티켓마다 재시도하기`}
     ],
     explain:{ good:`최신 모델은 지시를 정확히 따르므로 "제안해 줄래"에는 제안으로 답함. 덜 행동하는 문제의 원인은 요청 표현이며, 기본으로 변경을 실행하라는 지시가 이를 고침.`,
       wrongs:[`<b>B:</b> 강제 호출은 최신 상위 모델에서 400 오류이며, 수정이 필요 없는 차례에도 파일을 바꾸게 됨.`,
               `<b>C:</b> 능력 문제가 아니라 지시 해석 문제임.`,
               `<b>D:</b> 같은 지시로는 같은 행동이 반복되고 비용만 늘어남.`]},
     principle:"원칙 ④ 모델이 읽는 곳에 지침",
     hint:`모델이 요청을 문자 그대로 어떻게 읽었는지 생각할 것.`,
     why:{ q:`이 상황에서 정답을 결정하는 근거는 무엇인가?`,
       opts:[ {t:`도구와 권한이 정상이므로 원인은 모델이 읽는 지시에 있고, 지시를 바꾸는 것이 원인을 고치는 것이기 때문임`, ok:true},
              {t:`코딩 에이전트는 시스템 프롬프트 없이는 도구를 쓸 수 없기 때문임`},
              {t:`제안형 질문은 API가 도구 사용을 막기 때문임`},
              {t:`덜 행동하는 문제는 항상 모델 크기 문제이기 때문임`} ],
       explain:`연동 쪽이 정상임을 확인했으면 남은 원인 층은 지시임.` }}
  ]},

  /* ================= D4 미니테스트 ================= */
  { id:"d4test", type:"test", title:"D4 미니테스트 · 6문항", questions:[

    { ts:"4.1", lvl:"기초",
      q:`A team must choose how to grade a new eval of 2,000 cases where the expected answer is one of five category labels. Which grading method should they use?`,
      ko:`팀이 기대 답이 다섯 분류 이름 중 하나인 2,000건 평가의 채점 방식을 정해야 함. 어떤 채점 방식을 써야 하는가?`,
      opts:[
        {t:`Code-based exact match against the expected label.`, ko:`기대 분류 이름과의 정확한 일치를 코드로 채점`, ok:true},
        {t:`An LLM judge that rates each answer from 1 to 5.`, ko:`답마다 1~5점을 매기는 LLM 채점자`},
        {t:`Human reviewers who grade each of the 2,000 answers.`, ko:`2,000건을 하나하나 채점하는 사람 검토자`},
        {t:`Answer length compared with the average label length.`, ko:`답의 길이를 분류 이름 평균 길이와 비교`}
      ],
      explain:{ good:`정답이 정해진 분류 이름이면 코드로 정확히 일치하는지 보는 것이 가장 빠르고 믿을 수 있음. 채점 방식은 코드 → LLM → 사람 순서로 고름.`,
        wrongs:[`<b>B:</b> 규칙으로 판정할 수 있는데 판단이 섞여 신뢰도만 떨어짐.`,
                `<b>C:</b> 느리고 비싸며 필요 없음.`,
                `<b>D:</b> 길이는 정답 여부와 관계없음.`]},
      principle:"원칙 ⑤ 측정 후 최적화" },

    { ts:"4.1", lvl:"실전",
      q:`A refund agent should always call verify_order before issue_refund, and it should never refund more than the order total. The team's current eval only checks whether the final reply sounds polite and helpful. What should they add?`,
      ko:`환불 에이전트는 issue_refund 전에 항상 verify_order를 불러야 하고, 주문 금액보다 많이 환불하면 절대 안 됨. 팀의 현재 평가는 최종 답이 정중하고 도움이 되는지만 봄. 무엇을 추가해야 하는가?`,
      opts:[
        {t:`Behavioral checks over traces: verify_order precedes issue_refund, and refund amount never exceeds the total.`, ko:`트레이스에 대한 동작 검사: verify_order가 issue_refund보다 먼저인지, 환불액이 주문 금액을 넘지 않는지`, ok:true},
        {t:`A second LLM judge that also rates the final reply for politeness on a scale of 1 to 5.`, ko:`최종 답의 정중함을 1~5점으로 한 번 더 채점하는 두 번째 LLM 채점자`},
        {t:`A word count check that flags replies longer than the team's preferred length.`, ko:`팀이 선호하는 길이보다 긴 답을 표시하는 단어 수 검사`},
        {t:`A customer satisfaction survey sent after each refund conversation ends.`, ko:`환불 대화가 끝날 때마다 보내는 고객 만족도 설문`}
      ],
      explain:{ good:`요구사항이 행동(호출 순서, 금액 한도)이므로 트레이스를 보고 그 행동을 했는지 검사해야 함. 최종 답의 말투로는 알 수 없음.`,
        wrongs:[`<b>B:</b> 같은 말투 평가를 반복할 뿐 행동은 재지 않음.`,
                `<b>C:</b> 길이는 요구사항과 무관함.`,
                `<b>D:</b> 느리고 간접적이며 잘못된 환불을 잡지 못함.`]},
      principle:"원칙 ① 결정적 통제" },

    { ts:"4.1", lvl:"실전",
      q:`An agent that fixes failing tests is scored by checking whether it ran the exact sequence of tools the team expected. A new model version scores lower, yet engineers notice it fixes more bugs using a shorter path. What change to the eval is MOST appropriate?`,
      ko:`실패한 테스트를 고치는 에이전트를, 팀이 예상한 도구 순서를 정확히 따랐는지로 채점함. 새 모델 버전은 점수가 낮은데, 엔지니어가 보니 더 짧은 경로로 더 많은 버그를 고침. 평가를 어떻게 바꾸는 것이 가장 맞는가?`,
      opts:[
        {t:`Grade the outcome, such as whether the test suite passes, instead of the exact path taken.`, ko:`거친 경로가 아니라 테스트 통과 같은 결과로 채점하기`, ok:true},
        {t:`Keep the path check and add more expected tool sequences for the new model.`, ko:`경로 검사를 유지하고 새 모델용 기대 도구 순서를 더 추가하기`},
        {t:`Keep the old model, since the eval shows the new version performs worse.`, ko:`평가에서 새 버전이 더 나쁘게 나왔으므로 예전 모델 유지하기`},
        {t:`Replace the eval with engineers' impressions of which model feels better.`, ko:`어느 모델이 더 나아 보이는지 엔지니어의 인상으로 평가 대체하기`}
      ],
      explain:{ good:`에이전트는 예상과 다른 올바른 경로를 찾을 수 있음. 정해진 단계를 따랐는지보다 결과물을 채점해야 더 나은 해결을 실패로 처리하지 않음.`,
        wrongs:[`<b>B:</b> 여전히 경로를 채점해 다른 올바른 경로를 실패로 봄.`,
                `<b>C:</b> 잘못 설계된 평가를 근거로 더 나은 모델을 버림.`,
                `<b>D:</b> 측정 가능한 결과를 버리고 주관적 판단에 기댐.`]},
      principle:"원칙 ⑤ 측정 후 최적화" },

    { ts:"4.2", lvl:"기초",
      q:`A response returns HTTP 200 with stop_reason "refusal" and stop_details.category "reasoning_extraction." The system prompt asks the model to write its step-by-step reasoning inside <thinking> tags before every answer. What is the right fix?`,
      ko:`응답이 HTTP 200, stop_reason "refusal", stop_details.category "reasoning_extraction"으로 옴. 시스템 프롬프트는 모든 답 앞에 <thinking> 태그 안에 단계별 추론을 쓰라고 요구함. 맞는 해결책은 무엇인가?`,
      opts:[
        {t:`Remove the request for written reasoning and, if needed, read summarized thinking blocks instead.`, ko:`추론을 글로 쓰라는 요구를 빼고, 필요하면 요약된 사고 블록을 대신 읽기`, ok:true},
        {t:`Retry the request with exponential backoff, since a 200 refusal is a temporary error.`, ko:`200 거절은 일시적 오류이므로 지수 백오프로 재시도하기`},
        {t:`Rename the tags to <scratchpad> so that the classifier no longer recognizes them.`, ko:`분류기가 알아보지 못하도록 태그 이름을 <scratchpad>로 바꾸기`},
        {t:`Parse the explanation text to decide which sentence of the prompt to delete.`, ko:`어느 문장을 지울지 정하려고 explanation 글을 파싱하기`}
      ],
      explain:{ good:`reasoning_extraction은 응답에 사고 과정을 그대로 쓰라는 요구에서 생김. 그 요구를 빼고, 추론을 보고 싶으면 사고 요약 표시를 켜서 사고 블록을 읽음.`,
        wrongs:[`<b>B:</b> 일시적 오류가 아니며 같은 프롬프트면 다시 거절됨.`,
                `<b>C:</b> 스크래치패드 칸도 같은 범주에 해당함.`,
                `<b>D:</b> explanation 문구는 바뀔 수 있어 파싱하지 말고 표시만 해야 함.`]},
      principle:"원칙 ② 문서화된 API 의미" },

    { ts:"4.2", lvl:"실전",
      q:`Users report that a multi-turn assistant sometimes answers questions about the wrong customer account. The prompt template has not changed. A trace of one failure shows the retrieved account record in the request belongs to a different customer ID than the one in the user's session. Where does the failure originate, and what should be fixed?`,
      ko:`여러 차례 대화하는 어시스턴트가 가끔 다른 고객 계정에 대해 답한다는 신고가 들어옴. 프롬프트 템플릿은 바뀌지 않았음. 실패 사례 하나의 트레이스를 보면 요청에 들어간 계정 기록의 고객 ID가 사용자 세션의 고객 ID와 다름. 실패는 어디서 생겼고 무엇을 고쳐야 하는가?`,
      opts:[
        {t:`In the integration layer's retrieval step; fix the lookup and add this case to regression tests.`, ko:`연동 코드의 검색 단계. 조회 로직을 고치고 이 사례를 회귀 테스트에 추가하기`, ok:true},
        {t:`In the model's output; add an instruction to double-check the customer ID before answering.`, ko:`모델 출력. 답하기 전에 고객 ID를 다시 확인하라는 지시 추가하기`},
        {t:`In the model's context handling; switch to a model with a larger context window.`, ko:`모델의 컨텍스트 처리. 더 큰 컨텍스트 창을 가진 모델로 바꾸기`},
        {t:`In prompt caching; disable caching so each request is processed from scratch.`, ko:`프롬프트 캐싱. 요청마다 처음부터 처리하도록 캐싱 끄기`}
      ],
      explain:{ good:`모델은 받은 자료대로 답했음. 잘못된 고객 기록이 요청에 들어간 것은 검색 단계의 버그이므로 연동 코드를 고치고, 재발을 막도록 회귀 테스트에 추가함.`,
        wrongs:[`<b>B:</b> 모델이 받은 자료 자체가 틀렸으므로 지시로는 고쳐지지 않음.`,
                `<b>C:</b> 컨텍스트 크기와 관계없는 자료 오류임.`,
                `<b>D:</b> 캐시는 같은 앞부분만 재사용하며 다른 고객 자료를 섞지 않음.`]},
      principle:"원칙 ③ 원인 층 찾기" },

    { ts:"4.2", lvl:"실전",
      q:`A long-running planning assistant follows the user's constraint "budget under $5,000" for the first hour, but after automatic compaction it starts proposing options well over budget. Which change addresses the cause?`,
      ko:`장시간 실행되는 기획 어시스턴트가 처음 한 시간은 사용자의 조건 "예산 5,000달러 미만"을 지키다가, 자동 압축 뒤부터 예산을 크게 넘는 안을 내놓기 시작함. 원인을 고치는 변경은 무엇인가?`,
      opts:[
        {t:`Keep standing constraints where compaction cannot drop them, such as the system prompt or a state file.`, ko:`시스템 프롬프트나 상태 파일처럼 압축으로 빠지지 않는 곳에 지속 조건 두기`, ok:true},
        {t:`Turn off compaction entirely and let the conversation grow until it hits the window.`, ko:`압축을 완전히 끄고 대화가 창 한계에 닿을 때까지 늘어나게 두기`},
        {t:`Raise the effort level so that the model remembers earlier turns more carefully.`, ko:`모델이 이전 차례를 더 신중히 기억하도록 노력 수준 올리기`},
        {t:`Ask the user to repeat the budget in every message for the rest of the session.`, ko:`남은 세션 동안 메시지마다 예산을 반복하라고 사용자에게 요청하기`}
      ],
      explain:{ good:`압축 요약에서 앞서 정한 조건이 빠진 컨텍스트 손실임. 계속 지켜야 할 조건은 압축 대상이 아닌 시스템 프롬프트나 외부 상태에 두거나, 압축 시 보존하도록 지시함.`,
        wrongs:[`<b>B:</b> 창 한계에 닿으면 결국 실패하고 비용과 지연이 커짐.`,
                `<b>C:</b> 이미 빠진 정보는 노력 수준으로 되살아나지 않음.`,
                `<b>D:</b> 시스템이 해결할 문제를 사용자에게 떠넘김.`]},
      principle:"원칙 ④ 모델이 읽는 곳에 지침" }
  ]}
]};
