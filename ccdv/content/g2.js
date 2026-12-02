/* D2 용어 */
window.CCAO_GLOSS.push(
  {c:"D2", t:"콘텐츠 블록(content block)", d:"메시지를 이루는 단위. text, image, document, tool_use, tool_result, thinking 등."},
  {c:"D2", t:"스트리밍(streaming)", d:"응답을 만들어지는 대로 이벤트 조각으로 받는 방식. message_start에서 message_stop까지 순서가 정해져 있음. <a href=\"https://platform.claude.com/docs/ko/build-with-claude/streaming\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D2", t:"중지 이유(stop_reason)", d:"응답이 끝난 이유. end_turn, max_tokens, stop_sequence, tool_use, pause_turn, refusal, model_context_window_exceeded. <a href=\"https://platform.claude.com/docs/ko/build-with-claude/handling-stop-reasons\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D2", t:"Batches API", d:"기다리는 사람이 없는 대량 요청을 50% 할인으로 비동기 처리. 대부분 1시간 안, 최대 24시간. 결과는 29일 보관. <a href=\"https://platform.claude.com/docs/ko/build-with-claude/batch-processing\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D2", t:"Files API", d:"파일을 한 번 올리고 file_id로 여러 요청에서 참조. 작업 공간 단위로 공유됨. <a href=\"https://platform.claude.com/docs/ko/build-with-claude/files\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D2", t:"재시도 가능한 오류", d:"잠시 뒤 다시 보내면 성공할 수 있는 오류. 429, 500, 529 등. SDK가 자동으로 재시도함. <a href=\"https://platform.claude.com/docs/ko/api/errors\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D2", t:"request-id", d:"응답마다 붙는 요청 식별자. 지원 문의 때 함께 보냄."},
  {c:"D2", t:"실행 위치(deployment surface)", d:"Claude를 부르는 곳. Claude API, Amazon Bedrock, Google Cloud, Microsoft Foundry 등. 모델 ID 형식과 기능 지원이 조금씩 다름."},
  {c:"D2", t:"버전 고정(version pinning)", d:"모델 ID와 API 버전, SDK 버전을 고정해 동작이 예고 없이 바뀌지 않게 하는 것."}
);
