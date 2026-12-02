/* 추가 문항: D1 에이전트와 워크플로 (모의고사 풀과 미니테스트 교체 문항) */
window.CCAO_EXTRA.push(

  { ts:"1.1", lvl:"기초",
    q:`A team wants a long-running coding agent that executes commands in an isolated sandbox, keeps its session state between interactions, and requires no container infrastructure from the team. There is no zero-data-retention requirement. Which runtime fits BEST?`,
    ko:`팀이 격리된 샌드박스에서 명령을 실행하고, 상호작용 사이에 세션 상태를 유지하며, 팀이 컨테이너 인프라를 운영할 필요가 없는 장시간 코딩 에이전트를 원함. 데이터 무보존(ZDR) 요구는 없음. 가장 맞는 실행 환경은 무엇인가?`,
    opts:[
      {t:`Claude Managed Agents with a cloud environment managed by Anthropic.`, ko:`Anthropic이 관리하는 클라우드 환경의 Claude Managed Agents`, ok:true},
      {t:`A self-hosted Agent SDK harness on servers that the team provisions.`, ko:`팀이 직접 준비한 서버에서 돌리는 자체 Agent SDK 실행 구조`},
      {t:`A single Messages API call with all of the work packed into one prompt.`, ko:`모든 작업을 한 프롬프트에 담은 Messages API 호출 한 번`},
      {t:`A Batches API job that resubmits the conversation every few minutes.`, ko:`몇 분마다 대화를 다시 제출하는 Batches API 작업`}
    ],
    explain:{ good:`Managed Agents는 샌드박스 실행 환경과 세션을 Anthropic이 관리하므로 인프라 없이 장시간 에이전트를 돌릴 수 있음. ZDR이 필요하면 서비스 전체를 자체 인프라에서 운영하는 자체 호스팅 Claude Managed Agents를 검토해야 하지만 이 경우는 요구가 없음.`,
      wrongs:[`<b>B:</b> 인프라를 운영하지 않겠다는 요구와 맞지 않음.`,
              `<b>C:</b> 명령 실행, 샌드박스, 세션 유지가 없음.`,
              `<b>D:</b> 배치는 비동기 대량 처리용이며 상호작용 세션이 아님.`]},
    principle:"원칙 ⑤ 측정 후 최적화" },

  { ts:"1.1", lvl:"실전",
    q:`A market-research agent must compare five independent regional markets. Each region requires reading 30 to 50 sources, and auditors need to see which sources supported each region's conclusion. A single agent currently runs out of context halfway through. Which architecture BEST fits?`,
    ko:`시장 조사 에이전트가 서로 독립적인 지역 시장 5곳을 비교해야 함. 지역마다 자료 30~50개를 읽어야 하고, 감사 담당자는 지역별 결론을 뒷받침한 자료를 확인해야 함. 지금은 에이전트 하나가 중간에 컨텍스트를 다 씀. 가장 맞는 구조는 무엇인가?`,
    opts:[
      {t:`An orchestrator that gives each region to its own subagent, which returns findings with its cited sources.`, ko:`지역마다 하위 에이전트에 맡기고, 각 하위 에이전트가 인용 자료와 함께 결과를 돌려주는 오케스트레이터`, ok:true},
      {t:`One agent with a larger effort level so that it reads all 250 sources more carefully.`, ko:`자료 250개를 더 신중하게 읽도록 노력 수준을 높인 에이전트 하나`},
      {t:`A fixed workflow that pastes all sources for all regions into a single prompt.`, ko:`모든 지역의 자료를 프롬프트 하나에 붙여 넣는 고정 워크플로`},
      {t:`Five separate agents with no coordinator, whose outputs a person merges by hand.`, ko:`조율자 없이 따로 도는 에이전트 5개와 사람이 손으로 합치는 결과`}
    ],
    explain:{ good:`독립된 하위 작업은 하위 에이전트로 나누면 각자의 컨텍스트에서 자료를 읽고 요약만 돌려줌. 인용 자료를 함께 돌려받아 감사 요구도 충족함.`,
      wrongs:[`<b>B:</b> 노력 수준을 높여도 컨텍스트 부족은 해결되지 않고 오히려 출력이 늘어남.`,
              `<b>C:</b> 자료 전체를 한 번에 넣어 같은 한계에 부딪힘.`,
              `<b>D:</b> 비교와 종합을 자동화하지 못하고 감사 추적도 흩어짐.`]},
    principle:"원칙 ③ 원인 층 찾기" },

  { ts:"1.2", lvl:"기초",
    q:`A CI job runs an Agent SDK agent on a shared build server. The team finds that the agent picks up a developer's personal settings and CLAUDE.md files from the machine. They want the agent to load no filesystem settings at all. What should they set?`,
    ko:`CI 작업이 공용 빌드 서버에서 Agent SDK 에이전트를 실행함. 팀은 에이전트가 그 컴퓨터에 있는 개발자의 개인 설정과 CLAUDE.md를 읽는 것을 발견함. 에이전트가 파일 시스템 설정을 전혀 읽지 않게 하려면 무엇을 설정해야 하는가?`,
    opts:[
      {t:`Pass settingSources as an empty list so no user, project, or local settings load.`, ko:`settingSources를 빈 목록으로 넘겨 사용자·프로젝트·로컬 설정을 읽지 않게 하기`, ok:true},
      {t:`Leave settingSources unset, since the SDK reads no filesystem settings by default.`, ko:`SDK는 기본으로 파일 시스템 설정을 읽지 않으므로 settingSources를 설정하지 않기`},
      {t:`Add a line to the system prompt telling the agent to ignore any CLAUDE.md file.`, ko:`어떤 CLAUDE.md도 무시하라는 줄을 시스템 프롬프트에 추가하기`},
      {t:`Set the permission mode to plan so that settings files cannot be read.`, ko:`설정 파일을 읽지 못하도록 권한 모드를 plan으로 설정하기`}
    ],
    explain:{ good:`settingSources를 생략하면 CLI처럼 사용자·프로젝트·로컬 설정과 CLAUDE.md를 읽음. 빈 목록을 넘기면 이 출처를 모두 끄고 격리됨.`,
      wrongs:[`<b>B:</b> 생략하면 오히려 모두 읽음.`,
              `<b>C:</b> 이미 컨텍스트에 들어온 내용을 지시로 무시하게 할 뿐 읽기를 막지 못함.`,
              `<b>D:</b> 권한 모드는 도구 실행을 정할 뿐 설정 로딩과 관계없음.`]},
    principle:"원칙 ② 문서화된 API 의미" },

  { ts:"1.2", lvl:"실전",
    q:`An Agent SDK agent has a PreToolUse hook that returns "allow" for any rm command inside tmp/, so cleanup runs without prompts. The project settings also contain the deny rule "Bash(rm *)". Cleanup commands are still blocked. What explains this, and what is the correct fix?`,
    ko:`Agent SDK 에이전트에 tmp/ 안의 rm 명령이면 "allow"를 돌려주는 PreToolUse 훅이 있어 정리 작업이 확인 없이 돌게 함. 프로젝트 설정에는 "Bash(rm *)" 거부 규칙도 있음. 정리 명령이 여전히 차단됨. 원인과 맞는 해결책은 무엇인가?`,
    opts:[
      {t:`A hook's allow does not skip deny rules; narrow the deny rule so it no longer matches rm inside tmp/.`, ko:`훅의 허용은 거부 규칙을 건너뛰지 않음. tmp/ 안의 rm에 걸리지 않도록 거부 규칙을 좁히기`, ok:true},
      {t:`Hooks run after permission rules; move the hook to PostToolUse so it runs later.`, ko:`훅은 권한 규칙 뒤에 실행됨. 더 나중에 실행되도록 훅을 PostToolUse로 옮기기`},
      {t:`The hook returned the wrong value; return "defer" so the allow takes precedence.`, ko:`훅이 잘못된 값을 돌려줌. 허용이 우선하도록 "defer"를 돌려주기`},
      {t:`Deny rules apply only in default mode; switch the agent to bypassPermissions.`, ko:`거부 규칙은 default 모드에서만 적용됨. 에이전트를 bypassPermissions로 바꾸기`}
    ],
    explain:{ good:`권한 판단에서 훅의 allow는 거부·확인 규칙을 건너뛰지 않음. 거부 규칙이 그대로 이기므로, 원하는 범위가 허용되도록 거부 규칙 자체를 좁혀야 함.`,
      wrongs:[`<b>B:</b> PreToolUse 훅은 먼저 실행되며, PostToolUse는 실행 뒤라 허용 판단에 쓰이지 않음.`,
              `<b>C:</b> defer는 호출을 멈춰 두고 호출한 프로그램이 나중에 이어 가게 하는 값이며, 거부 규칙을 이기지 못함.`,
              `<b>D:</b> 거부 규칙은 bypassPermissions를 포함한 모든 모드에서 적용됨.`]},
    principle:"원칙 ① 결정적 통제" },

  { ts:"1.3", lvl:"기초",
    q:`A Messages API agent uses web search, a server tool. On complex questions, the response sometimes ends with stop_reason "pause_turn" and an incomplete answer, which the app shows to the user as final. What should the loop do?`,
    ko:`Messages API 에이전트가 서버 도구인 웹 검색을 씀. 복잡한 질문에서 응답이 가끔 stop_reason "pause_turn"과 미완성 답으로 끝나고, 앱은 이를 최종 답으로 사용자에게 보여 줌. 루프는 어떻게 해야 하는가?`,
    opts:[
      {t:`Send the assistant content back in a new request so the model continues the turn.`, ko:`assistant 내용을 새 요청에 그대로 넣어 보내 모델이 차례를 이어 가게 하기`, ok:true},
      {t:`Treat pause_turn as an error and retry the original request from the beginning.`, ko:`pause_turn을 오류로 보고 원래 요청을 처음부터 다시 보내기`},
      {t:`Raise max_tokens, since pause_turn means the output length limit was reached.`, ko:`pause_turn은 출력 길이 한도에 닿았다는 뜻이므로 max_tokens 올리기`},
      {t:`Run the web search yourself and return a tool_result block for it.`, ko:`웹 검색을 직접 실행하고 tool_result 블록으로 돌려주기`}
    ],
    explain:{ good:`pause_turn은 서버 도구 루프가 반복 한도에 닿아 멈췄다는 뜻임. assistant 내용을 그대로 다시 보내면 이어서 진행함.`,
      wrongs:[`<b>B:</b> 진행한 작업을 버리고 같은 지점에서 다시 멈출 수 있음.`,
              `<b>C:</b> 출력 한도는 max_tokens로 표시됨.`,
              `<b>D:</b> 웹 검색은 서버 도구라 Anthropic 쪽에서 실행됨. 직접 실행하는 도구는 tool_use로 멈춤.`]},
    principle:"원칙 ② 문서화된 API 의미" },

  { ts:"1.3", lvl:"실전",
    q:`A personal coding agent built on the Messages API starts every session without knowing the user's preferred test framework, naming rules, or decisions from past sessions, so the user repeats them each time. The team does not want to grow the system prompt with every preference. Which pattern fits?`,
    ko:`Messages API로 만든 개인 코딩 에이전트가 세션마다 사용자가 선호하는 테스트 프레임워크, 이름 규칙, 지난 세션의 결정을 모른 채 시작해서 사용자가 매번 반복해서 설명함. 팀은 선호 사항이 생길 때마다 시스템 프롬프트를 늘리고 싶지 않음. 맞는 패턴은 무엇인가?`,
    opts:[
      {t:`Add the memory tool so the agent reads and writes notes in a memory directory across sessions.`, ko:`메모리 도구를 추가해 에이전트가 세션을 넘어 메모리 폴더의 메모를 읽고 쓰게 하기`, ok:true},
      {t:`Resend the full transcript of every past session at the start of each new session.`, ko:`새 세션을 시작할 때마다 지난 모든 세션의 전체 대화를 다시 보내기`},
      {t:`Enable prompt caching so the model remembers earlier sessions automatically.`, ko:`모델이 이전 세션을 자동으로 기억하도록 프롬프트 캐싱 켜기`},
      {t:`Raise the effort level so the model infers the preferences from the code each time.`, ko:`모델이 매번 코드에서 선호를 추론하도록 노력 수준 올리기`}
    ],
    explain:{ good:`메모리 도구는 에이전트가 파일 형태의 메모를 세션을 넘어 읽고 쓰게 하는 클라이언트 쪽 도구임. 필요한 것만 저장하고 꺼내 쓰므로 시스템 프롬프트가 커지지 않음.`,
      wrongs:[`<b>B:</b> 컨텍스트와 비용이 계속 커지고 결국 창 한계에 닿음.`,
              `<b>C:</b> 캐시는 같은 앞부분을 싸게 다시 읽게 할 뿐 기억 기능이 아님.`,
              `<b>D:</b> 코드에 없는 결정과 선호는 추론할 수 없음.`]},
    principle:"원칙 ③ 원인 층 찾기" }
);
