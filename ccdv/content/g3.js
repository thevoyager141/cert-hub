/* D3 용어 */
window.CCAO_GLOSS.push(
  {c:"D3", t:"CLAUDE.md", d:"Claude Code가 매 세션 읽는 지속 지시 파일. 관리 정책, 사용자, 프로젝트, 로컬 범위가 있고 모두 합쳐서 읽힘. 강제되지 않음. <a href=\"https://code.claude.com/docs/ko/memory\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D3", t:"규칙 파일(.claude/rules/)", d:"주제별 지시 파일. paths를 지정하면 맞는 파일을 다룰 때만 읽힘. <a href=\"https://code.claude.com/docs/ko/memory\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D3", t:"settings.json", d:"Claude Code 설정 파일. 관리 설정 > 명령줄 > 프로젝트 로컬 > 공유 프로젝트 > 사용자 순으로 우선. 목록 키는 합쳐짐. <a href=\"https://code.claude.com/docs/ko/settings\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D3", t:"헤드리스 실행(claude -p)", d:"대화 화면 없이 한 번 실행하고 결과를 출력하는 방식. CI와 스크립트에서 씀. <a href=\"https://code.claude.com/docs/ko/headless\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D3", t:"--bare", d:"claude -p에서 훅, 스킬, 플러그인, MCP 서버, CLAUDE.md 자동 탐색을 건너뛰는 옵션. 스크립트와 CI에 권장. <a href=\"https://code.claude.com/docs/ko/headless\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D3", t:"스킬(skill)", d:"필요할 때 읽는 지침·자료·작업 절차 묶음. SKILL.md와 보조 파일로 구성되고 /이름으로 실행. <a href=\"https://code.claude.com/docs/ko/skills\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D3", t:"슬래시 명령(slash command)", d:"/로 시작하는 명령. 직접 만드는 명령은 스킬로 통합됨. <a href=\"https://code.claude.com/docs/ko/commands\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D3", t:"플러그인(plugin)", d:"스킬, 하위 에이전트, 훅, MCP 서버를 묶어 설치·배포하는 단위. 마켓플레이스로 배포. <a href=\"https://code.claude.com/docs/ko/plugins/overview\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D3", t:"마켓플레이스(marketplace)", d:"플러그인 목록과 받을 위치를 담은 카탈로그 저장소. .claude-plugin/marketplace.json."},
  {c:"D3", t:"/compact, /clear", d:"/compact는 대화를 요약해 같은 작업을 이어 가며 공간 확보, /clear는 빈 컨텍스트로 새 대화 시작. <a href=\"https://code.claude.com/docs/ko/commands\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"}
);
