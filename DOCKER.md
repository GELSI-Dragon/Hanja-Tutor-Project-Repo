# Docker/WSL2 환경에서 빌드 및 배포 가이드

이 가이드는 Docker와 WSL2 환경에서 한자 교육 튜터링 프로그램을 빌드하고 배포하는 방법을 설명합니다.

## 사전 준비

### 1. Node.js 설치 확인

```bash
node --version  # v18 이상 권장
npm --version
```

### 2. 필수 패키지 설치

```bash
npm install
npm install open pkg --save-dev
```

## 빌드 및 배포 프로세스

### 전체 과정 (한 번에 실행)

```bash
# 1. 패키지 설치
npm install open pkg --save-dev

# 2. Next.js 프로덕션 빌드
npm run build

# 3. 실행 파일 생성
npm run pkg:build

# 4. 배포용 ZIP 파일 생성
npm run dist
```

### 단계별 설명

#### 1단계: Next.js 프로덕션 빌드

```bash
npm run build
```

이 명령어는:
- `.next/` 폴더에 프로덕션 빌드 파일 생성
- 최적화된 정적 파일 생성

#### 2단계: 실행 파일 생성 (pkg)

```bash
npm run pkg:build
```

이 명령어는:
- Next.js 빌드 후 자동 실행
- `hanja-tutor.exe` 파일 생성 (Windows 실행 파일)
- Node.js 런타임 포함

#### 3단계: 배포용 파일 준비

```bash
npm run dist
```

또는 직접 스크립트 실행:

```bash
chmod +x ./prepare-dist.sh
bash ./prepare-dist.sh
```

이 명령어는 자동으로:
- `HanjaTutor_v1` 폴더 생성
- 필요한 파일 복사:
  - `hanja-tutor.exe` (실행 파일)
  - `public/` (정적 파일)
  - `.next/static/` (Next.js 정적 파일)
  - `data/` (한자 데이터)
- `hanja-tutor.zip` 파일 생성

## 결과 파일

빌드가 완료되면 다음 파일들이 생성됩니다:

```
hanja-tutor/
├── hanja-tutor.exe      # 실행 파일
├── hanja-tutor.zip      # 배포용 ZIP 파일
└── HanjaTutor_v1/       # 배포용 폴더
    ├── hanja-tutor.exe
    ├── public/
    ├── .next/static/
    ├── data/
    └── README.txt
```

## 배포

생성된 `hanja-tutor.zip` 파일을 다른 PC에 배포합니다:

1. **전달**: `hanja-tutor.zip` 파일을 전달
2. **압축 해제**: 받는 사람이 ZIP 파일의 압축을 해제
3. **실행**: `hanja-tutor.exe` 파일을 실행
4. **자동 실행**: 자동으로 브라우저가 열림 (http://localhost:3000)

## Docker 컨테이너에서 빌드 (선택사항)

Docker 컨테이너 내에서 빌드하려면:

```bash
# Dockerfile이 있다면
docker build -t hanja-tutor .

# 또는 Node.js 이미지를 사용하여 일회성 빌드
docker run -it --rm \
  -v "$(pwd)":/app \
  -w /app \
  node:18 \
  bash -c "npm install && npm run build && npm run pkg:build && npm run dist"
```

## 문제 해결

### zip 명령어가 없는 경우

```bash
# Ubuntu/Debian
sudo apt-get update && sudo apt-get install -y zip

# Alpine
apk add --no-cache zip
```

### pkg 빌드 오류

```bash
# pkg 재설치
npm uninstall pkg
npm install pkg --save-dev

# 캐시 클리어 후 재빌드
rm -rf node_modules/.cache
npm run build
npm run pkg:build
```

### 권한 오류

```bash
# 스크립트 실행 권한 부여
chmod +x prepare-dist.sh

# 또는 npm 스크립트 사용
npm run dist
```

### 빌드 파일이 없는 경우

각 단계를 순서대로 실행하세요:

```bash
# 1. 빌드
npm run build

# 2. 실행 파일 생성
npm run pkg:build

# 3. 배포 파일 준비
npm run dist
```

## 확인

빌드 완료 후 확인:

```bash
# ZIP 파일 확인
ls -lh hanja-tutor.zip

# ZIP 내용 확인
unzip -l hanja-tutor.zip
```

## 성능 최적화

빌드 시간을 단축하려면:

```bash
# .next 캐시 유지
# 빌드 전에 .next 폴더가 있으면 재사용됩니다

# node_modules 캐시 활용
# Docker를 사용하는 경우 레이어 캐싱 활용
```

## 주의사항

- 실행 파일 크기는 약 100MB 이상일 수 있습니다 (Node.js 런타임 포함)
- ZIP 파일은 실행 파일 + 정적 파일로 더 클 수 있습니다
- Windows에서만 실행되는 `.exe` 파일이므로 Linux/Mac 사용자는 WINE이나 가상머신 필요
