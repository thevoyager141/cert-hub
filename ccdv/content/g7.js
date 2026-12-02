/* D7 용어 */
window.CCAO_GLOSS.push(
  {c:"D7", t:"프롬프트 인젝션(prompt injection)", d:"모델이 읽는 내용에 지시를 숨겨 원래 지시와 다른 행동을 하게 만드는 공격. 간접 인젝션은 웹·이메일·문서·도구 결과를 통해 들어옴. <a href=\"https://platform.claude.com/docs/ko/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D7", t:"탈옥(jailbreak)", d:"사용자가 안전 지침을 우회하도록 입력을 꾸미는 시도."},
  {c:"D7", t:"겹겹 방어(defense in depth)", d:"입력 위치, 사전 검사, 권한 제한, 격리, 사람 승인을 함께 쓰는 방어. 한 층이 뚫려도 피해를 막음."},
  {c:"D7", t:"최소 권한(least privilege)", d:"작업에 필요한 도구, 파일, 네트워크, 자격 증명만 주는 원칙."},
  {c:"D7", t:"결정적 안전장치(deterministic guardrail)", d:"모델 판단과 관계없이 동작을 막는 장치. 거부 규칙, PreToolUse 훅, 읽기 전용 자격 증명, 샌드박스."},
  {c:"D7", t:"권한 정책(permission_policy)", d:"Managed Agents 도구별 실행 정책. always_allow, always_ask, auto. <a href=\"https://platform.claude.com/docs/ko/managed-agents/permission-policies\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D7", t:"개발자 API 키(Developer API key)", d:"Claude를 부르는 키. 개인 키와 서비스 계정 키가 있고 작업 공간 하나나 조직 범위로 만듦. <a href=\"https://platform.claude.com/docs/ko/manage-claude/api-keys\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D7", t:"관리자 API 키(Admin API key)", d:"조직 관리·보고 API용 키. Claude를 부를 수 없음. <a href=\"https://platform.claude.com/docs/ko/manage-claude/admin-api-keys\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D7", t:"워크로드 ID 연동(Workload Identity Federation)", d:"CI나 서버가 저장한 비밀값 없이 짧게 쓰는 토큰으로 API를 부르는 방식. <a href=\"https://platform.claude.com/docs/ko/manage-claude/authentication\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"D7", t:"볼트(vault)", d:"Managed Agents에서 비밀값을 보관하고 허용한 호스트로 가는 요청에만 넣어 주는 저장소. <a href=\"https://platform.claude.com/docs/ko/managed-agents/secure-deployment\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"}
);
