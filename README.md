# 중고등부용 기독교 MBTI 테스트

중고등부 학생들을 위한 기독교 테마 MBTI 성격 테스트 웹 애플리케이션입니다.

## 기능

- 📝 20개의 기독교 테마 질문 (각 MBTI 차원당 5개)
- ✅ A/B 선택지 시스템
- 📊 답변 비율 기반 MBTI 계산
- ✝️ 성경 인물과 연결된 결과 (IVF MBTI 페이지 연동)
- 📱 모바일 반응형 디자인

## 로컬 실행 방법

1. 저장소 클론 또는 다운로드

2. 의존성 설치:

```bash
npm install
```

3. 개발 서버 실행:

```bash
npm run dev
```

4. 브라우저에서 표시되는 주소(예: `http://localhost:5173`) 접속

## Vercel 배포 방법

1. GitHub에 코드 업로드
2. [Vercel](https://vercel.com) 접속 후 로그인
3. "Add New..." → "Project" 클릭
4. GitHub 저장소 연결 후 Import
5. Framework Preset이 Vite로 자동 감지되는지 확인
6. "Deploy" 클릭

또는 Vercel CLI 사용:

```bash
npm i -g vercel
vercel
```

## 파일 구조

```
samduckMbti/
├── src/
│   ├── components/      # Intro, Question, Result 컴포넌트
│   ├── data/
│   │   └── questions.js # MBTI 질문 데이터
│   ├── utils/
│   │   └── calculateMbti.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
├── index.html
├── package.json
├── vite.config.js
├── vercel.json          # Vercel 배포 설정
└── README.md
```

## MBTI 유형

16가지 MBTI 유형과 성경 인물이 연결되어 있습니다:

- ISTP, ISTJ, ISFP, ISFJ
- INTP, INTJ, INFP, INFJ
- ESTP, ESTJ, ESFP, ESFJ
- ENTP, ENTJ, ENFP, ENFJ

## 기술 스택

- React 18
- Vite
- CSS Modules

## 라이선스

이 프로젝트는 교회 및 기독교 단체에서 자유롭게 사용할 수 있습니다.
