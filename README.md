# 컴활 2급 필기 완전정복 (2027 출제기준)

대한상공회의소 「2027-2029년 컴퓨터활용능력 출제기준」 2급 필기 범위를 20강으로 정리한 웹 강의.

- `index.html` : 강의 앱 (홈, 20강, 실전 문제 296개, 40문항 모의고사, 오답노트)
- `data/d1.js` ~ `data/d7.js` : 강의 내용과 문제
- `api/tts.js` : (선택) Vercel 같은 서버에 올릴 때 쓰는 음성 함수. GitHub Pages에서는 안 쓰임

## GitHub Pages로 열기

저장소 Settings → Pages → Build and deployment → Source: **Deploy from a branch** → Branch: **main** / **(root)** → Save.
1~2분 뒤 `https://korean222-alt.github.io/comhwal2/` 에서 열림.

## 제미나이 음성

사이트 하단 플레이어의 **음성 설정** → Google AI Studio API 키 입력 → 저장하고 들어보기.
키는 그 브라우저(localStorage)에만 저장되고 Google API로만 전송됨. 키가 없으면 기기 기본 음성으로 읽음.
한 번 생성한 음성은 브라우저에 캐시돼서 같은 대사는 다시 요청하지 않음.
