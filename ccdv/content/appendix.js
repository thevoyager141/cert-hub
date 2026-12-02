/* 부록: 판단 원칙 · 단원별 선택표 */
window.CCAO_APPENDIX = {

principles: `
<div class="tbl"><table>
<tr><th>원칙</th><th>내용</th><th>대표 오답</th></tr>
<tr><td><b>① 결정적 통제</b></td><td>반드시 실행되거나 절대 실행되면 안 되는 동작은 훅, 권한 설정, 스키마 검증처럼 코드와 설정으로 강제. 프롬프트 지시는 보조</td><td>시스템 프롬프트에 "반드시", "절대" 추가</td></tr>
<tr><td><b>② 문서화된 API 의미</b></td><td>응답 끝은 <code>message_stop</code>, 멈춘 이유는 <code>stop_reason</code>, 재시도 여부는 오류 종류로 판단</td><td>모든 오류를 같은 방식으로 재시도, 응답 길이로 잘림 추정</td></tr>
<tr><td><b>③ 원인 층 찾기</b></td><td>트레이스, 오류 출력, 사용량 데이터로 문제가 연동 코드에 있는지 모델 출력에 있는지 먼저 가른 뒤 그곳을 고침</td><td>원인 확인 없이 모델 교체, 프롬프트 전면 재작성</td></tr>
<tr><td><b>④ 모델이 읽는 곳에 지침</b></td><td>도구 호출 문제는 도구 이름·설명·스키마·오류 응답에서 고침. 형식 문제는 구조화된 출력으로 고정. 지시는 필요한 때 읽히는 위치에</td><td>일반 지시 추가, 도구 늘리기</td></tr>
<tr><td><b>⑤ 측정 후 최적화</b></td><td>비용·지연은 사용량 데이터로 가장 큰 원인을 찾고, 출력을 바꾸지 않는 조치(캐시, 배치)부터 적용. 모델·설정 변경은 평가로 확인한 뒤</td><td>근거 없이 작은 모델로 교체</td></tr>
<tr><td><b>⑥ 최소 권한과 신뢰 경계</b></td><td>신뢰할 수 없는 입력은 지시가 아닌 데이터로 다룸. 키는 서버에 두고 필요한 범위만 허용</td><td>브라우저 코드에 API 키, 에이전트에 모든 도구 허용</td></tr>
</table></div>
<p>문항 대부분이 묻는 것은 "어디를 고쳐야 하는가". 고칠 위치가 원인과 같은 층인지 확인하면 오답 대부분이 걸러짐</p>
`,

cheat: `
<h3>D1 에이전트와 워크플로</h3>
<div class="tbl kv"><table>
<tr><th>상황</th><th>선택</th></tr>
<tr><td>단계가 예측 가능함</td><td>[[워크플로|d1l1]]. 단계를 정할 수 없는 열린 작업이면 에이전트</td></tr>
<tr><td>반드시 막아야 하는 도구 호출</td><td>[[PreToolUse 훅, 거부 규칙|d1l2]]. 거부가 다른 허용보다 우선</td></tr>
<tr><td>파일을 많이 읽는 부수 작업</td><td>하위 에이전트. 최종 응답만 돌아옴</td></tr>
<tr><td>루프 종료 판단</td><td>[[stop_reason|d1l3]]. <code>tool_use</code>면 계속, 그 밖이면 종료나 분기</td></tr>
</table></div>

<h3>D2 애플리케이션과 통합</h3>
<div class="tbl kv"><table>
<tr><th>상황</th><th>선택</th></tr>
<tr><td>스트리밍 응답이 끝났는지</td><td>[[message_stop 이벤트|d2l1#2]]. 오류 이벤트는 200 뒤에도 올 수 있음</td></tr>
<tr><td>기다리는 사람이 없는 대량 요청</td><td>Batches API. 50% 할인, 최대 24시간</td></tr>
<tr><td>오류 처리</td><td>[[429·5xx는 재시도, 400·401·404는 요청 수정|d2l4]]. 지출 한도 429는 retry-after 없음</td></tr>
<tr><td>CI에서 Claude Code</td><td><code>claude --bare -p</code>, 좁은 <code>--allowedTools</code></td></tr>
</table></div>

<h3>D3 Claude Code</h3>
<div class="tbl kv"><table>
<tr><th>신호</th><th>추가할 것</th></tr>
<tr><td>같은 규칙을 두 번 틀림</td><td>[[CLAUDE.md|d3l1]]. 일부 경로만이면 <code>.claude/rules/</code>의 paths</td></tr>
<tr><td>반복 절차</td><td>[[스킬|d3l2]]. 부작용이 있으면 <code>disable-model-invocation: true</code></td></tr>
<tr><td>매번 일어나야 함</td><td>훅</td></tr>
<tr><td>여러 저장소에 같은 구성</td><td>플러그인 + 마켓플레이스</td></tr>
<tr><td>설정 충돌</td><td>관리 &gt; 명령줄 &gt; 로컬 &gt; 공유 프로젝트 &gt; 사용자. 목록은 합쳐짐</td></tr>
</table></div>

<h3>D4 평가·테스트·디버깅</h3>
<div class="tbl kv"><table>
<tr><th>상황</th><th>선택</th></tr>
<tr><td>LLM 채점자 도입</td><td>[[사람 라벨 표본으로 일치율 보정|d4l1]] 뒤 규모 확대</td></tr>
<tr><td>불균형 데이터</td><td>분류별 재현율·정밀도·F1. 전체 정확도는 가려짐</td></tr>
<tr><td>에이전트 평가</td><td>경로가 아니라 결과물 채점</td></tr>
<tr><td>실패 진단</td><td>[[실제 요청·응답 원본 먼저|d4l2]]. 연동 코드인지 모델 출력인지 가름</td></tr>
</table></div>

<h3>D5 모델 선택과 최적화</h3>
<div class="tbl kv"><table>
<tr><th>상황</th><th>선택</th></tr>
<tr><td>캐시 읽기가 거의 0</td><td>[[바뀌지 않는 마지막 블록에 중단점, 변경 주기별 계층|d5l3#1]]</td></tr>
<tr><td>긴 대화의 입력 비용</td><td>이동 중단점 또는 자동 캐싱</td></tr>
<tr><td>대량, 결과가 급하지 않음</td><td>Batches API 50%</td></tr>
<tr><td>대량, 지연 민감, 결과 검사 가능</td><td>[[Haiku 5.5부터 평가|d5l2]]</td></tr>
<tr><td>Opus 5.5 최고 노력 수준으로도 부족</td><td>Fable 5.2</td></tr>
<tr><td>일관성</td><td>[[샘플링 매개변수 대신 형식·예시·구조화된 출력|d5l1]]</td></tr>
</table></div>

<h3>D6 프롬프트·컨텍스트 엔지니어링</h3>
<div class="tbl kv"><table>
<tr><th>상황</th><th>선택</th></tr>
<tr><td>형식이 반드시 맞아야 함</td><td>[[구조화된 출력, 파싱 전 stop_reason 확인|d6l3]]</td></tr>
<tr><td>문서에 없는 답을 지어냄</td><td>[[출처 인용, 모르면 모른다고, 인용 먼저|d6l4]]</td></tr>
<tr><td>긴 대화에서 품질 저하</td><td>[[오래된 도구 결과 정리, 압축, 새 세션|d6l1]]</td></tr>
<tr><td>프롬프트 수정</td><td>[[좁은 수정 + 전체 평가 재실행|d6l2]]</td></tr>
</table></div>

<h3>D7 보안과 안전</h3>
<div class="tbl kv"><table>
<tr><th>상황</th><th>선택</th></tr>
<tr><td>제3자 내용</td><td>[[tool_result로, 출처 명시, 자료라고 정책 명시|d7l1]]</td></tr>
<tr><td>파괴적 동작</td><td>[[거부 규칙, PreToolUse 훅, 읽기 전용 자격 증명|d7l2]]</td></tr>
<tr><td>신뢰할 수 없는 입력 + 강한 도구</td><td>읽기와 행동 분리, 좁은 맞춤 도구, 사람 승인</td></tr>
<tr><td>앱에서 Claude 호출</td><td>[[서버 쪽 프록시, 키는 백엔드|d7l3]]</td></tr>
<tr><td>CI·서버 자격 증명</td><td>WIF, 없으면 작업 공간 하나에 한정한 서비스 계정 키</td></tr>
</table></div>

<h3>D8 도구와 MCP</h3>
<div class="tbl kv"><table>
<tr><th>상황</th><th>선택</th></tr>
<tr><td>도구를 잘못 부름</td><td>[[설명 3~4문장 이상, 입력 예시, 구조화된 오류|d8l1]]</td></tr>
<tr><td>도구 호출 강제가 400</td><td>auto + 엄격한 도구 사용, 또는 구조화된 출력</td></tr>
<tr><td>로컬 도구 vs 원격 서비스</td><td>[[stdio vs Streamable HTTP(OAuth 2.1)|d8l2]]</td></tr>
<tr><td>팀이 함께 쓸 MCP 서버</td><td>project 범위 <code>.mcp.json</code></td></tr>
<tr><td>어떤 방식으로 제공할지</td><td>[[기본 도구, 맞춤 도구, 스킬, MCP 비교|d8l3]]</td></tr>
</table></div>
`
};
