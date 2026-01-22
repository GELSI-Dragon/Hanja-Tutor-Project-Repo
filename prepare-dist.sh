#!/bin/bash
# 배포용 파일 준비 스크립트 (Linux/WSL/Docker)
# 이 스크립트는 빌드 후 배포용 파일을 준비합니다.

set -e  # 오류 발생 시 스크립트 중단

echo "========================================="
echo "한자 교육 튜터링 프로그램 배포 파일 준비"
echo "========================================="

# 1. 빌드 확인
echo ""
echo "[1/5] 빌드 파일 확인 중..."

if [ ! -d ".next" ]; then
    echo "[오류] .next 폴더가 없습니다. 먼저 'npm run build'를 실행하세요." >&2
    exit 1
fi

if [ ! -f "hanja-tutor.exe" ]; then
    echo "[오류] hanja-tutor.exe 파일이 없습니다. 먼저 'npm run pkg:build'를 실행하세요." >&2
    exit 1
fi

echo "[1/5] 빌드 파일 확인 완료 ✓"

# 2. 배포 폴더 생성
echo ""
echo "[2/5] 배포 폴더 준비 중..."

DIST_FOLDER="HanjaTutor_v1"
if [ -d "$DIST_FOLDER" ]; then
    echo "  - 기존 배포 폴더 삭제 중..."
    rm -rf "$DIST_FOLDER"
fi
mkdir -p "$DIST_FOLDER"
echo "[2/5] 배포 폴더 생성 완료: $DIST_FOLDER ✓"

# 3. 필수 파일 복사
echo ""
echo "[3/5] 필수 파일 복사 중..."

# exe 파일
if [ -f "hanja-tutor.exe" ]; then
    cp "hanja-tutor.exe" "$DIST_FOLDER/hanja-tutor.exe"
    echo "  ✓ hanja-tutor.exe 복사 완료"
else
    echo "  ✗ hanja-tutor.exe 파일을 찾을 수 없습니다."
    exit 1
fi

# public 폴더 (존재하는 경우)
if [ -d "public" ]; then
    cp -r "public" "$DIST_FOLDER/public"
    echo "  ✓ public 폴더 복사 완료"
else
    mkdir -p "$DIST_FOLDER/public"
    echo "  ✓ public 폴더 생성 (빈 폴더)"
fi

# .next/static 폴더
if [ -d ".next/static" ]; then
    mkdir -p "$DIST_FOLDER/.next"
    cp -r ".next/static" "$DIST_FOLDER/.next/static"
    echo "  ✓ .next/static 폴더 복사 완료"
else
    echo "  ⚠ 경고: .next/static 폴더가 없습니다. 빌드를 확인하세요."
fi

# data 폴더 (한자 데이터)
if [ -d "data" ]; then
    cp -r "data" "$DIST_FOLDER/data"
    echo "  ✓ data 폴더 복사 완료"
else
    echo "  ⚠ 경고: data 폴더가 없습니다."
fi

echo "[3/5] 파일 복사 완료 ✓"

# 4. README 파일 생성
echo ""
echo "[4/5] README 파일 생성 중..."

cat > "$DIST_FOLDER/README.txt" << 'EOF'
# 한자 교육 튜터링 프로그램

## 설치 방법

1. 이 ZIP 파일의 압축을 해제합니다
2. hanja-tutor.exe 파일을 실행합니다
3. 자동으로 브라우저가 열립니다 (http://localhost:3000)

## 사용 방법

- 프로그램 실행 시 자동으로 브라우저가 열립니다
- 프로그램을 종료하려면 터미널 창을 닫거나 Ctrl+C를 누르세요

## 문제 해결

### 브라우저가 자동으로 열리지 않는 경우
- 브라우저에서 http://localhost:3000 을 직접 입력하세요

### 포트 충돌 오류
- 다른 프로그램이 포트 3000을 사용 중일 수 있습니다
- 해당 프로그램을 종료하거나 컴퓨터를 재시작하세요

## 파일 구조

- hanja-tutor.exe : 실행 파일
- public/ : 정적 파일 (이미지 등)
- .next/static/ : Next.js 정적 파일
- data/ : 한자 데이터 파일
EOF

echo "[4/5] README 파일 생성 완료 ✓"

# 5. ZIP 파일 생성
echo ""
echo "[5/5] ZIP 파일 생성 중..."

ZIP_FILE="hanja-tutor.zip"
if [ -f "$ZIP_FILE" ]; then
    echo "  - 기존 ZIP 파일 삭제 중..."
    rm -f "$ZIP_FILE"
fi

# zip 명령어 확인
if ! command -v zip &> /dev/null; then
    echo "[오류] zip 명령어를 찾을 수 없습니다. 설치하세요: sudo apt-get install zip" >&2
    exit 1
fi

cd "$DIST_FOLDER"
zip -r "../$ZIP_FILE" . -q
cd ..

ZIP_SIZE=$(du -h "$ZIP_FILE" | cut -f1)
echo "[5/5] ZIP 파일 생성 완료 ✓"
echo "  - 파일명: $ZIP_FILE"
echo "  - 크기: $ZIP_SIZE"

echo ""
echo "========================================="
echo "배포 준비 완료!"
echo "========================================="
echo "생성된 파일: $ZIP_FILE ($ZIP_SIZE)"
echo ""
echo "이 파일을 다른 PC에 배포하세요."
echo ""
