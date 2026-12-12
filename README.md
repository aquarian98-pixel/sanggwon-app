# 상권조사 매출예측 (깃허브 페이지용)

파일 두 개를 같은 폴더에 올리면 돼요.
- index.html: 페이지 본체
- config.js: 카카오 JavaScript 키를 넣는 곳 (따옴표 안의 "여기에_JavaScript_키"를 바꿔 넣기)

## 1. 카카오 키 받기 (developers.kakao.com)
1. 카카오 계정으로 로그인 → 내 애플리케이션 → 애플리케이션 추가
2. 앱 키 화면의 JavaScript 키를 복사해 config.js에 붙여넣기
3. 플랫폼 → Web → 사이트 도메인에 깃허브 페이지 주소 등록 (예: https://아이디.github.io)
4. 새로 만든 앱은 카카오맵 사용 설정을 따로 켜야 할 수 있어요 (확인이 필요합니다)
메뉴 이름은 카카오 화면 개편에 따라 다를 수 있어요.

## 2. 깃허브 페이지에 올리기
1. github.com에서 새 저장소 만들기 (무료 계정은 Public 저장소여야 페이지가 열려요)
2. Add file → Upload files로 index.html, config.js 올리고 Commit
3. Settings → Pages → Source를 Deploy from a branch, 브랜치 main, 폴더 /(root)로 저장
4. 몇 분 뒤 https://아이디.github.io/저장소이름/ 에서 열림

## 알아둘 점
- 저장소와 페이지는 주소를 아는 누구나 볼 수 있어요. 페이지에는 공공데이터(KOSIS)와 카카오 지도만 들어 있고 회사 내부 자료는 없어요.
- JavaScript 키는 등록한 도메인에서만 작동해서 공개돼도 다른 사이트에서 쓸 수 없어요.
- 거리는 모두 직선 거리예요. 걷는 거리보다 짧게 나와서 역 거리 보정이 Claude 안의 버전보다 조금 후하게 잡힐 수 있어요.
- 매출 보정 배수와 상권 유형 기준은 가정값이에요.
