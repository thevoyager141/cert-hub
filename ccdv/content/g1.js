/* D1 용어 */
window.CCAO_GLOSS.push(
  {c:"D1", t:"워크플로(workflow)", d:"미리 정한 코드 경로로 모델 호출과 도구를 연결하는 구조. 단계가 예측 가능할 때 맞음."},
  {c:"D1", t:"에이전트(agent)", d:"모델이 도구 사용과 다음 단계를 스스로 정하며 반복하는 구조. 단계를 미리 정할 수 없는 열린 작업에 맞음."},
  {c:"D1", t:"에이전트 루프(agent loop)", d:"요청 → 도구 호출 → 결과 전달을 stop_reason이 tool_use가 아닐 때까지 반복하는 실행 흐름. <a href=\"https://code.claude.com/docs/ko/agent-sdk/agent-loop\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D1", t:"오케스트레이터(orchestrator)", d:"작업을 나눠 하위 에이전트에 맡기고 결과를 모으는 주 에이전트."},
  {c:"D1", t:"하위 에이전트(subagent)", d:"별도 컨텍스트에서 일하고 최종 응답만 돌려주는 에이전트. 주 대화의 컨텍스트를 아낌. <a href=\"https://code.claude.com/docs/ko/agent-sdk/subagents\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D1", t:"Agent SDK", d:"Claude Code의 에이전트 루프, 도구, 권한, 훅을 코드에서 쓰게 하는 라이브러리. <a href=\"https://code.claude.com/docs/ko/agent-sdk/overview\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D1", t:"Managed Agents", d:"Anthropic이 실행 환경과 세션을 관리하는 에이전트 서비스(베타). 에이전트, 환경, 세션, 이벤트로 구성. <a href=\"https://platform.claude.com/docs/ko/managed-agents/overview\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D1", t:"훅(hook)", d:"실행 중 특정 시점(도구 사용 전후, 세션 시작 등)에 정해진 코드를 실행하는 장치. 모델 판단과 관계없이 작동. <a href=\"https://code.claude.com/docs/ko/agent-sdk/hooks\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D1", t:"권한 모드(permission mode)", d:"도구 호출을 묻지 않고 실행할 범위를 정하는 설정. default, acceptEdits, plan, auto, dontAsk, bypassPermissions. <a href=\"https://code.claude.com/docs/ko/agent-sdk/permissions\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D1", t:"사람 승인(human-in-the-loop)", d:"되돌릴 수 없거나 위험한 동작을 실행 전에 사람이 확인하는 패턴."},
  {c:"D1", t:"세션 재개·분기(resume, fork)", d:"이전 에이전트 대화를 이어 가거나 복사해 다른 방향으로 진행하는 기능. <a href=\"https://code.claude.com/docs/ko/agent-sdk/sessions\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"}
);
