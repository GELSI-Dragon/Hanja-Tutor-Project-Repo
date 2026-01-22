# 한자 교육 튜터링 SaaS

한국어문회 준4급 배정한자 750자 교육 튜터링 SaaS 플랫폼

This repositories is involved with hanja-tutor SaaS Project.

## 기능

- 750개 한자 학습 시스템 (8급 50자, 7급 150자, 준6급 225자, 준5급 400자, 준4급 750자)
- 개인별 학습 진행 상황 추적
- 퀴즈 및 테스트 기능
- 시험 모드 (훈음 입력 시험, 한자 쓰기 시험)
- 학습 통계 및 대시보드
- 반복 학습 시스템
- Tauri 기반 데스크톱 애플리케이션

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
# 프로덕션 빌드 생성 (정적 HTML)
npm run build

# Tauri 데스크톱 앱 빌드
npm run tauri:build:windows
```

## 기술 스택

- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- Zustand (상태 관리)
- Tauri (데스크톱 애플리케이션 프레임워크)
- Rust (Tauri 백엔드)

## 라이선스

Apache-2.0
