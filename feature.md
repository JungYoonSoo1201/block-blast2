#Block Blast Web 기능 명세서 (Feature List)
1단계: 환경 구축 및 서버 (Phase 1: Setup)
[x] 1. Node.js 프로젝트 초기화 및 Express 설치 (npm init, npm i express) <--requirement ##기술스택

[x] 2. server.js 기본 코드 작성 (포트 3000 설정) <--requirement ##필수기능

[x] 3. public 정적 폴더 생성 및 연결 설정 (app.use) <--requirement ##기술스택

[x] 4. package.json에 start 스크립트 추가 ("start": "node server.js") <--requirement ##기술스택

[x] 5. 서버 실행 및 브라우저 접속 확인 (localhost:3000) <--requirement ##필수기능

2단계: 기본 레이아웃 및 스타일 (Phase 2: Layout & Grid)
[x] 6. index.html 기본 골격 작성 (Score, Board, Blocks 영역 구분) <--requirement ##디자인 요구

[x] 7. 10x10 보드 CSS Grid 설정 (10열 10행 구성) <--requirement ##디자인 요구

[x] 8. JS에서 100개의 div 셀을 생성해 보드에 삽입 <--requirement ##필수기능

[x] 9. 보드 셀(Cell)의 기본 테두리 및 배경색 스타일링 <--requirement ##디자인 요구

[x] 10. 하단 블록 대기소(3칸) 영역 스타일링 <--requirement ##디자인 요구

3단계: 블록 데이터 및 렌더링 (Phase 3: Block Data)
[x] 11. 기본 블록 모양 데이터 정의 (2차원 배열 형태) <--requirement ##필수기능

[x] 12. 대기 영역에 3개의 블록 랜덤 생성 로직 구현 <--requirement ##필수기능

[x] 13. 생성된 블록 모양을 대기 영역에 시각적으로 렌더링 <--requirement ##디자인 요구

[x] 14. 점수(Score) 표시용 상단 UI 스타일링 <--requirement ##디자인 요구

4단계: 핵심 게임 로직 (Phase 4: Game Core)
[x] 15. 블록 드래그 시작 이벤트 핸들러 등록 <--requirement ##필수기능

[x] 16. 보드 위의 마우스 오버 시 배치 가능 여부 시각화 <--requirement ##디자인 요구

[x] 17. 드롭 시 해당 위치에 블록 데이터 고정(Placement) <--requirement ##필수기능

[x] 18. 가로 줄 꽉 찼는지 검사하는 로직 작성 <--requirement ##필수기능

[x] 19. 세로 줄 꽉 찼는지 검사하는 로직 작성 <--requirement ##필수기능

[x] 20. 완성된 줄 제거 및 점수 계산(Score +10) <--requirement ##필수기능

[x] 21. 연속 제거 시 콤보 가산점 로직 추가 <--requirement ##필수기능

5단계: 상태 관리 및 마무리 (Phase 5: State & Polishing)
[x] 22. 대기 블록 3개를 모두 쓰면 새로 생성하는 로직 <--requirement ##필수기능

[x] 23. 더 이상 놓을 곳이 없는지 체크(Game Over 판정) <--requirement ##필수기능

[x] 24. localStorage에 최고 점수 저장 및 불러오기 <--requirement ##필수기능

[x] 25. 게임 오버 팝업창 및 다시 시작 버튼 구현 <--requirement ##필수기능