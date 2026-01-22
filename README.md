# 한자 교육 튜터링 SaaS

한국어문회 준4급 배정한자 750자 교육 튜터링 SaaS 플랫폼

## 기능

- 750개 한자 학습 시스템
- 개인별 학습 진행 상황 추적
- 퀴즈 및 테스트 기능
- 학습 통계 및 대시보드
- 반복 학습 시스템

## 시작하기

### 1. 프로젝트 디렉토리로 이동
```bash
cd hanja-tutor
```

### 2. 의존성 패키지 설치
```bash
npm install
```

### 3. 개발 서버 실행
```bash
npm run dev
```

### 4. 브라우저에서 접속
브라우저를 열고 다음 주소로 접속하세요:
```
http://localhost:3000
```

## 실행 방법 (상세)

### Windows PowerShell에서 실행:
```powershell
# 1. 프로젝트 디렉토리로 이동
cd hanja-tutor

# 2. 패키지 설치 (처음 한 번만)
npm install

# 3. 개발 서버 시작
npm run dev
```

### 실행 후:
- 터미널에 "Ready" 메시지가 나타나면 성공입니다
- 브라우저에서 `http://localhost:3000` 접속
- 코드를 수정하면 자동으로 새로고침됩니다

### 서버 중지:
터미널에서 `Ctrl + C`를 누르면 서버가 중지됩니다.

## 프로덕션 빌드

```bash
# 프로덕션 빌드 생성
npm run build

# 프로덕션 서버 실행
npm start
```

## 기술 스택

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Zustand (상태 관리)
- Framer Motion (애니메이션)
