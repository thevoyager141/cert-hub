/* 학습 코스: 응시일에서 거꾸로 계산한 21일 순서
   items: {t:"lesson"|"test"|"exam"|"do", pk, id, label, url}
   t:"do" = 사이트 밖에서 하는 일(url이 있으면 공식 강좌 링크) */
(function(){
  var P = "https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/";
  function L(pk, id){ return {t:"lesson", pk:pk, id:id}; }
  function T(pk, d){ return {t:"test", pk:pk, id:d+"test"}; }
  var KO = {1:"MSO 기초", 2:"운영 수준의 프롬프트·에이전트·도구 사용", 3:"Claude Code·MCP·통합", 4:"운영 엔지니어링·평가·보안", 5:"재사용 자산과 IP 기여"};
  function M(n, slug, name){ return {t:"do", label:"공식 준비 강좌 모듈 "+n+" · "+KO[n]+"("+name+")", url:P+slug}; }
  var M1 = M(1,"mso-foundations","MSO Foundations"),
      M2 = M(2,"production-grade-prompting-agents-tool-use","Production-Grade Prompting, Agents & Tool Use"),
      M3 = M(3,"claude-code-mcp-integration","Claude Code, MCP & Integration"),
      M4 = M(4,"production-engineering-evals-security","Production Engineering, Evals & Security"),
      M5 = M(5,"accelerators-ip-contribution","Accelerators & IP Contribution");
  window.CCAO_SPRINT = {
    days: 21,
    desc: "응시일에서 거꾸로 계산한 21일 순서. 공식 준비 강좌 모듈, 같은 단원의 레슨, 미니테스트 순서로 진행. 비중이 큰 D2·D1·D6을 앞에 둠.",
    weeks: [
      {no:1, title:"시험 구조 · 에이전트 · 애플리케이션", desc:"판단 원칙, 개발 기초, D1, D2, D6 시작"},
      {no:2, title:"프롬프트 · 도구 · 모델 · Claude Code", desc:"D6, D8, D5, D3"},
      {no:3, title:"평가 · 보안 · 실전", desc:"D4, D7, 모의고사와 복습"}
    ],
    plan: [
      {d:1, w:1, title:"시험 구조와 판단 원칙", why:"출제 단원과 비중, 샘플 문항, 판단 원칙을 먼저 확인. 이후 해설의 기준.", items:[L("p0","p0l1"), L("p0","p0l2")]},
      {d:2, w:1, title:"개발 기초", why:"명령줄, JSON, HTTP, git을 읽는 데 필요한 기초. 개발 경험이 있으면 건너뛰고 다음 날 일정을 당김.", items:[L("pb","b1"), L("pb","b2"), L("pb","b3"), L("pb","b4")]},
      {d:3, w:1, title:"D1 ① 공식 모듈 2와 워크플로·에이전트", items:[M2, L("p1","d1l1")]},
      {d:4, w:1, title:"D1 ② Agent SDK·훅·에이전트 패턴 + 미니테스트", items:[L("p1","d1l2"), L("p1","d1l3"), T("p1","d1")]},
      {d:5, w:1, title:"D2 ① 요청·스트리밍·배치와 실행 환경", items:[L("p2","d2l1"), L("p2","d2l2")]},
      {d:6, w:1, title:"D2 ② 배포 설정·오류 처리 + 미니테스트", items:[L("p2","d2l3"), L("p2","d2l4"), T("p2","d2")]},
      {d:7, w:1, title:"D6 ① 컨텍스트 관리와 프롬프트 수정", items:[L("p6","d6l1"), L("p6","d6l2")]},
      {d:8, w:2, title:"D6 ② 구조화된 출력·근거 기반 답변 + 미니테스트", items:[L("p6","d6l3"), L("p6","d6l4"), T("p6","d6")]},
      {d:9, w:2, title:"D8 ① 공식 모듈 3과 도구 설계", items:[M3, L("p8","d8l1")]},
      {d:10, w:2, title:"D8 ② MCP·기능 제공 방식 + 미니테스트", items:[L("p8","d8l2"), L("p8","d8l3"), T("p8","d8")]},
      {d:11, w:2, title:"D5 ① 공식 모듈 1과 생성 원리", items:[M1, L("p5","d5l1")]},
      {d:12, w:2, title:"D5 ② 모델 계층·비용 진단 + 미니테스트", items:[L("p5","d5l2"), L("p5","d5l3"), T("p5","d5")]},
      {d:13, w:2, title:"D3 ① Claude Code 운영", items:[L("p3","d3l1")]},
      {d:14, w:2, title:"D3 ② 확장 방식 + 미니테스트", items:[L("p3","d3l2"), T("p3","d3")]},
      {d:15, w:3, title:"D4 ① 공식 모듈 4와 평가 설계", items:[M4, L("p4","d4l1")]},
      {d:16, w:3, title:"D4 ② 실패 유형 진단 + 미니테스트", items:[L("p4","d4l2"), T("p4","d4")]},
      {d:17, w:3, title:"D7 ① 인젝션 방어와 결정적 안전장치", items:[L("p7","d7l1"), L("p7","d7l2")]},
      {d:18, w:3, title:"D7 ② API 키 관리 + 미니테스트", items:[L("p7","d7l3"), T("p7","d7")]},
      {d:19, w:3, title:"공식 모듈 5와 실행 위치·버전 고정 복습", why:"모듈 5의 실행 위치와 버전 고정은 D2와 D5에 걸쳐 나옴.", items:[M5, L("p2","d2l3"), L("p5","d5l2")]},
      {d:20, w:3, title:"모의고사 1회", why:"120분을 연속으로 확보한 뒤 응시. 끝나면 단원별 정답률 확인.", items:[{t:"exam", pk:"px", id:"exam"}]},
      {d:21, w:3, title:"시험 전날 복습", why:"새 내용 대신 판단 원칙·선택표와 모의고사 오답 해설만 다시 확인.", items:[{t:"do", label:"부록: 판단 원칙 · 상황별 선택표", go:"appendix"}, {t:"do", label:"모의고사 오답 해설 다시 읽기 (모의고사 결과 화면)", go:"exam"}]}
    ]
  };
})();
