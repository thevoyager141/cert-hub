/* D5 용어 */
window.CCAO_GLOSS.push(
  {c:"D5", t:"비결정성(non-determinism)", d:"같은 요청에도 출력이 매번 같지 않을 수 있는 성질. 현재 모델에서는 샘플링 매개변수를 쓸 수 없어 형식·예시·구조화된 출력으로 일관성을 높임."},
  {c:"D5", t:"적응형 사고(adaptive thinking)", d:"모델이 사고 여부와 분량을 스스로 정하는 방식. Opus 5.5와 Fable 5.2는 항상 켜져 있음. <a href=\"https://platform.claude.com/docs/ko/build-with-claude/thinking\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D5", t:"노력 수준(effort)", d:"output_config.effort. low~max. 사고, 응답, 도구 호출을 포함한 모든 출력에 영향. Opus 5.5와 Haiku 5.5 기본값 medium, 그 밖은 high. <a href=\"https://platform.claude.com/docs/ko/build-with-claude/effort\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D5", t:"모델 계층(model tier)", d:"Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5. 품질·지연·비용이 다름. 대부분의 작업은 Opus 5.5에서 시작. <a href=\"https://platform.claude.com/docs/ko/about-claude/models/choosing-a-model\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D5", t:"스냅숏 고정(pinned snapshot)", d:"모델 ID 하나는 고정된 버전 하나. 4.6 세대부터 날짜 없는 ID도 스냅숏. <a href=\"https://platform.claude.com/docs/ko/about-claude/models/model-ids-and-versions\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D5", t:"지원 중단(deprecation)", d:"Active → Legacy → Deprecated → Retired. 공개 모델은 종료 최소 60일 전 공지. 종료 후 요청은 404. <a href=\"https://platform.claude.com/docs/ko/about-claude/model-deprecations\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D5", t:"프롬프트 캐싱(prompt caching)", d:"반복되는 앞부분을 캐시에서 싸게 읽는 기능. 순서는 tools → system → messages. <a href=\"https://platform.claude.com/docs/ko/build-with-claude/prompt-caching\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D5", t:"캐시 중단점(cache breakpoint)", d:"cache_control을 붙인 블록. 그 블록까지의 앞부분이 캐시에 쓰임. 요청당 최대 4개."},
  {c:"D5", t:"캐시 수명(TTL)", d:"캐시 항목이 쓰이지 않고 유지되는 시간. 기본 5분(쓰기 1.25배), 1시간(쓰기 2배)."},
  {c:"D5", t:"작업 예산(task budget)", d:"에이전트 루프 전체에 쓸 토큰 예산을 모델에 알려 스스로 조절하게 하는 기능(베타). <a href=\"https://platform.claude.com/docs/ko/build-with-claude/task-budgets\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"}
);
