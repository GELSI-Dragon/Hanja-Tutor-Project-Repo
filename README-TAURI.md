# Tauri 데스크톱 앱 설치 및 빌드 가이드

이 프로젝트를 Tauri를 사용하여 데스크톱 앱으로 빌드하는 방법입니다.

## 📋 사전 준비

### 1. Rust 설치 (최초 1회만, 필수)

**Windows:**
1. https://rustup.rs/ 접속
2. `rustup-init.exe` 다운로드 및 실행
3. 설치 과정에서 기본 옵션 선택 (Enter 키 연타)

**설치 확인:**
```bash
rustc --version
cargo --version
```

### 2. Visual Studio Build Tools 설치 (Windows, 필수)

Windows에서 Tauri를 빌드하려면 Visual Studio Build Tools가 필요합니다.

**방법 1: 직접 설치**
1. https://visualstudio.microsoft.com/downloads/ 접속
2. "Build Tools for Visual Studio" 다운로드
3. 설치 시 **"C++ build tools"** 워크로드 선택 (필수!)

**방법 2: Chocolatey 사용 (선택사항)**
```powershell
choco install visualstudio2022buildtools --package-parameters "--add Microsoft.VisualStudio.Workload.VCTools"
```

## 🚀 설치 및 빌드

### 1. 프로젝트 의존성 설치

```bash
npm install
```

### 2. Tauri CLI 설치

```bash
npm install --save-dev @tauri-apps/cli
```

### 3. 개발 모드 실행

```bash
npm run tauri:dev
```

이 명령어는:
- Next.js 개발 서버를 시작합니다
- Tauri 개발 모드를 시작합니다
- 자동으로 데스크톱 앱 창이 열립니다

### 4. 프로덕션 빌드 (EXE 파일 생성)

**Windows용 빌드:**
```bash
npm run tauri:build:windows
```

**또는 모든 플랫폼용:**
```bash
npm run tauri:build
```

## 📦 빌드 결과물

빌드가 완료되면 다음 위치에 파일들이 생성됩니다:

```
src-tauri/target/release/
├── hanja-tutor.exe           # 단일 실행 파일 (약 3-5MB)
└── bundle/
    └── msi/
        └── hanja-tutor_1.0.0_x64_en-US.msi  # Windows 설치 파일
```

## 📤 배포 방법

### 방법 1: EXE 파일만 배포 (간단)

`src-tauri/target/release/hanja-tutor.exe` 파일을 직접 배포합니다.
- ✅ 간단함, 더블클릭으로 실행
- ✅ 설치 과정 불필요
- ⚠️ 시작 메뉴 등록 안 됨

### 방법 2: MSI 설치 파일 배포 (권장)

`src-tauri/target/release/bundle/msi/hanja-tutor_1.0.0_x64_en-US.msi` 파일을 배포합니다.
- ✅ 표준 설치 경로 사용
- ✅ 시작 메뉴에 등록
- ✅ 제거 프로그램에 등록
- ✅ 더 안정적인 배포

## 🎯 주요 특징

### Tauri의 장점

1. **작은 파일 크기**: Electron (100MB+) 대비 약 3-5MB
2. **빠른 실행**: 시스템 WebView 사용으로 즉시 시작
3. **낮은 메모리 사용**: 백그라운드 리소스 최소화
4. **보안**: 백신 오탐 가능성 낮음
5. **네이티브 느낌**: OS 앱처럼 자연스러운 동작

### 교육용 배포에 적합한 이유

- ✅ 인터넷 없이 작동
- ✅ USB로 복사하여 배포 가능
- ✅ 관리자 권한 불필요 (대부분의 경우)
- ✅ 설치 파일 크기가 작아 배포 용이
- ✅ Windows 보안 경고 최소화
- ✅ 학교 PC에서 안전하게 실행 가능

## 🔧 문제 해결

### Rust 설치 오류

```bash
# Rust 재설치
rustup self uninstall
# 그 다음 https://rustup.rs/ 에서 다시 설치
```

### 빌드 오류: "link.exe not found" 또는 Visual Studio 관련 에러

**해결:** Visual Studio Build Tools가 설치되지 않았거나 "C++ build tools" 워크로드가 없는 경우입니다.

1. https://visualstudio.microsoft.com/downloads/ 접속
2. "Build Tools for Visual Studio" 다운로드 및 설치
3. 설치 시 **"Desktop development with C++"** 또는 **"C++ build tools"** 워크로드 선택 필수

### Next.js 빌드 오류

정적 빌드가 실패하는 경우:
- `next.config.js`의 `output: 'export'` 확인
- 서버 사이드 기능 (API Routes, getServerSideProps 등) 사용 여부 확인 (없어야 함)

### Tauri 아이콘 생성

아이콘이 없으면 기본 아이콘이 사용됩니다. 아이콘을 생성하려면:

```bash
# 아이콘 PNG 파일이 있는 경우
npm run tauri icon <icon.png 경로>

# 예: public/icon.png 파일이 있는 경우
npm run tauri icon public/icon.png
```

## 📚 참고 자료

- [Tauri 공식 문서](https://tauri.app/)
- [Tauri v1 가이드](https://tauri.app/v1/guides/)
- [Next.js 정적 내보내기](https://nextjs.org/docs/app/building-your-application/deploying/static-exports)
- [Rust 설치 가이드](https://www.rust-lang.org/tools/install)

## 🎓 다음 단계

빌드가 성공하면:
1. `src-tauri/target/release/hanja-tutor.exe` 파일 확인
2. 다른 PC에서 테스트 실행
3. MSI 설치 파일로 배포 (선택사항)
4. 교육 현장에 배포

**교실 컴퓨터 바탕화면에 아이콘 하나 남기는 것. 그게 교육용 창조자의 승리다.** 🎯
