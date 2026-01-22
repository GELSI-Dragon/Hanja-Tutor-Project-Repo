# Tauri 데스크톱 앱 빌드 가이드

한자 교육 튜터링 프로그램을 Tauri를 사용하여 데스크톱 앱으로 빌드하는 방법입니다.

## 사전 준비

### 1. Rust 설치 (최초 1회만)

Tauri는 Rust를 사용하므로 먼저 Rust를 설치해야 합니다.

**Windows:**
1. https://rustup.rs/ 접속
2. 다운로드한 `rustup-init.exe` 실행
3. 설치 과정에서 기본 옵션 선택 (Enter 키 연타)

**설치 확인:**
```bash
rustc --version
cargo --version
```

### 2. Visual Studio Build Tools 설치 (Windows)

Windows에서 Tauri를 빌드하려면 Visual Studio Build Tools가 필요합니다.

1. https://visualstudio.microsoft.com/downloads/ 접속
2. "Build Tools for Visual Studio" 다운로드
3. 설치 시 "C++ build tools" 워크로드 선택

**또는 간단한 방법:**
```powershell
# Chocolatey 사용 시
choco install visualstudio2022buildtools --package-parameters "--add Microsoft.VisualStudio.Workload.VCTools"
```

## 설치 및 빌드

### 1. 프로젝트 의존성 설치

```bash
npm install
```

### 2. Tauri CLI 설치 (자동)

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

### 4. 프로덕션 빌드 (EXE 생성)

```bash
npm run tauri:build
```

또는 Windows 전용 빌드:

```bash
npm run tauri:build:windows
```

이 명령어는:
- Next.js 정적 빌드를 실행합니다
- Tauri 번들을 생성합니다
- 설치 가능한 EXE 파일을 생성합니다

## 빌드 결과물

빌드가 완료되면 다음 파일들이 생성됩니다:

```
src-tauri/target/release/
├── hanja-tutor.exe           # 단일 실행 파일
└── bundle/
    └── msi/
        └── hanja-tutor_1.0.0_x64_en-US.msi  # Windows 설치 파일
```

## 배포

### 방법 1: EXE 파일만 배포

`src-tauri/target/release/hanja-tutor.exe` 파일을 직접 배포합니다.
- 장점: 간단함, 더블클릭으로 실행
- 단점: 설치 경로가 명확하지 않음

### 방법 2: MSI 설치 파일 배포 (권장)

`src-tauri/target/release/bundle/msi/hanja-tutor_1.0.0_x64_en-US.msi` 파일을 배포합니다.
- 장점: 표준 설치 경로, 시작 메뉴에 등록
- 단점: 설치 과정 필요

## 주요 특징

### Tauri의 장점

1. **작은 파일 크기**: Electron보다 훨씬 작음 (약 3-5MB)
2. **빠른 실행**: 시스템 WebView 사용으로 빠른 시작
3. **낮은 리소스 사용**: 메모리 사용량이 적음
4. **보안**: 백신 오탐 가능성 낮음
5. **네이티브 느낌**: OS 앱처럼 보이고 동작

### 교육용 배포에 적합한 이유

- 인터넷 없이 작동
- USB로 복사하여 배포 가능
- 관리자 권한 불필요 (대부분의 경우)
- 설치 파일 크기가 작아 배포 용이
- Windows 보안 경고 최소화

## 문제 해결

### Rust 설치 오류

```bash
# Rust 재설치
rustup self uninstall
# 그 다음 https://rustup.rs/ 에서 다시 설치
```

### 빌드 오류 (Visual Studio Build Tools)

Visual Studio Build Tools가 설치되지 않은 경우:
1. https://visualstudio.microsoft.com/downloads/ 접속
2. "Build Tools for Visual Studio" 다운로드 및 설치
3. 설치 시 "C++ build tools" 워크로드 선택 필수

### Next.js 빌드 오류

정적 빌드가 실패하는 경우:
- `next.config.js`의 `output: 'export'` 확인
- 서버 사이드 기능 사용 여부 확인 (없어야 함)

## 개발 팁

### 개발 중 변경사항 반영

1. Next.js 코드 변경 → 자동 새로고침
2. Rust 코드 변경 → Tauri 재시작 필요

### 빌드 크기 최적화

```bash
# 릴리스 빌드 (최적화됨)
cargo build --release
```

## 참고 자료

- [Tauri 공식 문서](https://tauri.app/)
- [Tauri 가이드](https://tauri.app/v1/guides/)
- [Next.js 정적 내보내기](https://nextjs.org/docs/app/building-your-application/deploying/static-exports)
