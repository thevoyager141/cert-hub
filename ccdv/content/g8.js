/* D8 용어 */
window.CCAO_GLOSS.push(
  {c:"D8", t:"도구 정의(tool definition)", d:"name, description, input_schema로 이루어진 도구 설명. 설명이 호출 정확도를 가장 크게 좌우. <a href=\"https://platform.claude.com/docs/ko/agents-and-tools/tool-use/define-tools\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D8", t:"엄격한 도구 사용(strict tool use)", d:"strict: true로 도구 이름과 입력이 스키마를 따르도록 보장. <a href=\"https://platform.claude.com/docs/ko/agents-and-tools/tool-use/strict-tool-use\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D8", t:"tool_choice", d:"도구 사용 방식 지정. 최신 상위 모델은 any나 특정 도구 강제를 400으로 거절함. Haiku 5.5는 지원."},
  {c:"D8", t:"is_error", d:"도구 결과가 실패임을 알리는 표시. 무엇이 틀렸고 어떻게 고칠지 담아 돌려주면 모델이 다시 시도함."},
  {c:"D8", t:"MCP(Model Context Protocol)", d:"외부 시스템을 도구·리소스·프롬프트로 연결하는 공개 규약. <a href=\"https://code.claude.com/docs/ko/mcp\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D8", t:"MCP 기본 요소(primitives)", d:"도구(모델이 호출), 리소스(앱이 제공), 프롬프트(사용자가 선택)."},
  {c:"D8", t:"전송 방식(transport)", d:"stdio(로컬 프로세스, 자격 증명은 환경 변수)와 Streamable HTTP(원격 서버, OAuth 2.1)."},
  {c:"D8", t:"MCP 범위(scope)", d:"Claude Code에서 local(기본, 나만), project(.mcp.json, 팀 공유), user(모든 프로젝트). <a href=\"https://code.claude.com/docs/ko/mcp\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D8", t:"MCP 커넥터(MCP connector)", d:"Messages API에서 원격 MCP 서버를 바로 연결하는 기능(베타). 공개 HTTP 서버, 도구만 지원. <a href=\"https://platform.claude.com/docs/ko/agents-and-tools/mcp-connector\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D8", t:"도구 검색(tool search)", d:"도구 정의를 지연 로딩(defer_loading)해 필요할 때만 불러오는 기능. 도구가 많을 때 토큰 절약. <a href=\"https://platform.claude.com/docs/ko/agents-and-tools/tool-use/tool-search-tool\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"}
);
