/* D6 용어 */
window.CCAO_GLOSS.push(
  {c:"D6", t:"시스템 프롬프트(system prompt)", d:"역할, 규칙, 출력 형식처럼 대화 전체에 적용할 지시를 담는 곳."},
  {c:"D6", t:"XML 태그", d:"프롬프트의 지시, 자료, 예시를 구분하는 태그. 예: <document>, <example>."},
  {c:"D6", t:"예시 제시(few-shot)", d:"원하는 입력과 출력의 예를 보여 주는 방법. 서로 다른 예시 3~5개 권장. <a href=\"https://platform.claude.com/docs/ko/build-with-claude/prompt-engineering/claude-prompting-best-practices\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D6", t:"구조화된 출력(structured outputs)", d:"output_config.format의 JSON 스키마나 strict 도구로 형식을 보장하는 기능. 지원하지 않는 스키마 키워드는 400. <a href=\"https://platform.claude.com/docs/ko/build-with-claude/structured-outputs\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D6", t:"방어적 파싱(defensive parsing)", d:"파싱 전에 stop_reason을 확인하고, 거절·잘림을 따로 처리하고, 저장 전에 검증하는 것."},
  {c:"D6", t:"출처 인용(citations)", d:"답의 각 주장을 문서의 위치에 연결하는 기능. 구조화된 출력과 함께 쓸 수 없음. <a href=\"https://platform.claude.com/docs/ko/build-with-claude/citations\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D6", t:"근거 기반 답변(grounding)", d:"주어진 자료 안에서만 답하게 하는 설계. 긴 문서는 앞에, 질문은 끝에. 없으면 모른다고 답하게 함."},
  {c:"D6", t:"압축(compaction)", d:"대화가 길어지면 앞부분을 요약으로 바꿔 컨텍스트를 확보하는 기능. <a href=\"https://platform.claude.com/docs/ko/build-with-claude/compaction\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D6", t:"컨텍스트 편집(context editing)", d:"오래된 도구 결과 등을 대화에서 지워 컨텍스트를 확보하는 기능(베타). <a href=\"https://platform.claude.com/docs/ko/build-with-claude/context-editing\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"}
);
