/* 추가 문항: D2 애플리케이션과 통합 (모의고사 풀과 미니테스트 교체 문항) */
window.CCAO_EXTRA.push(

  { ts:"2.1", lvl:"기초",
    q:`Claude returns a response with stop_reason "tool_use" and one tool_use block whose id is "toolu_01A". The app runs the tool. How should the next request be structured?`,
    ko:`Claude가 stop_reason "tool_use"와 id가 "toolu_01A"인 tool_use 블록 하나를 담은 응답을 돌려줌. 앱이 도구를 실행함. 다음 요청은 어떻게 구성해야 하는가?`,
    opts:[
      {t:`Append the assistant message, then a user message with a tool_result whose tool_use_id is toolu_01A.`, ko:`assistant 메시지를 덧붙이고, 이어서 tool_use_id가 toolu_01A인 tool_result를 담은 user 메시지 추가`, ok:true},
      {t:`Send only a new user message that describes the tool output in plain text.`, ko:`도구 출력을 일반 글로 설명한 새 user 메시지만 보내기`},
      {t:`Put the tool output in the system prompt and resend the original user message.`, ko:`도구 출력을 시스템 프롬프트에 넣고 원래 user 메시지를 다시 보내기`},
      {t:`Append a tool_result inside a new assistant message right after the tool_use block.`, ko:`tool_use 블록 바로 뒤 새 assistant 메시지 안에 tool_result 덧붙이기`}
    ],
    explain:{ good:`tool_use 블록이 담긴 assistant 메시지를 대화에 남기고, 다음 user 메시지에 같은 id를 가리키는 tool_result를 넣어야 모델이 결과를 짝지어 읽음.`,
      wrongs:[`<b>B:</b> 모델이 요청한 호출과 결과가 연결되지 않음.`,
              `<b>C:</b> 도구 결과의 위치가 틀렸고 캐시도 깨짐.`,
              `<b>D:</b> tool_result는 user 메시지에 들어감.`]},
    principle:"원칙 ② 문서화된 API 의미" },

  { ts:"2.1", lvl:"실전",
    q:`An agent on Claude Opus 5.5 uses adaptive thinking with tools. To save tokens, the app removes thinking blocks from the assistant message before sending tool results back. Afterward, reasoning quality drops across tool calls. What is the cause and the fix?`,
    ko:`Claude Opus 5.5 에이전트가 도구와 함께 적응형 사고를 씀. 토큰을 아끼려고 앱이 도구 결과를 돌려보내기 전에 assistant 메시지에서 사고 블록을 지움. 그 뒤로 도구 호출 사이의 추론 품질이 떨어짐. 원인과 해결책은 무엇인가?`,
    opts:[
      {t:`Thinking blocks must be passed back unmodified with tool results; keep them in the assistant message.`, ko:`사고 블록은 도구 결과와 함께 수정 없이 돌려보내야 함. assistant 메시지에 그대로 두기`, ok:true},
      {t:`Thinking is optional on this model; turn it off with thinking type disabled to save tokens.`, ko:`이 모델에서 사고는 선택 사항임. thinking type disabled로 꺼서 토큰 아끼기`},
      {t:`The model needs a budget_tokens value; set it so thinking survives the removal.`, ko:`모델에 budget_tokens 값이 필요함. 사고가 지워져도 남도록 설정하기`},
      {t:`Summarize the thinking blocks into a short text block and send that instead.`, ko:`사고 블록을 짧은 글 블록으로 요약해 대신 보내기`}
    ],
    explain:{ good:`도구 사용 중의 사고 블록은 수정하지 않고 그대로 돌려보내야 추론이 이어짐. 지우거나 바꾸면 사고가 이어지지 않음.`,
      wrongs:[`<b>B:</b> Opus 5.5는 사고를 끌 수 없어 400 오류임.`,
              `<b>C:</b> budget_tokens 방식은 현재 모델에서 400 오류이고 문제와도 관계없음.`,
              `<b>D:</b> 수정된 사고는 원래 블록을 대신하지 못함.`]},
    principle:"원칙 ② 문서화된 API 의미" },

  { ts:"2.2", lvl:"기초",
    q:`A clinic app lets Claude answer questions about a patient's lab trends. The clinic wants raw patient records to stay in its own database and only the minimum needed data to be sent to the model. Which design fits BEST?`,
    ko:`병원 앱에서 Claude가 환자의 검사 수치 추이에 대한 질문에 답함. 병원은 원본 환자 기록을 자체 데이터베이스에 두고, 모델에는 필요한 최소한의 자료만 보내길 원함. 가장 맞는 설계는 무엇인가?`,
    opts:[
      {t:`A client tool that the app runs, returning only the lab values and dates needed for the question.`, ko:`앱이 실행하고 질문에 필요한 검사 수치와 날짜만 돌려주는 클라이언트 도구`, ok:true},
      {t:`Upload each patient's full record to the Files API so Claude can search it when needed.`, ko:`필요할 때 Claude가 찾아보도록 환자마다 전체 기록을 Files API에 올리기`},
      {t:`Paste the full patient record into the system prompt at the start of every conversation.`, ko:`대화마다 시작할 때 전체 환자 기록을 시스템 프롬프트에 붙여 넣기`},
      {t:`Give Claude a read-only database connection string so it can query any table directly.`, ko:`어느 표든 바로 조회하도록 Claude에게 읽기 전용 DB 연결 문자열 주기`}
    ],
    explain:{ good:`클라이언트 도구는 앱 안에서 실행되고, 모델에게는 앱이 돌려준 결과만 전달됨. 필요한 필드만 돌려주면 원본 기록은 경계를 넘지 않음.`,
      wrongs:[`<b>B:</b> 원본 전체가 경계를 넘어 저장됨.`,
              `<b>C:</b> 매 대화에 원본 전체를 보냄.`,
              `<b>D:</b> 자격 증명을 넘기고 모든 표에 접근하게 해 최소화와 반대임.`]},
    principle:"원칙 ⑥ 최소 권한과 신뢰 경계" },

  { ts:"2.2", lvl:"실전",
    q:`An enterprise customer requires zero data retention (ZDR) for all agent traffic. The team wants to use Claude Managed Agents. Which statement reflects the documented constraints?`,
    ko:`기업 고객이 모든 에이전트 트래픽에 데이터 무보관(ZDR)을 요구함. 팀은 Claude Managed Agents를 쓰고 싶음. 문서화된 제약을 맞게 설명한 것은 무엇인가?`,
    opts:[
      {t:`Only self-hosted Claude Managed Agents, with the whole service on your infrastructure, is eligible.`, ko:`서비스 전체를 자체 인프라에서 운영하는 자체 호스팅 Claude Managed Agents만 대상임`, ok:true},
      {t:`A self-hosted sandbox makes it eligible, because tool execution then stays on your infrastructure.`, ko:`도구 실행이 자체 인프라에 머물므로 자체 호스팅 샌드박스를 쓰면 대상이 됨`},
      {t:`ZDR applies automatically once the team disables web search and web fetch for the agent.`, ko:`에이전트의 웹 검색과 웹 가져오기를 끄면 ZDR이 자동으로 적용됨`},
      {t:`Sessions are deleted when they end, so every Managed Agents deployment is eligible.`, ko:`세션은 끝나면 지워지므로 모든 Managed Agents 배포가 대상임`}
    ],
    explain:{ good:`Managed Agents는 세션이 상태를 가진 자원이라 대화 기록이 지울 때까지 서버에 남아 ZDR 대상이 아님. 예외는 에이전트·세션·기록을 모두 자체 인프라에 두는 자체 호스팅 Claude Managed Agents뿐임.`,
      wrongs:[`<b>B:</b> 샌드박스만 자체 호스팅해도 대화 기록과 도구 결과는 Anthropic이 운영하는 Managed Agents 서비스로 감. 준수 범위와 보관 기간은 바뀌지 않음.`,
              `<b>C:</b> 도구 설정은 데이터 보존 여부를 바꾸지 않음.`,
              `<b>D:</b> 세션은 끝나도 지울 때까지 남음.`]},
    principle:"원칙 ② 문서화된 API 의미" },

  { ts:"2.3", lvl:"기초",
    q:`A support bot's system prompt is edited directly in a production admin panel. After an edit, answer quality drops, and nobody can tell what changed or restore the previous text. What practice prevents this?`,
    ko:`지원 봇의 시스템 프롬프트를 운영 관리 화면에서 바로 수정함. 수정 뒤 답변 품질이 떨어졌는데, 무엇이 바뀌었는지 알 수 없고 이전 글로 되돌릴 수도 없음. 이를 막는 방법은 무엇인가?`,
    opts:[
      {t:`Version prompts in source control, review changes, run the regression eval in CI, and deploy by version.`, ko:`프롬프트를 소스 관리로 버전 관리하고, 변경을 검토하고, CI에서 회귀 평가를 돌리고, 버전 단위로 배포`, ok:true},
      {t:`Restrict the admin panel to one senior engineer who edits the prompt carefully.`, ko:`관리 화면 권한을 프롬프트를 신중히 고치는 선임 엔지니어 한 명으로 제한`},
      {t:`Take a screenshot of the prompt before each edit and store it in a shared folder.`, ko:`수정 전마다 프롬프트 화면을 캡처해 공유 폴더에 보관`},
      {t:`Switch to a newer model whenever answer quality drops after a prompt edit.`, ko:`프롬프트 수정 뒤 품질이 떨어질 때마다 더 새로운 모델로 바꾸기`}
    ],
    explain:{ good:`프롬프트도 코드처럼 버전 관리하고, 변경마다 검토와 회귀 평가를 거쳐 버전 단위로 배포하면 무엇이 바뀌었는지 추적하고 바로 되돌릴 수 있음.`,
      wrongs:[`<b>B:</b> 변경 기록과 평가가 없어 같은 문제가 남음.`,
              `<b>C:</b> 수동 보관이라 비교와 배포가 자동화되지 않고 평가도 없음.`,
              `<b>D:</b> 원인인 프롬프트 변경을 추적하지 못하고 다른 변수를 더함.`]},
    principle:"원칙 ⑤ 측정 후 최적화" },

  { ts:"2.3", lvl:"실전",
    q:`A team's Claude Code plugin calls a tool from another plugin, secrets-vault. Last week secrets-vault released version 3.0, which renamed that tool, and the team's plugin broke for everyone who updated. They have tested only against the 2.1 series. What should they change?`,
    ko:`팀의 Claude Code 플러그인이 다른 플러그인 secrets-vault의 도구를 부름. 지난주 secrets-vault가 그 도구 이름을 바꾼 3.0을 냈고, 업데이트한 모든 사용자에게서 팀 플러그인이 깨짐. 팀은 2.1 계열에서만 시험해 봤음. 무엇을 바꿔야 하는가?`,
    opts:[
      {t:`Declare secrets-vault in plugin.json dependencies with a version range such as ~2.1.0.`, ko:`plugin.json의 dependencies에 secrets-vault를 ~2.1.0 같은 버전 범위로 선언`, ok:true},
      {t:`Copy the secrets-vault tool code into their own plugin and remove the dependency entirely.`, ko:`secrets-vault 도구 코드를 자기 플러그인에 복사하고 의존성을 완전히 없애기`},
      {t:`Ask every user to stop updating plugins until the team publishes a fix.`, ko:`팀이 수정본을 낼 때까지 모든 사용자에게 플러그인 업데이트를 멈추라고 요청`},
      {t:`List secrets-vault as a plain string dependency so it always tracks the newest release.`, ko:`항상 최신 버전을 따라가도록 secrets-vault를 버전 없는 문자열 의존성으로 선언`}
    ],
    explain:{ good:`버전 범위를 선언하면 시험한 2.1.x 범위 안에서만 의존성이 설치·업데이트됨. 새 메이저 버전은 팀이 시험한 뒤 범위를 올려 반영함.`,
      wrongs:[`<b>B:</b> 업데이트와 보안 수정을 따로 관리해야 하고 중복이 생김.`,
              `<b>C:</b> 사용자에게 운영 부담을 떠넘기고 재발을 막지 못함.`,
              `<b>D:</b> 버전 범위가 없으면 바로 이번 문제처럼 새 릴리스를 따라감.`]},
    principle:"원칙 ① 결정적 통제" },

  { ts:"2.4", lvl:"실전",
    q:`A streaming chat handler wraps only the initial HTTP request in retry logic. During peak hours, some responses start normally with HTTP 200, then the stream delivers an event of type "error" with "overloaded_error", and the user sees a half-finished answer saved as complete. What should change?`,
    ko:`스트리밍 채팅 처리기가 첫 HTTP 요청만 재시도 로직으로 감쌈. 사용량이 많은 시간대에 일부 응답이 HTTP 200으로 정상 시작한 뒤 스트림에서 "overloaded_error"를 담은 "error" 이벤트가 오고, 사용자는 미완성 답이 완성본으로 저장된 것을 봄. 무엇을 바꿔야 하는가?`,
    opts:[
      {t:`Handle error events in the stream as failures, discard or mark partial output, and retry or recover.`, ko:`스트림의 error 이벤트를 실패로 처리하고, 부분 출력은 버리거나 표시하고, 재시도나 복구하기`, ok:true},
      {t:`Treat HTTP 200 as success and save whatever text arrived before the stream ended.`, ko:`HTTP 200을 성공으로 보고 스트림이 끝나기 전에 온 글을 모두 저장하기`},
      {t:`Increase the retry count on the initial request so the stream is less likely to fail.`, ko:`스트림 실패 가능성이 줄도록 첫 요청의 재시도 횟수 늘리기`},
      {t:`Switch off streaming and send every request through the Batches API instead.`, ko:`스트리밍을 끄고 모든 요청을 Batches API로 보내기`}
    ],
    explain:{ good:`오류 이벤트는 200 응답 뒤에도 스트림 안에서 올 수 있고, SDK는 스트림 중간 오류를 자동으로 재시도하지 않음. message_stop 없이 끝난 응답은 완성본이 아니므로 실패로 처리해야 함.`,
      wrongs:[`<b>B:</b> 200은 스트림 시작만 뜻함. 완료는 message_stop으로 판단함.`,
              `<b>C:</b> 스트림이 시작된 뒤의 오류에는 영향이 없음.`,
              `<b>D:</b> 실시간 채팅에 최대 24시간 걸리는 처리를 쓸 수 없음.`]},
    principle:"원칙 ② 문서화된 API 의미" }
);
