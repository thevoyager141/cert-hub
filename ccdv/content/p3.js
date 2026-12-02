/* PART 03: Claude Code (D3, 8%) */
window.CCAO.p3 = { id:"p3", lessons:[

  /* ================= CH 1 Claude Code 운영 ================= */
  { id:"d3l1", ch:"CH 1", obj:"3.1", title:"Claude Code 운영", steps:[
    {type:"concept", kind:"PART BRIEFING · 파트 설명", h:"PART 03 · Claude Code",
     html:`<h4>① 다루는 영역</h4>
      <ul>
        <li>단원: D3 Claude Code<span class="en">(Claude Code)</span></li>
        <li>주제: 실행 환경과 세션, CLAUDE.md 계층, settings.json, 권한 모드, 비대화형 실행, 기본 명령어. 팀 작업 흐름에 맞는 확장 방식 고르기와 배포</li>
        <li>출제 비중: 8%. 모의고사 70문항 중 6문항</li>
      </ul>
      <h4>② 챕터 구성</h4>
      <div class="tbl kv"><table>
        <tr><th>챕터</th><th>주제</th><th>시험 가이드 평가 항목</th></tr>
        <tr><td>CH 1</td><td>[[Claude Code 운영|d3l1]]</td><td>Claude Code 운영<span class="en">(Claude Code Operation)</span></td></tr>
        <tr><td>CH 2</td><td>[[확장 방식 선택과 배포|d3l2]]</td><td>Claude Code 맞춤 설정과 확장<span class="en">(Claude Code Customization and Extension)</span></td></tr>
      </table></div>
      <h4>③ 출제 형태</h4>
      <ul>
        <li>상황: 팀이 반복하는 작업, 지켜지지 않는 규칙, CI 파이프라인, 설정 파일 충돌, 늘어나는 컨텍스트</li>
        <li>질문
          <ul>
            <li>이 작업 흐름에 맞는 확장 방식은?<span class="en">(Which extension mechanism fits this workflow?)</span></li>
            <li>어느 파일, 어느 범위에 두어야 하나?<span class="en">(Where should this setting live?)</span></li>
            <li>CI에서 안전하게 실행하는 방법은?<span class="en">(How should Claude Code run in CI?)</span></li>
          </ul>
        </li>
        <li>자주 나오는 오답
          <ul>
            <li>반드시 지켜야 할 규칙을 CLAUDE.md에만 적기. CLAUDE.md는 강제되지 않음</li>
            <li>가끔 쓰는 긴 절차를 CLAUDE.md에 넣기. 매 세션 컨텍스트를 차지함</li>
            <li>CI에서 권한 검사를 모두 끄기</li>
          </ul>
        </li>
      </ul>
      <h4>④ 연계</h4>
      <ul>
        <li>공식 준비 강좌: <a href="https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/claude-code-mcp-integration" target="_blank" rel="noopener">모듈 3 ↗</a>(Claude Code 운영, CLAUDE.md, 훅, 하위 에이전트, 플러그인)</li>
        <li>공식 문서: <a href="https://code.claude.com/docs/ko/overview" target="_blank" rel="noopener">Claude Code 개요 ↗</a>, <a href="https://code.claude.com/docs/ko/features-overview" target="_blank" rel="noopener">Claude Code 확장 ↗</a></li>
      </ul>`},

    {type:"concept", kind:"CONCEPT · 개념 설명", h:"실행 환경, 세션, CLAUDE.md, 설정",
     html:`<h4>① 실행 환경</h4>
      <div class="tbl"><table>
        <tr><th>환경</th><th>특징</th></tr>
        <tr><td>터미널(CLI)</td><td>모든 기능을 쓰는 기본 환경. <code>claude</code> 명령</td></tr>
        <tr><td>IDE</td><td>VS Code 확장, JetBrains 플러그인. 편집기 안에서 변경 비교와 파일 지정</td></tr>
        <tr><td>데스크톱 앱</td><td>여러 세션을 나란히 실행, 변경 비교, 예약 작업, 클라우드 세션 시작</td></tr>
        <tr><td>웹(claude.ai/code)</td><td>로컬 설치 없이 클라우드에서 실행. 긴 작업을 맡기고 나중에 확인</td></tr>
        <tr><td>모바일</td><td>Claude 앱에서 작업을 시작하거나 원격 제어로 진행 중인 세션 이어 가기</td></tr>
      </table></div>
      <h4>② 세션 관리</h4>
      <div class="tbl"><table>
        <tr><th>하고 싶은 것</th><th>방법</th></tr>
        <tr><td>가장 최근 대화 이어 가기</td><td><code>claude --continue</code></td></tr>
        <tr><td>특정 대화 이어 가기</td><td><code>claude --resume &lt;세션 ID&gt;</code>, 세션 안에서는 <code>/resume</code></td></tr>
        <tr><td>원래 대화를 두고 다른 시도</td><td><code>/branch</code>, 명령줄에서는 <code>--fork-session</code></td></tr>
        <tr><td>관련 없는 새 작업 시작</td><td><code>/clear</code>. 빈 컨텍스트로 새 대화</td></tr>
        <tr><td>같은 작업을 이어 가며 공간 확보</td><td><code>/compact [초점 지시]</code>. 지금까지를 요약</td></tr>
        <tr><td>대화나 코드를 이전 시점으로</td><td><code>/rewind</code>. 체크포인트로 되돌림</td></tr>
        <tr><td>컨텍스트 사용량 확인</td><td><code>/context</code></td></tr>
      </table></div>
      <h4>③ CLAUDE.md 계층</h4>
      <div class="tbl"><table>
        <tr><th>범위</th><th>위치</th><th>공유 대상</th></tr>
        <tr><td>관리 정책</td><td>OS별 시스템 경로(예: Linux <code>/etc/claude-code/CLAUDE.md</code>)</td><td>조직 전체</td></tr>
        <tr><td>사용자</td><td><code>~/.claude/CLAUDE.md</code></td><td>나, 모든 프로젝트</td></tr>
        <tr><td>프로젝트</td><td><code>./CLAUDE.md</code> 또는 <code>./.claude/CLAUDE.md</code></td><td>소스 관리로 팀 공유</td></tr>
        <tr><td>로컬</td><td><code>./CLAUDE.local.md</code>(.gitignore에 추가)</td><td>나, 이 프로젝트</td></tr>
      </table></div>
      <ul>
        <li>덮어쓰지 않고 모두 합쳐서 읽음. 넓은 범위가 먼저, 작업 위치에 가까운 파일이 나중</li>
        <li>작업 폴더와 그 위 폴더의 파일은 시작할 때, 하위 폴더의 파일은 그 폴더 파일을 다룰 때 읽음</li>
        <li><code>.claude/rules/</code>: 주제별 규칙 파일. <code>paths</code>를 지정하면 맞는 파일을 다룰 때만 읽혀 컨텍스트 절약</li>
        <li>CLAUDE.md는 지시일 뿐 강제가 아님. 반드시 막아야 하는 동작은 PreToolUse 훅으로 막음</li>
        <li>200줄 이내 권장. 여러 단계 절차나 일부 영역에만 필요한 내용은 스킬이나 규칙 파일로 옮김</li>
        <li><code>AGENTS.md</code>도 지원</li>
      </ul>
      <h4>④ settings.json 우선순위</h4>
      <div class="flow">
        <span class="nd hot">관리 설정</span><span class="ar">&gt;</span><span class="nd">명령줄<br>--settings</span><span class="ar">&gt;</span><span class="nd">프로젝트 로컬<br>.claude/settings.local.json</span><span class="ar">&gt;</span><span class="nd">공유 프로젝트<br>.claude/settings.json</span><span class="ar">&gt;</span><span class="nd">사용자<br>~/.claude/settings.json</span>
      </div>
      <ul>
        <li>같은 키는 높은 단계의 값이 이김. 관리 설정은 개인 파일이나 <code>--settings</code>로 덮을 수 없음</li>
        <li><code>permissions.allow</code> 같은 목록 키는 덮어쓰지 않고 합쳐짐</li>
      </ul>
      <p class="cap">출처: <a href="https://code.claude.com/docs/ko/overview" target="_blank" rel="noopener">개요 ↗</a>, <a href="https://code.claude.com/docs/ko/sessions" target="_blank" rel="noopener">세션 관리 ↗</a>, <a href="https://code.claude.com/docs/ko/memory" target="_blank" rel="noopener">CLAUDE.md와 메모리 ↗</a>, <a href="https://code.claude.com/docs/ko/settings" target="_blank" rel="noopener">설정 ↗</a></p>`},

    {type:"concept", kind:"CONCEPT · 개념 설명", h:"권한 모드, 비대화형 실행, 기본 명령어",
     html:`<h4>① 권한 모드</h4>
      <div class="tbl"><table>
        <tr><th>모드</th><th>묻지 않고 실행하는 것</th><th>맞는 상황</th></tr>
        <tr><td><code>default</code>(Manual)</td><td>작업 폴더 안 파일 읽기 등 승인이 필요 없는 동작</td><td>민감한 작업, 낯선 코드</td></tr>
        <tr><td><code>acceptEdits</code></td><td>읽기, 파일 수정, 흔한 파일 명령(mkdir, mv 등)</td><td>검토하면서 코드 반복 수정</td></tr>
        <tr><td><code>plan</code></td><td>읽기. 계획을 승인하기 전까지 수정 차단</td><td>바꾸기 전에 코드베이스 파악</td></tr>
        <tr><td><code>auto</code></td><td>모든 동작, 백그라운드 분류기가 안전 검사</td><td>긴 작업, 승인 요청 피로 줄이기</td></tr>
        <tr><td><code>dontAsk</code></td><td>미리 허용한 도구만. 물어야 할 동작은 거부</td><td>잠근 CI와 스크립트</td></tr>
        <tr><td><code>bypassPermissions</code></td><td>모든 동작</td><td>격리된 컨테이너와 VM에서만</td></tr>
      </table></div>
      <ul>
        <li>모드 위에 허용·확인·거부 규칙을 얹음. 거부 규칙은 <code>bypassPermissions</code>를 포함한 모든 모드에서 적용</li>
        <li>시작 모드 결정 순서: <code>--permission-mode</code> 플래그 → 설정 파일의 <code>permissions.defaultMode</code> → 기본값. <code>claude -p</code>와 Agent SDK의 기본값은 <code>default</code>이고, 승인이 필요한 호출은 허용 규칙이 없으면 거부됨</li>
      </ul>
      <h4>② 비대화형 실행(헤드리스)</h4>
      <pre>claude --bare -p "run the test suite and summarize failures" \
  --permission-mode dontAsk \                 <span class="an">← 물어야 할 동작은 거부</span>
  --allowedTools "Bash(npm test)" "Read" \     <span class="an">← 허용할 것만 정확히</span>
  --output-format json                         <span class="an">← 결과·세션 ID·비용을 JSON으로</span></pre>
      <div class="tbl"><table>
        <tr><th>옵션</th><th>뜻</th></tr>
        <tr><td><code>-p</code></td><td>대화창 없이 한 번 실행하고 결과 출력</td></tr>
        <tr><td><code>--output-format</code></td><td><code>text</code>(기본), <code>json</code>(결과와 메타데이터), <code>stream-json</code>(줄마다 JSON으로 실시간 출력)</td></tr>
        <tr><td><code>--json-schema</code></td><td><code>json</code>과 함께 쓰면 스키마에 맞는 결과를 <code>structured_output</code>에 담음. 실패하면 이 필드가 없으므로 있는지 먼저 확인</td></tr>
        <tr><td><code>--bare</code></td><td>훅, 스킬, 플러그인, MCP 서버, CLAUDE.md 자동 탐색을 건너뜀. 없으면 <code>-p</code>는 신뢰하지 않은 폴더에서도 프로젝트 훅과 <code>.mcp.json</code>을 실행</td></tr>
        <tr><td><code>--continue</code>, <code>--resume</code></td><td>이전 비대화형 실행을 이어 감</td></tr>
      </table></div>
      <h4>③ 자주 쓰는 기본 명령어</h4>
      <div class="tbl"><table>
        <tr><th>명령</th><th>하는 일</th></tr>
        <tr><td><code>/init</code></td><td>프로젝트 CLAUDE.md 초안 만들기</td></tr>
        <tr><td><code>/memory</code></td><td>CLAUDE.md 편집, 자동 메모리 켜고 끄기</td></tr>
        <tr><td><code>/permissions</code></td><td>허용·확인·거부 규칙 관리</td></tr>
        <tr><td><code>/model</code>, <code>/effort</code></td><td>모델과 노력 수준 바꾸기</td></tr>
        <tr><td><code>/mcp</code>, <code>/hooks</code>, <code>/plugin</code></td><td>MCP 연결, 훅 설정 보기, 플러그인 관리</td></tr>
        <tr><td><code>/usage</code></td><td>세션 비용과 사용 한도</td></tr>
      </table></div>
      <p class="cap">출처: <a href="https://code.claude.com/docs/ko/permission-modes" target="_blank" rel="noopener">권한 모드 ↗</a>, <a href="https://code.claude.com/docs/ko/headless" target="_blank" rel="noopener">프로그래밍 방식 실행 ↗</a>, <a href="https://code.claude.com/docs/ko/commands" target="_blank" rel="noopener">명령어 ↗</a></p>
      <div class="callout">📖 <b>용어 카드</b>
        <ul>
          <li><b>헤드리스(headless)</b>: 사람이 보는 대화 화면 없이 명령 한 줄로 실행하는 방식. CI나 스크립트에서 씀</li>
          <li><b>CI</b>: 코드를 올릴 때마다 테스트와 검사를 자동으로 돌리는 시스템</li>
        </ul>
      </div>`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 1: A rule that keeps getting broken", ts:"3.1",
     q:`A team's CLAUDE.md says "Never edit files under migrations/." Despite this, Claude Code occasionally edits migration files during large refactors, and a broken migration reached staging. The team needs this rule to hold every time. What should they do?`,
     ko:`팀의 CLAUDE.md에 "migrations/ 아래 파일은 절대 수정하지 말 것"이라고 적혀 있음. 그런데도 큰 리팩터링 중에 Claude Code가 가끔 마이그레이션 파일을 수정했고, 깨진 마이그레이션이 스테이징까지 올라감. 팀은 이 규칙이 매번 지켜져야 함. 어떻게 해야 하는가?`,
     opts:[
       {t:`Add a PreToolUse hook or a deny rule that blocks edits under migrations/.`, ko:`migrations/ 아래 수정을 막는 PreToolUse 훅이나 거부 규칙 추가하기`, ok:true},
       {t:`Repeat the rule in CLAUDE.md in capital letters and move it to the first line.`, ko:`CLAUDE.md의 규칙을 대문자로 반복하고 첫 줄로 옮기기`},
       {t:`Move the rule into a skill so Claude loads it when migration work is relevant.`, ko:`마이그레이션 작업과 관련될 때 Claude가 읽도록 규칙을 스킬로 옮기기`},
       {t:`Add the same rule to CLAUDE.local.md so it is read after the project file.`, ko:`프로젝트 파일 뒤에 읽히도록 같은 규칙을 CLAUDE.local.md에도 추가하기`}
     ],
     explain:{ good:`CLAUDE.md와 스킬은 모델이 읽는 지시일 뿐 강제가 아님. 매번 지켜져야 하는 규칙은 PreToolUse 훅이나 거부 규칙처럼 실행 전에 동작을 막는 장치로 만듦.`,
       wrongs:[`<b>B:</b> 강조해도 여전히 지시이며 보장되지 않음.`,
               `<b>C:</b> 스킬은 필요할 때 읽는 지시라 강제력이 더 약함.`,
               `<b>D:</b> 파일 위치만 바뀌고 강제력은 같음.`]},
     principle:"원칙 ① 결정적 통제",
     hint:`지시와 강제 장치의 차이를 생각할 것.`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 2: Claude Code in CI", ts:"3.1",
     q:`A platform team wants Claude Code to run in CI on every pull request: read the diff, run npm test, and post a JSON summary that a later step parses. Runners check out untrusted contributor branches. Which invocation BEST fits?`,
     ko:`플랫폼팀이 모든 풀 리퀘스트마다 CI에서 Claude Code를 돌리려 함. 변경 내용을 읽고, npm test를 실행하고, 다음 단계가 파싱할 JSON 요약을 남김. 실행 환경은 신뢰할 수 없는 외부 기여자의 브랜치를 내려받음. 가장 맞는 실행 방식은 무엇인가?`,
     opts:[
       {t:`claude --bare -p with dontAsk, --allowedTools for Read and npm test, and --output-format json.`, ko:`claude --bare -p에 dontAsk, Read와 npm test만 허용하는 --allowedTools, --output-format json`, ok:true},
       {t:`claude -p with --dangerously-skip-permissions so no approval prompt can stall the pipeline.`, ko:`승인 요청으로 파이프라인이 멈추지 않도록 claude -p에 --dangerously-skip-permissions`},
       {t:`An interactive claude session in acceptEdits mode that the pipeline drives through stdin.`, ko:`파이프라인이 표준 입력으로 조작하는 acceptEdits 모드의 대화형 claude 세션`},
       {t:`claude -p reading the branch's own .mcp.json and hooks, with output in the default text format.`, ko:`브랜치의 .mcp.json과 훅을 그대로 읽는 claude -p, 출력은 기본 text 형식`}
     ],
     explain:{ good:`--bare는 신뢰할 수 없는 브랜치의 훅과 MCP 설정을 실행하지 않게 하고, dontAsk와 --allowedTools는 필요한 동작만 허용하며, json 출력은 다음 단계가 파싱하기 쉬움.`,
       wrongs:[`<b>B:</b> 모든 검사를 꺼서 신뢰할 수 없는 코드가 무엇이든 실행할 수 있음.`,
               `<b>C:</b> CI는 비대화형 실행(-p)이 맞으며, 수정 허용은 요구사항과 다름.`,
               `<b>D:</b> 외부 기여자가 넣은 훅과 MCP 서버가 실행될 수 있고, text 출력은 파싱하기 어려움.`]},
     principle:"원칙 ⑥ 최소 권한과 신뢰 경계",
     hint:`신뢰할 수 없는 브랜치의 설정 파일이 실행되는지, 허용 범위가 얼마나 좁은지 따져 볼 것.`,
     why:{ q:`이 상황에서 정답을 결정하는 근거는 무엇인가?`,
       opts:[ {t:`-p 실행은 --bare 없이는 프로젝트의 훅과 .mcp.json을 신뢰 확인 없이 실행하기 때문임`, ok:true},
              {t:`-p 실행은 항상 bypassPermissions로 시작하기 때문임`},
              {t:`json 출력에서는 권한 규칙이 적용되지 않기 때문임`},
              {t:`CI에서는 CLAUDE.md가 강제 규칙으로 바뀌기 때문임`} ],
       explain:`비대화형 실행은 신뢰 확인 창이 없으므로 외부 설정을 읽지 않는 --bare와 좁은 허용 목록이 신뢰 경계를 지킴.` }}
  ]},

  /* ================= CH 2 확장 방식 선택과 배포 ================= */
  { id:"d3l2", ch:"CH 2", obj:"3.2", title:"확장 방식 선택과 배포", steps:[
    {type:"concept", kind:"CONCEPT · 개념 설명", h:"확장 방식 고르기",
     html:`<h4>① 방식별 쓰임</h4>
      <div class="tbl"><table>
        <tr><th>방식</th><th>하는 일</th><th>맞는 경우</th></tr>
        <tr><td>CLAUDE.md</td><td>매 세션 읽는 지속 지시</td><td>빌드 명령, 코딩 규칙, "항상 X" 규칙</td></tr>
        <tr><td>규칙 파일<br><code>.claude/rules/</code></td><td>주제별 지시. <code>paths</code>로 해당 파일을 다룰 때만 읽게 할 수 있음</td><td>언어별·폴더별 지침</td></tr>
        <tr><td>스킬</td><td>필요할 때 읽는 지침·참고 자료·작업 절차. <code>/이름</code>으로 실행</td><td>배포 점검표, API 문서, 반복 작업</td></tr>
        <tr><td>슬래시 명령</td><td>스킬로 통합됨. <code>.claude/commands/</code> 파일도 계속 작동</td><td>새로 만들 때는 스킬 권장(보조 파일 지원)</td></tr>
        <tr><td>하위 에이전트</td><td>별도 컨텍스트에서 일하고 요약만 돌려주는 작업자</td><td>파일을 많이 읽는 조사, 병렬 작업, 전문 검토자</td></tr>
        <tr><td>훅</td><td>생명주기 이벤트마다 스크립트·HTTP 요청 등을 실행</td><td>수정 뒤 린트, 위험한 명령 차단, 알림. 매번 같아야 하는 동작</td></tr>
        <tr><td>MCP</td><td>외부 서비스의 도구와 데이터 연결</td><td>데이터베이스 조회, 메신저 전송</td></tr>
        <tr><td>플러그인</td><td>스킬·하위 에이전트·훅·MCP를 하나로 묶어 설치·배포</td><td>여러 저장소나 다른 팀에 같은 구성 배포</td></tr>
      </table></div>
      <h4>② 상황 신호로 고르기</h4>
      <div class="tbl"><table>
        <tr><th>신호</th><th>추가할 것</th></tr>
        <tr><td>같은 규칙이나 명령을 두 번 틀림</td><td>CLAUDE.md</td></tr>
        <tr><td>같은 프롬프트로 작업을 반복 시작, 같은 절차를 세 번째 붙여 넣음</td><td>스킬</td></tr>
        <tr><td>부수 작업 출력이 대화를 가득 채움</td><td>하위 에이전트</td></tr>
        <tr><td>묻지 않아도 매번 일어나야 함</td><td>훅</td></tr>
        <tr><td>Claude가 볼 수 없는 시스템에서 자료를 복사해 옴</td><td>MCP 서버</td></tr>
        <tr><td>두 번째 저장소에도 같은 구성이 필요</td><td>플러그인</td></tr>
      </table></div>
      <h4>③ 헷갈리는 쌍</h4>
      <ul>
        <li><b>훅 vs 스킬</b>: 훅은 Claude의 판단 없이 이벤트마다 실행되어 결정적. 스킬은 Claude가 해석하므로 결과가 달라질 수 있음. 지켜야 할 경계는 훅</li>
        <li><b>CLAUDE.md vs 스킬</b>: 매 세션 필요한 사실은 CLAUDE.md, 가끔 필요한 자료와 실행할 절차는 스킬</li>
        <li><b>스킬 vs 하위 에이전트</b>: 스킬은 지금 컨텍스트에 내용을 더함. 하위 에이전트는 별도 컨텍스트에서 일하고 요약만 돌려줌</li>
        <li><b>MCP vs 스킬</b>: MCP는 도구와 접근을 제공, 스킬은 그 도구를 잘 쓰는 방법을 제공. 함께 쓰는 경우가 많음</li>
        <li>같은 이름이 여러 단계에 있으면 CLAUDE.md는 합쳐지고, 스킬·하위 에이전트·MCP 서버는 우선순위가 높은 하나가 이김</li>
      </ul>
      <p class="cap">출처: <a href="https://code.claude.com/docs/ko/features-overview" target="_blank" rel="noopener">Claude Code 확장 ↗</a>, <a href="https://code.claude.com/docs/ko/memory" target="_blank" rel="noopener">CLAUDE.md와 규칙 파일 ↗</a></p>`},

    {type:"concept", kind:"CONCEPT · 개념 설명", h:"스킬·하위 에이전트·플러그인 만들기",
     html:`<h4>① 스킬</h4>
      <pre>.claude/skills/release/SKILL.md
---
name: release
description: Runs the team's release checklist. Use when asked to cut a release.   <span class="an">← 언제 쓸지 먼저</span>
disable-model-invocation: true              <span class="an">← Claude가 스스로 실행하지 못함</span>
allowed-tools: Bash(npm run build) Read     <span class="an">← 이 차례에 묻지 않고 쓸 도구</span>
---
1. Run the test suite
2. Build and tag the release
...</pre>
      <div class="tbl"><table>
        <tr><th>항목</th><th>뜻</th></tr>
        <tr><td><code>description</code></td><td>무엇을 하고 언제 쓰는지. Claude가 이 글로 사용 여부를 정함</td></tr>
        <tr><td><code>disable-model-invocation: true</code></td><td>사용자만 <code>/이름</code>으로 실행. 배포·커밋처럼 부작용이 있는 작업</td></tr>
        <tr><td><code>user-invocable: false</code></td><td>Claude만 사용. 명령으로 실행할 의미가 없는 배경 지식</td></tr>
        <tr><td><code>context: fork</code></td><td>하위 에이전트 컨텍스트에서 실행</td></tr>
        <tr><td><code>paths</code></td><td>맞는 파일을 다룰 때만 활성화</td></tr>
      </table></div>
      <ul>
        <li>위치: 개인 <code>~/.claude/skills/</code>, 프로젝트 <code>.claude/skills/</code>(커밋해서 팀 공유), 플러그인 <code>skills/</code>, 조직 관리 설정</li>
        <li>점진적 공개: 평소에는 설명만 컨텍스트에 있고, 쓸 때 전체 내용과 보조 파일을 읽음</li>
      </ul>
      <h4>② 하위 에이전트</h4>
      <ul>
        <li><code>.claude/agents/이름.md</code>(프로젝트) 또는 <code>~/.claude/agents/</code>(개인)에 마크다운 파일 하나</li>
        <li>머리말 항목: <code>name</code>, <code>description</code>(언제 맡길지, 필수), <code>tools</code>(쓸 수 있는 도구 제한), <code>model</code>, <code>permissionMode</code>, <code>skills</code>(미리 읽을 스킬)</li>
      </ul>
      <h4>③ 플러그인으로 묶어 배포</h4>
      <pre>my-plugin/
  .claude-plugin/plugin.json   <span class="an">← 매니페스트만 이 폴더에</span>
  skills/review/SKILL.md
  agents/security-reviewer.md
  hooks/hooks.json
  .mcp.json</pre>
      <ul>
        <li>한 프로젝트나 나 혼자 쓸 때는 독립 구성으로 충분. 다른 사람과 공유하거나 여러 프로젝트에 설치하거나 버전을 붙여 배포할 때 플러그인</li>
        <li>플러그인 스킬은 <code>/플러그인이름:스킬이름</code>으로 이름 앞에 플러그인 이름이 붙어 충돌하지 않음</li>
        <li>마켓플레이스: <code>.claude-plugin/marketplace.json</code>이 있는 저장소. 플러그인 목록과 받을 위치를 담은 카탈로그</li>
        <li>다른 플러그인이 필요하면 <code>plugin.json</code>에 의존성과 버전 범위를 선언</li>
      </ul>
      <p class="cap">출처: <a href="https://code.claude.com/docs/ko/skills" target="_blank" rel="noopener">스킬 ↗</a>, <a href="https://code.claude.com/docs/ko/sub-agents" target="_blank" rel="noopener">하위 에이전트 ↗</a>, <a href="https://code.claude.com/docs/ko/plugins/overview" target="_blank" rel="noopener">플러그인 만들기 ↗</a>, <a href="https://code.claude.com/docs/ko/plugins/dependencies" target="_blank" rel="noopener">플러그인 의존성 ↗</a></p>
      <div class="callout">📖 <b>용어 카드</b>
        <ul>
          <li><b>머리말(frontmatter)</b>: 마크다운 파일 맨 위 <code>---</code> 사이에 적는 설정 항목</li>
          <li><b>매니페스트(manifest)</b>: 플러그인 이름, 버전, 구성 요소를 적은 설명 파일</li>
        </ul>
      </div>`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 1: A deploy checklist", ts:"3.2",
     q:`A team pastes the same 40-line production deploy checklist into Claude Code every time they ship. They want one command to run it, and they never want Claude to start a deploy on its own because the code "looks ready." Which mechanism BEST fits?`,
     ko:`팀이 배포할 때마다 같은 40줄짜리 운영 배포 점검표를 Claude Code에 붙여 넣음. 명령 하나로 실행하고 싶고, 코드가 "준비된 것 같다"는 이유로 Claude가 스스로 배포를 시작하는 일은 절대 없어야 함. 가장 맞는 방식은 무엇인가?`,
     opts:[
       {t:`A project skill with the checklist, invoked as /deploy, with disable-model-invocation set to true.`, ko:`점검표를 담은 프로젝트 스킬을 /deploy로 실행하고 disable-model-invocation을 true로 설정`, ok:true},
       {t:`Add the full checklist to CLAUDE.md so that Claude always knows the deploy steps.`, ko:`Claude가 배포 단계를 늘 알도록 점검표 전체를 CLAUDE.md에 추가`},
       {t:`A PostToolUse hook that runs the checklist after every file edit Claude makes.`, ko:`Claude가 파일을 수정할 때마다 점검표를 실행하는 PostToolUse 훅`},
       {t:`An MCP server that exposes each checklist step as its own separate tool.`, ko:`점검표의 각 단계를 별도 도구로 제공하는 MCP 서버`}
     ],
     explain:{ good:`반복 절차는 스킬이 맞고, /deploy로 실행됨. disable-model-invocation: true면 사용자만 실행할 수 있어 Claude가 스스로 배포를 시작하지 못함.`,
       wrongs:[`<b>B:</b> 가끔 쓰는 긴 절차가 매 세션 컨텍스트를 차지하고, 실행 시점도 통제하지 못함.`,
               `<b>C:</b> 파일을 고칠 때마다 배포 점검이 돌아 요구사항과 정반대임.`,
               `<b>D:</b> 외부 시스템 연결이 아니라 작업 절차라 MCP가 맞지 않고, 실행 통제도 없음.`]},
     principle:"원칙 ④ 모델이 읽는 곳에 지침",
     hint:`반복 절차를 담는 곳과, 누가 실행할 수 있는지를 정하는 설정을 함께 생각할 것.`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 2: The same setup in twelve repos", ts:"3.2",
     q:`A platform team built a security-review subagent, two review skills, and a hook that runs a secret scanner after edits. Twelve product repositories now need the same setup, and the team wants to ship updates with version numbers. What is the BEST way to distribute it?`,
     ko:`플랫폼팀이 보안 검토 하위 에이전트, 검토 스킬 두 개, 수정 뒤 비밀값 스캐너를 돌리는 훅을 만들었음. 이제 제품 저장소 12개가 같은 구성을 필요로 하고, 팀은 버전 번호를 붙여 업데이트를 배포하고 싶음. 가장 좋은 배포 방법은 무엇인가?`,
     opts:[
       {t:`Package them as a plugin with a plugin.json and publish it through a team marketplace.`, ko:`plugin.json을 갖춘 플러그인으로 묶어 팀 마켓플레이스로 배포하기`, ok:true},
       {t:`Copy the .claude/ folder into each repository and update all twelve copies by hand.`, ko:`.claude/ 폴더를 저장소마다 복사하고 12개 사본을 손으로 업데이트하기`},
       {t:`Put everything into each developer's ~/.claude/ folder through an onboarding script.`, ko:`온보딩 스크립트로 모든 것을 개발자마다 ~/.claude/ 폴더에 넣기`},
       {t:`Describe the subagent, skills, and hook in each repository's CLAUDE.md file.`, ko:`저장소마다 CLAUDE.md에 하위 에이전트, 스킬, 훅을 설명해 두기`}
     ],
     explain:{ good:`여러 저장소에 같은 구성을 설치하고 버전을 붙여 배포하는 것이 플러그인의 용도임. 하위 에이전트, 스킬, 훅을 한 단위로 묶고 마켓플레이스로 설치·업데이트함.`,
       wrongs:[`<b>B:</b> 사본이 서로 달라지고 버전 관리가 안 됨.`,
               `<b>C:</b> 개인 설정이라 저장소와 버전이 묶이지 않고 업데이트 배포 수단이 없음.`,
               `<b>D:</b> 설명만으로는 하위 에이전트와 훅이 만들어지지 않음.`]},
     principle:"원칙 ① 결정적 통제",
     hint:`"여러 저장소"와 "버전을 붙인 업데이트"라는 두 조건에 맞는 단위를 찾을 것.`,
     why:{ q:`이 상황에서 정답을 결정하는 근거는 무엇인가?`,
       opts:[ {t:`플러그인은 여러 구성 요소를 한 단위로 묶어 여러 프로젝트에 설치하고 버전별로 배포하기 위한 방식이기 때문임`, ok:true},
              {t:`플러그인만 훅을 실행할 수 있기 때문임`},
              {t:`하위 에이전트는 플러그인 안에서만 만들 수 있기 때문임`},
              {t:`CLAUDE.md는 저장소 사이에서 자동으로 동기화되기 때문임`} ],
       explain:`공유 범위와 업데이트 방식이 배포 단위를 결정함.` }}
  ]},

  /* ================= D3 미니테스트 ================= */
  { id:"d3test", type:"test", title:"D3 미니테스트 · 6문항", questions:[

    { ts:"3.1", lvl:"기초",
      q:`A developer wants personal Claude Code instructions for one repository, such as a local sandbox URL and preferred test data, without affecting teammates. Where should they go?`,
      ko:`개발자가 한 저장소에서만 쓸 개인 지시를 두고 싶음. 로컬 샌드박스 주소와 선호하는 테스트 데이터 같은 것이며, 팀원에게 영향을 주면 안 됨. 어디에 두어야 하는가?`,
      opts:[
        {t:`./CLAUDE.local.md in that repository, added to .gitignore.`, ko:`그 저장소의 ./CLAUDE.local.md에 두고 .gitignore에 추가`, ok:true},
        {t:`./CLAUDE.md in that repository, committed to the main branch.`, ko:`그 저장소의 ./CLAUDE.md에 두고 메인 브랜치에 커밋`},
        {t:`~/.claude/CLAUDE.md, which applies to every project they open.`, ko:`여는 모든 프로젝트에 적용되는 ~/.claude/CLAUDE.md`},
        {t:`The managed policy CLAUDE.md that IT deploys to all machines.`, ko:`IT가 모든 컴퓨터에 배포하는 관리 정책 CLAUDE.md`}
      ],
      explain:{ good:`CLAUDE.local.md는 한 프로젝트에서 나만 쓰는 지시를 두는 곳이며 .gitignore에 넣어 공유되지 않게 함.`,
        wrongs:[`<b>B:</b> 커밋되어 팀 전체에 적용됨.`,
                `<b>C:</b> 모든 프로젝트에 적용되어 범위가 넓음.`,
                `<b>D:</b> 조직 전체에 적용됨.`]},
      principle:"원칙 ④ 모델이 읽는 곳에 지침" },

    { ts:"3.1", lvl:"실전",
      q:`A developer finished a long debugging session and now wants Claude Code to start an unrelated feature in the same terminal. The old conversation is large and full of logs that have nothing to do with the new task. What should they do?`,
      ko:`개발자가 긴 디버깅 세션을 끝내고 같은 터미널에서 관련 없는 새 기능 작업을 시작하려 함. 이전 대화는 크고 새 작업과 무관한 로그로 가득함. 어떻게 해야 하는가?`,
      opts:[
        {t:`Run /clear to start a new conversation with empty context.`, ko:`/clear로 빈 컨텍스트의 새 대화 시작하기`, ok:true},
        {t:`Run /compact so that the debugging logs are summarized first.`, ko:`/compact로 디버깅 로그를 먼저 요약하기`},
        {t:`Run /branch so the new feature inherits the debugging history.`, ko:`새 기능이 디버깅 기록을 물려받도록 /branch 실행하기`},
        {t:`Run /rewind to the start and keep the same session for both tasks.`, ko:`/rewind로 처음으로 되돌리고 두 작업에 같은 세션 쓰기`}
      ],
      explain:{ good:`관련 없는 새 작업은 /clear로 빈 컨텍스트에서 시작하는 것이 맞음. 이전 대화는 /resume으로 다시 열 수 있음.`,
        wrongs:[`<b>B:</b> /compact는 같은 작업을 이어 갈 때 공간을 확보하는 명령이며, 요약에 무관한 내용이 남음.`,
                `<b>C:</b> /branch는 지금까지의 대화를 복사함. 무관한 기록을 그대로 가져감.`,
                `<b>D:</b> /rewind는 같은 작업 안에서 이전 시점으로 돌아갈 때 씀.`]},
      principle:"원칙 ④ 모델이 읽는 곳에 지침" },

    { ts:"3.1", lvl:"실전",
      q:`An organization sets permissions.deny for "Bash(curl *)" in managed settings. A developer adds "Bash(curl *)" to permissions.allow in their .claude/settings.local.json and starts Claude Code in bypassPermissions mode inside a container. What happens when Claude tries to run curl?`,
      ko:`조직이 관리 설정의 permissions.deny에 "Bash(curl *)"를 넣었음. 개발자가 .claude/settings.local.json의 permissions.allow에 "Bash(curl *)"를 추가하고 컨테이너 안에서 bypassPermissions 모드로 Claude Code를 시작함. Claude가 curl을 실행하려 하면 어떻게 되는가?`,
      opts:[
        {t:`It is blocked, because deny rules apply in every mode and managed settings cannot be overridden.`, ko:`차단됨. 거부 규칙은 모든 모드에서 적용되고 관리 설정은 덮어쓸 수 없기 때문`, ok:true},
        {t:`It runs, because bypassPermissions skips every rule, including deny rules from any level.`, ko:`실행됨. bypassPermissions는 어느 단계의 거부 규칙이든 모든 규칙을 건너뛰기 때문`},
        {t:`It runs, because project local settings take precedence over user and managed settings.`, ko:`실행됨. 프로젝트 로컬 설정이 사용자 설정과 관리 설정보다 우선하기 때문`},
        {t:`It prompts the user, because conflicting allow and deny rules always fall back to ask.`, ko:`사용자에게 물음. 허용과 거부 규칙이 충돌하면 항상 확인으로 바뀌기 때문`}
      ],
      explain:{ good:`거부 규칙은 bypassPermissions를 포함한 모든 모드에서 적용되고, 관리 설정은 가장 높은 우선순위라 개인 설정으로 덮을 수 없음.`,
        wrongs:[`<b>B:</b> 거부 규칙은 bypassPermissions에서도 적용됨.`,
                `<b>C:</b> 관리 설정이 프로젝트 로컬보다 높음.`,
                `<b>D:</b> 거부 규칙이 그대로 차단함.`]},
      principle:"원칙 ⑥ 최소 권한과 신뢰 경계" },

    { ts:"3.2", lvl:"기초",
      q:`A monorepo has strict API conventions that apply only to files under services/api/. The team wants Claude to follow them when it works on those files, without adding them to every session's context. What should they use?`,
      ko:`모노레포에 services/api/ 아래 파일에만 적용되는 엄격한 API 규칙이 있음. 팀은 Claude가 그 파일을 다룰 때 규칙을 따르되, 모든 세션 컨텍스트에 넣고 싶지는 않음. 무엇을 써야 하는가?`,
      opts:[
        {t:`A rule file in .claude/rules/ with paths set to services/api/**.`, ko:`paths를 services/api/**로 지정한 .claude/rules/ 규칙 파일`, ok:true},
        {t:`A section at the top of the root CLAUDE.md with a heading for API rules.`, ko:`루트 CLAUDE.md 맨 위에 API 규칙 제목을 단 구간`},
        {t:`A PreToolUse hook that prints the API conventions before every tool call.`, ko:`모든 도구 호출 전에 API 규칙을 출력하는 PreToolUse 훅`},
        {t:`A subagent whose only job is to remember the API conventions for later.`, ko:`API 규칙을 기억해 두는 일만 하는 하위 에이전트`}
      ],
      explain:{ good:`paths를 지정한 규칙 파일은 맞는 파일을 읽거나 고칠 때만 읽혀서, 해당 영역에서는 규칙을 따르게 하고 다른 세션의 컨텍스트는 아낌.`,
        wrongs:[`<b>B:</b> 매 세션 전체에 읽혀 컨텍스트를 차지함.`,
                `<b>C:</b> 모든 도구 호출마다 출력해 컨텍스트를 낭비함.`,
                `<b>D:</b> 하위 에이전트의 컨텍스트는 메인 대화와 분리되어 규칙이 전달되지 않음.`]},
      principle:"원칙 ④ 모델이 읽는 곳에 지침" },

    { ts:"3.2", lvl:"실전",
      q:`Before each feature, a developer asks Claude Code to research how a subsystem works. The research reads 60 files and fills the main conversation with output the developer never refers to again. Which extension BEST addresses this?`,
      ko:`개발자가 기능을 만들기 전마다 Claude Code에게 하위 시스템의 작동 방식을 조사시킴. 조사는 파일 60개를 읽고, 개발자가 다시 보지 않을 출력으로 메인 대화를 채움. 이 문제를 가장 잘 해결하는 확장은 무엇인가?`,
      opts:[
        {t:`A research subagent that reads in its own context and returns only a summary.`, ko:`자기 컨텍스트에서 읽고 요약만 돌려주는 조사용 하위 에이전트`, ok:true},
        {t:`A skill containing the research steps, loaded into the main conversation.`, ko:`조사 단계를 담아 메인 대화에 읽히는 스킬`},
        {t:`A PostToolUse hook that deletes file contents from the conversation after reading.`, ko:`읽은 뒤 대화에서 파일 내용을 지우는 PostToolUse 훅`},
        {t:`A larger model with a bigger context window so that the output still fits.`, ko:`출력이 그래도 들어가도록 더 큰 컨텍스트 창을 가진 모델`}
      ],
      explain:{ good:`하위 에이전트는 별도 컨텍스트에서 파일을 읽고 최종 요약만 돌려주므로 메인 대화가 깨끗하게 유지됨.`,
        wrongs:[`<b>B:</b> 스킬은 지금 컨텍스트에서 실행되어 읽은 내용이 그대로 쌓임.`,
                `<b>C:</b> 훅은 대화 기록을 그런 식으로 정리하는 수단이 아님.`,
                `<b>D:</b> 현재 모델은 모두 100만 토큰 창이며, 무관한 출력이 쌓이는 문제는 그대로임.`]},
      principle:"원칙 ④ 모델이 읽는 곳에 지침" },

    { ts:"3.2", lvl:"실전",
      q:`A team wants every file Claude Code edits to be formatted with Prettier immediately, with no exceptions and without relying on Claude to remember. Which mechanism should they use?`,
      ko:`팀은 Claude Code가 수정하는 모든 파일을 예외 없이, Claude가 기억하는 것에 기대지 않고 바로 Prettier로 정리하고 싶음. 어떤 방식을 써야 하는가?`,
      opts:[
        {t:`A PostToolUse hook matched to the edit tools that runs Prettier on the changed file.`, ko:`수정 도구에 맞춰 바뀐 파일에 Prettier를 실행하는 PostToolUse 훅`, ok:true},
        {t:`A CLAUDE.md line telling Claude to run Prettier after it edits any file.`, ko:`파일을 수정한 뒤 Prettier를 실행하라는 CLAUDE.md 한 줄`},
        {t:`A /format skill that Claude can invoke whenever it decides formatting is needed.`, ko:`Claude가 정리가 필요하다고 판단할 때 실행할 수 있는 /format 스킬`},
        {t:`A formatting subagent that reviews the diff at the end of each session.`, ko:`세션이 끝날 때마다 변경 내용을 검토하는 정리용 하위 에이전트`}
      ],
      explain:{ good:`훅은 Claude의 판단 없이 이벤트마다 실행됨. 수정 도구 뒤에 실행되는 PostToolUse 훅이 매번 같은 동작을 보장함.`,
        wrongs:[`<b>B:</b> 지시라서 빠뜨릴 수 있음.`,
                `<b>C:</b> 실행 여부를 Claude가 판단하므로 예외가 생김.`,
                `<b>D:</b> 수정 직후가 아니라 세션 끝에 실행되고, 검토는 정리를 보장하지 않음.`]},
      principle:"원칙 ① 결정적 통제" }
  ]}
]};
