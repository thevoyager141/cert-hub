/* D4 용어 */
window.CCAO_GLOSS.push(
  {c:"D4", t:"성공 기준(success criteria)", d:"평가가 재는 목표. 구체적이고, 잴 수 있고, 달성 가능하고, 용도에 맞아야 함. <a href=\"https://platform.claude.com/docs/ko/test-and-evaluate/develop-tests\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D4", t:"정답 세트(golden set)", d:"입력과 기대 출력을 짝지어 둔 평가 문항 모음."},
  {c:"D4", t:"회귀 테스트(regression test)", d:"바꾸기 전에 되던 것이 바꾼 뒤에도 되는지 같은 문항으로 다시 확인하는 테스트."},
  {c:"D4", t:"동작 검사(behavioral check)", d:"특정 행동을 했는지 안 했는지 트레이스로 확인하는 검사. 예: 환불 전 확인 도구 호출."},
  {c:"D4", t:"LLM 채점자(LLM-as-judge)", d:"모델로 다른 모델의 출력을 채점하는 방식. 사람이 라벨을 단 표본과의 일치율로 먼저 보정함."},
  {c:"D4", t:"보정(calibration)", d:"LLM 채점자의 판정을 사람 판정과 비교해 일치하도록 채점 기준을 다듬는 과정."},
  {c:"D4", t:"정밀도와 재현율(precision, recall)", d:"정밀도는 맞다고 한 것 중 실제로 맞은 비율, 재현율은 실제로 맞는 것 중 찾아낸 비율."},
  {c:"D4", t:"환각(hallucination)", d:"자료에 없는 사실이나 인용을 그럴듯하게 지어내는 실패. <a href=\"https://platform.claude.com/docs/ko/test-and-evaluate/strengthen-guardrails/reduce-hallucinations\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D4", t:"거절(refusal)", d:"안전 분류기가 요청을 거절한 응답. HTTP 200에 stop_reason refusal, stop_details.category로 범주 표시. <a href=\"https://platform.claude.com/docs/ko/build-with-claude/refusals-and-fallback\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D4", t:"트레이스(trace)", d:"요청, 응답, 도구 호출과 결과를 순서대로 남긴 실행 기록. 원인 층을 가를 때 먼저 봄."}
);
