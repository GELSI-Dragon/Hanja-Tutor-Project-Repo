# 한자 교육 튜터링 프로그램 빌드 가이드

## pkg를 사용한 실행 파일 생성

이 가이드에서는 Next.js 애플리케이션을 Windows 실행 파일(.exe)로 빌드하는 방법을 설명합니다.

## 1. 필수 패키지 설치

먼저 필요한 패키지들을 설치합니다:

```bash
npm install open pkg --save-dev
```

## 2. Next.js 프로덕션 빌드

프로덕션 빌드를 수행합니다:

```bash
npm run build
```

## 3. 실행 파일 생성

Windows용 실행 파일을 생성합니다:

```bash
npm run pkg:build
```

또는 직접 pkg 명령어를 실행:

```bash
pkg . --targets node18-win-x64 --output hanja-tutor.exe
```

## 4. 실행 파일 테스트

생성된 `hanja-tutor.exe` 파일을 실행합니다:

1. `hanja-tutor.exe`를 더블클릭하여 실행
2. 검은색 터미널 창이 열리고 서버가 시작됩니다
3. 2초 후 자동으로 기본 브라우저가 열리고 `http://localhost:3000`에 접속됩니다
4. 프로그램을 종료하려면 터미널 창을 닫거나 Ctrl+C를 누르세요

## 5. 배포 파일 준비

실행 파일만으로는 정적 자산(이미지, CSS 등)이 없어 실행이 안 될 수 있습니다. 배포용 파일을 준비합니다:

### Linux/WSL/Docker에서 (권장):
```bash
npm run dist
```

### Windows에서:
```bash
npm run dist:windows
```

또는 직접 bash 스크립트 실행:
```bash
chmod +x ./prepare-dist.sh
bash ./prepare-dist.sh
```

이 명령어는 자동으로:
- `HanjaTutor_v1` 폴더를 생성
- 필요한 파일들을 복사 (exe, public, .next/static, data)
- `hanja-tutor.zip` 파일을 생성

## 6. 배포

생성된 `hanja-tutor.zip` 파일을 다른 컴퓨터에 배포합니다:

1. `hanja-tutor.zip` 파일을 전달
2. 받은 사람이 ZIP 파일의 압축을 해제
3. 압축 해제된 폴더에서 `hanja-tutor.exe` 파일을 실행
4. 자동으로 브라우저가 열리고 프로그램이 사용 가능

**중요**: exe 파일만 보내지 말고, ZIP 파일 전체를 보내세요!

## 주의사항

- 실행 파일은 약 100MB 이상의 크기일 수 있습니다 (Node.js 런타임 포함)
- 첫 실행 시 Windows Defender가 경고를 표시할 수 있습니다 (무시하거나 예외 추가)
- 포트 3000이 이미 사용 중이면 다른 포트를 사용할 수 있습니다

## 문제 해결

### 브라우저가 자동으로 열리지 않는 경우
- 터미널 창에 표시된 URL을 브라우저에 직접 입력하세요 (예: http://localhost:3000)

### 포트 충돌 오류
- 다른 프로그램이 포트 3000을 사용 중일 수 있습니다
- 해당 프로그램을 종료하거나 PORT 환경 변수를 변경하세요

### 실행 파일이 작동하지 않는 경우
- Node.js 18 버전이 필요할 수 있습니다
- 관리자 권한으로 실행해보세요
