/* PART 00: 시험 안내 */
window.CCAO.p0 = { id:"p0", lessons:[

  /* ================= 0-1 시험 구조와 출제 비중 ================= */
  { id:"p0l1", ch:"0-1", title:"시험 구조와 출제 비중", steps:[
    {type:"concept", kind:"OVERVIEW · 시험 개요", h:"CCDV-F 시험 개요",
     html:`<h4>① 시험 정보</h4>
      <div class="tbl kv"><table>
        <tr><th>항목</th><th>내용</th></tr>
        <tr><td>시험 이름</td><td>Claude Certified Developer – Foundations (CCDV-F)</td></tr>
        <tr><td>문항</td><td>70문항. 채점 문항 60개, 비채점 문항(unscored item) 10개</td></tr>
        <tr><td>비채점 문항</td><td>다음 시험에 쓸지 평가하는 문항. 점수에 반영되지 않음. 표시 없이 섞여 나옴</td></tr>
        <tr><td>문항 형식</td><td>시나리오 기반 객관식. 문항마다 고를 답의 개수 표시</td></tr>
        <tr><td>시간</td><td>120분</td></tr>
        <tr><td>합격 기준</td><td>환산 점수(scaled score) 720점 이상. 맞힌 결과를 100~1,000점 척도로 바꾼 점수</td></tr>
        <tr><td>성적표</td><td>합격 여부, 환산 점수, 단원(domain)별 정답 비율. 단원별 비율은 합격 판정에 쓰지 않음</td></tr>
        <tr><td>응시 방식</td><td>시험 운영 회사 Pearson의 온라인 감독 시험(OnVUE) 또는 Pearson 시험장</td></tr>
        <tr><td>시험 언어</td><td>영어, 일본어. 번역 도구와 AI 사용 불가</td></tr>
        <tr><td>응시료</td><td>$125. 결제 화면 금액에 파트너 할인 반영</td></tr>
        <tr><td>예약 변경·취소</td><td>온라인 시험은 1시간 전, 시험장은 48시간 전까지. 그 뒤에 바꾸면 응시료 소멸</td></tr>
        <tr><td>신분증</td><td>정부 발급 사진 신분증. 등록 이름과 정확히 같아야 함</td></tr>
        <tr><td>재응시</td><td>대기 기간: 첫 탈락 후 14일, 두 번째 30일, 세 번째 90일. 12개월 동안 최대 4회. 응시할 때마다 응시료</td></tr>
        <tr><td>유효 기간</td><td>12개월. 기간 안에 감독 없는 무료 갱신 평가(renewal assessment)로 연장. 만료되면 정가로 전체 시험 재응시</td></tr>
        <tr><td>사전 요건</td><td>없음. 시험 결과만으로 자격 부여</td></tr>
      </table></div>
      <p class="cap">원문: <a href="https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946771/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf" target="_blank" rel="noopener">CCDV-F 시험 가이드 (2026년 12월 7일 적용) ↗</a></p>
      <h4>② 시험 대상</h4>
      <ul>
        <li>Claude로 애플리케이션, 에이전트, 업무 흐름을 만들어 실제 서비스에 내보내는 개발자</li>
        <li>직무 예: 소프트웨어 엔지니어, AI·ML 엔지니어, 풀스택·백엔드 개발자, 솔루션 엔지니어</li>
        <li>가이드가 그리는 응시자
          <ul>
            <li>소프트웨어 개발 경력 1~5년, Claude 실무 경험 6개월 이상</li>
            <li>Python이나 TypeScript 사용, REST API·JSON·명령줄 도구에 익숙함</li>
            <li>Git, GitHub Actions 같은 개발 주기(SDLC) 도구 사용</li>
          </ul>
        </li>
        <li>개발 경험이 없으면 먼저 볼 곳: [[PART B 개발 기초|part:pb]]</li>
      </ul>
      <h4>③ 다루는 제품</h4>
      <div class="tbl"><table>
        <tr><th>제품</th><th>정체</th><th>주로 다루는 단원</th></tr>
        <tr><td>Messages API와 SDK</td><td>프로그램에서 Claude를 부르는 기본 통로. SDK는 Python·TypeScript 등에서 API를 쉽게 쓰게 해 주는 라이브러리</td><td>D2, D5, D6</td></tr>
        <tr><td>Claude Agent SDK</td><td>Claude Code와 같은 에이전트 실행 구조를 내 프로그램 안에서 쓰는 라이브러리</td><td>D1, D7</td></tr>
        <tr><td>Claude Managed Agents</td><td>Anthropic이 운영하는 실행 환경에서 에이전트를 돌리는 서비스</td><td>D1</td></tr>
        <tr><td>Claude Code</td><td>터미널, 데스크톱, IDE, 웹, 모바일에서 쓰는 코딩 에이전트</td><td>D3, D7</td></tr>
        <tr><td>MCP(Model Context Protocol)</td><td>외부 시스템의 도구와 자료를 Claude에 연결하는 공개 규격</td><td>D8</td></tr>
      </table></div>`},

    {type:"concept", kind:"BLUEPRINT · 출제 범위", h:"8개 단원과 이 사이트의 파트 구성",
     html:`<h4>① 단원별 비중</h4>
      <div class="tbl"><table>
        <tr><th>단원</th><th>비중</th><th>사이트 파트</th><th>모의고사 문항</th><th>준비 강좌 모듈</th></tr>
        <tr><td>D1 에이전트와 워크플로<span class="en">(Agents and Workflows)</span></td><td>17%</td><td>[[PART 01|part:p1]]</td><td>12</td><td>2</td></tr>
        <tr><td>D2 애플리케이션과 통합<span class="en">(Applications and Integration)</span></td><td>20%</td><td>[[PART 02|part:p2]]</td><td>14</td><td>2, 3, 4, 5</td></tr>
        <tr><td>D3 Claude Code<span class="en">(Claude Code)</span></td><td>8%</td><td>[[PART 03|part:p3]]</td><td>6</td><td>3</td></tr>
        <tr><td>D4 평가·테스트·디버깅<span class="en">(Eval, Testing, and Debugging)</span></td><td>10%</td><td>[[PART 04|part:p4]]</td><td>7</td><td>4</td></tr>
        <tr><td>D5 모델 선택과 최적화<span class="en">(Model Selection and Optimization)</span></td><td>12%</td><td>[[PART 05|part:p5]]</td><td>8</td><td>1, 4, 5</td></tr>
        <tr><td>D6 프롬프트·컨텍스트 엔지니어링<span class="en">(Prompt and Context Engineering)</span></td><td>15%</td><td>[[PART 06|part:p6]]</td><td>10</td><td>2</td></tr>
        <tr><td>D7 보안과 안전<span class="en">(Security and Safety)</span></td><td>8%</td><td>[[PART 07|part:p7]]</td><td>6</td><td>4</td></tr>
        <tr><td>D8 도구와 MCP<span class="en">(Tools and MCP)</span></td><td>10%</td><td>[[PART 08|part:p8]]</td><td>7</td><td>2, 3</td></tr>
      </table></div>
      <ul>
        <li>비중: 채점 문항 중 그 단원이 차지하는 비율</li>
        <li>모의고사 문항: 이 사이트 [[모의고사|exam]] 70문항의 단원별 개수</li>
        <li>준비 강좌 모듈: 가까운 내용을 다루는 <a href="https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations" target="_blank" rel="noopener">공식 준비 강좌(Prep Course) ↗</a>의 모듈 번호. 모듈 이름과 학습 목표 기준의 추천</li>
      </ul>
      <h4>② 단원별 평가 항목</h4>
      <div class="tbl"><table>
        <tr><th>단원</th><th>평가 항목</th></tr>
        <tr><td>D1</td><td>[[구조와 실행 환경 선택|d1l1]]<span class="en">(Architecture and Runtime Selection)</span><br>[[Agent SDK 구성과 훅|d1l2]]<span class="en">(Agent SDK Construction and Hooks)</span><br>[[에이전트 패턴 진단|d1l3]]<span class="en">(Agent Pattern Diagnosis)</span></td></tr>
        <tr><td>D2</td><td>[[Messages API 동작|d2l1]]<span class="en">(Messages API Mechanics)</span><br>[[애플리케이션 경계와 사용 환경별 동작|d2l2]]<span class="en">(Application Boundary and Surface Behavior)</span><br>[[설정과 개발 주기 통합|d2l3]]<span class="en">(Configuration and SDLC Integration)</span><br>[[통합 복원력|d2l4]]<span class="en">(Integration Resilience)</span></td></tr>
        <tr><td>D3</td><td>[[Claude Code 운영|d3l1]]<span class="en">(Claude Code Operation)</span><br>[[Claude Code 맞춤 설정과 확장|d3l2]]<span class="en">(Claude Code Customization and Extension)</span></td></tr>
        <tr><td>D4</td><td>[[평가 설계|d4l1]]<span class="en">(Evaluation Design)</span><br>[[실패 유형 진단|d4l2]]<span class="en">(Failure-Mode Diagnosis)</span></td></tr>
        <tr><td>D5</td><td>[[생성 원리와 모델 옵션|d5l1]]<span class="en">(Generation Mechanics and Model Options)</span><br>[[모델 등급 선택과 릴리스 대비|d5l2]]<span class="en">(Model Tier Selection and Release Planning)</span><br>[[비용 진단과 최적화|d5l3]]<span class="en">(Cost Diagnosis and Optimization)</span></td></tr>
        <tr><td>D6</td><td>[[긴 세션의 컨텍스트 관리|d6l1]]<span class="en">(Context Management for Long-Running Sessions)</span><br>[[프롬프트 수정|d6l2]]<span class="en">(Prompt Revision)</span><br>[[구조화된 출력과 방어적 파싱|d6l3]]<span class="en">(Structured Output and Defensive Parsing)</span><br>[[근거 기반 답변과 출처 인용|d6l4]]<span class="en">(Grounding and Source Citation)</span></td></tr>
        <tr><td>D7</td><td>[[프롬프트 주입과 탈옥 방어|d7l1]]<span class="en">(Prompt Injection and Jailbreak Defense)</span><br>[[결정적 가드레일과 최소 권한|d7l2]]<span class="en">(Deterministic Guardrails and Least Privilege)</span><br>[[API 키와 자격 증명 관리|d7l3]]<span class="en">(API Key and Credential Handling)</span></td></tr>
        <tr><td>D8</td><td>[[도구 설계와 응답 다듬기|d8l1]]<span class="en">(Tool Design and Response Shaping)</span><br>[[MCP 서버 개발과 통합|d8l2]]<span class="en">(MCP Server Development and Integration)</span><br>[[기능 제공 방식 선택|d8l3]]<span class="en">(Capability Mechanism Selection)</span></td></tr>
      </table></div>`},

    {type:"concept", kind:"GUIDE · 학습 방법", h:"공식 자료와 이 사이트 사용 방법",
     html:`<h4>① 공식 자료</h4>
      <div class="tbl"><table>
        <tr><th>자료</th><th>내용</th><th>용도</th></tr>
        <tr><td><a href="https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946771/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf" target="_blank" rel="noopener">시험 가이드 ↗</a></td><td>출제 단원, 단원별 비중, 평가 항목, 샘플 문항 3개</td><td>범위 확인. 샘플 문항 풀어 보기</td></tr>
        <tr><td><a href="https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations" target="_blank" rel="noopener">공식 준비 강좌 ↗</a></td><td>모듈 5개. 로그인 필요</td><td>파트를 시작하기 전에 가까운 모듈 먼저 보기</td></tr>
        <tr><td><a href="https://platform.claude.com/docs/ko/home" target="_blank" rel="noopener">Claude Platform 문서 ↗</a></td><td>Messages API, 도구 사용, 프롬프트 캐싱, 구조화된 출력, 모델 정보</td><td>레슨마다 연결된 문서로 세부 확인</td></tr>
        <tr><td><a href="https://code.claude.com/docs/ko/overview" target="_blank" rel="noopener">Claude Code 문서 ↗</a></td><td>Claude Code와 Agent SDK 설정, 훅, 스킬, 하위 에이전트</td><td>D1, D3, D7 세부 확인</td></tr>
        <tr><td><a href="https://anthropic-partners.skilljar.com/claude-certified-developer-foundations-certification" target="_blank" rel="noopener">시험 등록 페이지 ↗</a></td><td>시험 등록(Register). 결제는 Pearson에서 함. 로그인 필요</td><td>응시 등록</td></tr>
      </table></div>
      <h4>② 공식 준비 강좌 모듈</h4>
      <div class="tbl"><table>
        <tr><th>모듈</th><th>다루는 내용</th><th>가까운 단원</th></tr>
        <tr><td>1 · <a href="https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations" target="_blank" rel="noopener">MSO 기초<span class="en">(MSO Foundations)</span> ↗</a></td><td>토큰, 컨텍스트 윈도우, 샘플링과 비결정성, 모델군과 사고 설정, 예시 개수, SDK와 REST</td><td>D5, PART B</td></tr>
        <tr><td>2 · <a href="https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use" target="_blank" rel="noopener">운영 수준의 프롬프트·에이전트·도구 사용 ↗</a></td><td>프롬프트 작성, 사고 설정, 도구 스키마와 실행 반복, 스트리밍, 컨텍스트 관리, 에이전트 구성, 메모리, 이미지·PDF·배치</td><td>D1, D2, D6, D8</td></tr>
        <tr><td>3 · <a href="https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration" target="_blank" rel="noopener">Claude Code·MCP·통합 ↗</a></td><td>Claude Code 작업 흐름과 권한 모드, CLAUDE.md·규칙·훅·하위 에이전트, 스킬·플러그인, MCP 서버, 기업 시스템 인증</td><td>D3, D8, D2</td></tr>
        <tr><td>4 · <a href="https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-engineering-evals-security" target="_blank" rel="noopener">운영 엔지니어링·평가·보안 ↗</a></td><td>평가와 LLM 평가자 보정, 테스트와 추적, 재시도할 오류 구분, 비용·지연 예산, 프롬프트 주입·비밀값·데이터 경계</td><td>D4, D7, D2, D5</td></tr>
        <tr><td>5 · <a href="https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/accelerators-ip-contribution" target="_blank" rel="noopener">재사용 자산과 IP 기여 ↗</a></td><td>재사용 템플릿, 기여 절차, 실행 플랫폼 선택과 버전 고정, 플랫폼 비교</td><td>D2, D5</td></tr>
      </table></div>
      <h4>③ 가이드가 권하는 준비</h4>
      <ul>
        <li>도구를 쓰는 에이전트나 워크플로를 하나 이상 직접 만들어 배포하기. 들어갈 것
          <ul>
            <li>Agent SDK나 직접 만든 실행 구조</li>
            <li>직접 만든 도구나 MCP 서버</li>
            <li>구조화된 출력, 프롬프트 캐싱</li>
            <li>정답 세트(golden set) 기준 평가 실행</li>
            <li>결정적 가드레일(deterministic guardrail)</li>
          </ul>
        </li>
        <li>연습할 판단: 워크플로와 에이전트 중 선택, Messages API 요청 읽고 쓰기, 트레이스와 오류 출력으로 실패 진단, LLM 평가자를 사람 판정에 맞춰 보정, 캐시 중단점 배치, 실패한 프롬프트 수정, 문서 근거 답변, 도구·스킬·MCP 중 선택</li>
      </ul>
      <h4>④ 문제 풀이 규칙</h4>
      <ul>
        <li>연습 문제를 틀리면 힌트 먼저 표시. 두 번째로 틀리면 해설 공개, 오답으로 기록</li>
        <li>일부 문항은 정답 뒤에 이유 확인 질문. 이유까지 맞혀야 다음 화면으로 진행</li>
        <li>영어 지문 번역: 상단 KO 버튼으로 번역 끔, 문장 클릭, 항상 표시 중 선택</li>
        <li>미니테스트: 파트 끝의 단원별 확인 시험. 힌트 없이 진행. 통과 기준 정답률 75%</li>
        <li>[[모의고사|exam]]: 70문항, 120분. 단원 비중대로 출제. 번역 잠김</li>
        <li>진도와 정답 기록은 이 브라우저에만 저장. 다른 기기로 옮길 때는 상단 ⇅ 버튼 사용</li>
      </ul>
      <h4>⑤ 등록 전에 확인할 것</h4>
      <ul>
        <li>시험 프로필 이름은 신분증 이름과 같아야 함. 직접 수정은 1년에 한 번</li>
        <li>영어가 모국어가 아니면 예약 전에 Pearson에 시험 시간 연장 신청 가능. 절차: <a href="https://thevoyager141.github.io/cert-hub/#esl" target="_blank" rel="noopener">Cert Hub의 영어 시험 시간 연장 안내 ↗</a></li>
      </ul>`}
  ]},

  /* ================= 0-2 샘플 문항과 판단 원칙 ================= */
  { id:"p0l2", ch:"0-2", title:"샘플 문항과 판단 원칙", steps:[
    {type:"concept", kind:"TOPIC · 주제 설명", h:"문항이 출제되는 형태",
     html:`<h4>① 문항 구성</h4>
      <ul>
        <li>상황: 개발 중이거나 운영 중인 Claude 기능 하나. 코드 조각, 설정 파일, 트레이스, 오류 출력, 사용량 데이터가 함께 나옴</li>
        <li>증상: 응답이 중간에 끊김, 비용이 줄지 않음, 도구를 잘못 부름, 에이전트가 멈추지 않음 같은 관찰 결과</li>
        <li>질문: 가장 직접적인 수정, 가장 큰 효과, 가장 먼저 할 일을 고르게 함</li>
        <li>선택지: 샘플 문항 기준 4개. 복수 선택 문항은 고를 개수가 지문 끝에 표시됨. 예: (Select TWO.)</li>
      </ul>
      <h4>② 질문 표현</h4>
      <div class="tbl"><table>
        <tr><th>영어 표현</th><th>뜻</th><th>고를 답</th></tr>
        <tr><td>Which change MOST directly fixes the defect?</td><td>결함을 가장 직접 고치는 변경</td><td>원인 자체를 고치는 것. 증상을 줄이기만 하는 것은 오답</td></tr>
        <tr><td>largest cost reduction without changing the model's behavior</td><td>모델 동작을 바꾸지 않는 가장 큰 비용 절감</td><td>출력에 영향이 없는 조치. 모델 교체, 프롬프트 축약은 오답</td></tr>
        <tr><td>Which revision most reliably corrects the behavior?</td><td>동작을 가장 확실하게 바로잡는 수정</td><td>모델이 실제로 읽는 위치를 고치는 것</td></tr>
        <tr><td>What should the developer do FIRST?</td><td>가장 먼저 할 일</td><td>원인 확인. 큰 변경보다 측정과 진단</td></tr>
      </table></div>
      <h4>③ 공식 샘플 문항 세 개</h4>
      <div class="tbl"><table>
        <tr><th>샘플</th><th>상황</th><th>정답의 핵심</th><th>오답이 틀린 이유</th></tr>
        <tr><td>1 · D2</td><td>스트리밍 답변이 가끔 문장 중간에 끊긴 채 오류 없이 화면에 남음. 처리 코드가 첫 <code>content_block_stop</code>을 응답 끝으로 보고 중지 이유를 읽지 않음</td><td>응답 끝은 <code>message_stop</code>. 중지 이유는 <code>message_delta</code>에서 읽어 출력 한도에서 멈춘 응답을 구분</td><td>출력 한도 늘리기는 빈도만 줄임. 스트리밍 포기는 결함을 가림. 재시도는 정해진 중지 조건을 일시 오류처럼 다룸</td></tr>
        <tr><td>2 · D5</td><td>시스템 프롬프트·도구 정의(고정), 고객별 정책 문서(하루 몇 번 바뀜), 사용자 질문 순서의 요청. 캐시 중단점을 질문 뒤에 하나만 둬서 캐시 읽기가 거의 없음</td><td>바뀌는 주기별로 중단점 두 개. 고정 부분 뒤에 하나, 정책 문서 뒤에 하나</td><td>캐시 수명 연장은 한 번도 일치하지 않는 항목에 소용없음. 작은 모델은 동작이 바뀜. 프롬프트 축약은 효과가 작고 동작이 바뀔 수 있음</td></tr>
        <tr><td>3 · D8</td><td>주문 조회 도구에 주문 번호 대신 고객 이름을 넣어 부름. 도구 설명은 "주문을 조회함" 한 줄</td><td>도구 설명에 주문 번호의 형식과 예시, 없으면 물어보라는 지시를 적고, 기대 형식을 담은 구조화된 오류를 돌려줌</td><td>시스템 프롬프트 지시는 도구에 붙은 설명보다 약함. 도구 호출 강제는 넣는 값을 바꾸지 못함. 이름 조회 도구 추가는 다른 고객 주문을 돌려줄 위험</td></tr>
      </table></div>
      <p class="cap">원문 문항과 해설: <a href="https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946771/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf#page=9" target="_blank" rel="noopener">CCDV-F 시험 가이드 7장 ↗</a>. 각 샘플의 개념: [[스트리밍 이벤트|d2l1#2]], [[캐시 중단점|d5l3#1]], [[도구 설명|d8l1]]</p>`},

    {type:"concept", kind:"TOPIC · 주제 설명", h:"판단 원칙",
     html:`<p class="lead">샘플 문항 해설과 평가 항목에서 반복되는 판단 기준. 연습 문제 해설에 원칙 번호로 표시됨</p>
      <div class="tbl"><table>
        <tr><th>원칙</th><th>내용</th><th>대표 오답</th></tr>
        <tr><td><b>① 결정적 통제</b></td><td>반드시 실행되거나 절대 실행되면 안 되는 동작은 훅, 권한 설정, 스키마 검증처럼 코드와 설정으로 강제. 프롬프트 지시는 보조</td><td>시스템 프롬프트에 "반드시", "절대" 추가</td></tr>
        <tr><td><b>② 문서화된 API 의미</b></td><td>응답 끝은 <code>message_stop</code>, 멈춘 이유는 <code>stop_reason</code>, 재시도 여부는 오류 종류로 판단</td><td>모든 오류를 같은 방식으로 재시도, 응답 길이로 잘림 추정</td></tr>
        <tr><td><b>③ 원인 층 찾기</b></td><td>트레이스, 오류 출력, 사용량 데이터로 문제가 통합 코드에 있는지 모델 출력에 있는지 먼저 가른 뒤 그곳을 고침</td><td>원인 확인 없이 모델 교체, 프롬프트 전면 재작성</td></tr>
        <tr><td><b>④ 모델이 읽는 곳에 지침</b></td><td>도구 호출 문제는 도구 이름·설명·스키마·오류 응답에서 고침. 형식 문제는 구조화된 출력으로 고정</td><td>일반 지시 추가, 도구 늘리기</td></tr>
        <tr><td><b>⑤ 측정 후 최적화</b></td><td>비용·지연은 사용량 데이터로 가장 큰 원인을 찾고, 출력을 바꾸지 않는 조치(캐시, 배치)부터 적용. 모델 변경은 평가로 확인한 뒤</td><td>근거 없이 작은 모델로 교체</td></tr>
        <tr><td><b>⑥ 최소 권한과 신뢰 경계</b></td><td>신뢰할 수 없는 입력은 지시가 아닌 데이터로 다룸. 키는 서버에 두고 필요한 범위만 허용</td><td>브라우저 코드에 API 키, 에이전트에 모든 도구 허용</td></tr>
      </table></div>
      <ul>
        <li>원칙별 요약은 [[부록|appendix]]에도 있음</li>
        <li>문항이 묻는 것은 대부분 "어디를 고쳐야 하는가". 고칠 위치가 원인과 같은 층인지 확인하면 오답 대부분이 걸러짐</li>
      </ul>`}
  ]}
]};
