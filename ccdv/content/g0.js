/* 공통 용어: 시험·학습 자료 */
window.CCAO_GLOSS.push(
  {c:"공통", t:"파트너 아카데미(Partner Academy)", d:"Anthropic 파트너용 학습 사이트. 공식 준비 강좌와 시험 등록 페이지가 있음. <a href=\"https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations\" target=\"_blank\" rel=\"noopener\">CCDV-F 경로 ↗</a>"},
  {c:"공통", t:"공식 준비 강좌(Prep Course)", d:"파트너 아카데미의 공식 시험 대비 강좌. CCDV-F는 모듈 5개이며 시험 가이드의 8개 단원과 1:1로 맞지 않음."},
  {c:"공통", t:"피어슨 뷰(Pearson VUE)", d:"시험을 대행하는 기관. 파트너 아카데미 시험 페이지에서 등록한 뒤 피어슨 뷰에서 일정을 잡음."},
  {c:"공통", t:"환산 점수(scaled score)", d:"시험 결과를 100~1,000 범위로 환산해 보고하는 점수. CCDV-F 합격선은 720점."},
  {c:"공통", t:"비채점 문항(unscored item)", d:"점수에 반영되지 않는 문항. 전체 70문항 중 10문항이며 표시 없이 채점 문항 60개와 섞여 나옴."},
  {c:"공통", t:"복수 선택 문항", d:"정답이 둘 이상인 시나리오 객관식 문항. 고를 개수가 표시됨(예: Select TWO)."},
  {c:"공통", t:"단원(domain)", d:"시험 가이드가 출제 범위를 나눈 단위. CCDV-F는 8개 단원(D1~D8)이며 단원마다 출제 비중이 정해져 있음."},
  {c:"공통", t:"갱신 평가(renewal assessment)", d:"자격 유효 기간(12개월)이 끝나기 전에 보는 감독 없는 무료 평가. 만료되면 정가로 전체 시험을 다시 봄."},
  {c:"공통", t:"토큰(token)", d:"모델이 글을 읽고 쓰는 단위. 요금, 컨텍스트 창, 출력 한도가 모두 토큰으로 계산됨. <a href=\"https://platform.claude.com/docs/ko/build-with-claude/token-counting\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"공통", t:"컨텍스트 창(context window)", d:"한 요청에서 모델이 참고하는 전체 분량. 도구 정의, 시스템 프롬프트, 대화 전체, 이번 출력이 모두 들어감. 현재 모델은 100만 토큰. <a href=\"https://platform.claude.com/docs/ko/build-with-claude/context-windows\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"공통", t:"Messages API", d:"Claude를 부르는 기본 API. 대화를 messages 배열로 보내고 content 블록 배열로 응답을 받음. <a href=\"https://platform.claude.com/docs/ko/build-with-claude/working-with-messages\" target=\"_blank\" rel=\"noopener\">문서 ↗</a>"},
  {c:"공통", t:"SDK(Software Development Kit)", d:"API 호출 코드를 미리 만들어 둔 라이브러리. 인증, 자동 재시도, 스트리밍 처리를 대신 해 줌."}
);
