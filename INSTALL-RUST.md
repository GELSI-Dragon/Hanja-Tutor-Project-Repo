# Rust 설치 가이드 (Windows)

Tauri를 사용하기 위해 Rust를 설치하는 방법입니다.

## 🚀 설치 방법

### 방법 1: 공식 설치 도구 사용 (권장)

**Windows:**

1. **https://rustup.rs/** 접속
2. `rustup-init.exe` 다운로드
3. 다운로드한 파일 실행
4. 설치 과정에서 기본 옵션 선택 (Enter 키 연타)

**자동 설치 스크립트:**
```powershell
# PowerShell에서 실행
Invoke-WebRequest -Uri https://win.rustup.rs/x86_64 -OutFile rustup-init.exe
.\rustup-init.exe
```

### 방법 2: Chocolatey 사용 (선택사항)

Chocolatey가 설치되어 있는 경우:

```powershell
choco install rust
```

### 설치 확인

설치가 완료되면 **새로운 PowerShell 창을 열고** 다음 명령어로 확인:

```bash
rustc --version
cargo --version
```

## 📋 Visual Studio Build Tools 설치 (필수)

Tauri를 빌드하려면 Visual Studio Build Tools가 필요합니다.

### 설치 방법

1. **https://visualstudio.microsoft.com/downloads/** 접속
2. "Build Tools for Visual Studio" 다운로드 (약 2-3GB)
3. 설치 프로그램 실행
4. **"Desktop development with C++"** 워크로드 선택 (필수!)
   - 또는 **"C++ build tools"** 워크로드 선택

### 빠른 확인

설치 확인:
```powershell
# Visual Studio Build Tools 확인
& "C:\Program Files (x86)\Microsoft Visual Studio\Installer\vswhere.exe" -products * -requires Microsoft.VisualStudio.Component.VC.Tools.x86.x64
```

## ⚙️ 환경 변수 설정

Rust 설치 후 새로운 터미널을 열면 자동으로 환경 변수가 설정됩니다.

**확인 방법:**
```powershell
$env:PATH -split ';' | Select-String -Pattern 'cargo|rust'
```

## 🔧 문제 해결

### Rust 설치 실패

**해결:**
```powershell
# 기존 Rust 제거 후 재설치
rustup self uninstall
# 그 다음 https://rustup.rs/ 에서 다시 설치
```

### "link.exe not found" 에러

**원인:** Visual Studio Build Tools가 설치되지 않음

**해결:**
1. Visual Studio Build Tools 다운로드 및 설치
2. **"Desktop development with C++"** 워크로드 필수 선택
3. 설치 후 터미널 재시작

### "error: linker `link.exe` not found"

**해결:**
Visual Studio Build Tools를 설치한 후:
```powershell
# 개발자 PowerShell 실행 (시작 메뉴에서 "Developer PowerShell for VS" 검색)
# 또는 Visual Studio Build Tools 설치 디렉토리에서 vcvars64.bat 실행
```

## ✅ 설치 완료 확인

다음 명령어들이 모두 정상적으로 작동하면 설치 완료:

```bash
rustc --version      # Rust 컴파일러 버전 출력
cargo --version      # Cargo 패키지 매니저 버전 출력
cargo --help         # Cargo 도움말 출력
```

## 📚 다음 단계

Rust 설치가 완료되면:

```bash
# Tauri 개발 모드 실행
npm run tauri:dev

# 또는 프로덕션 빌드
npm run tauri:build:windows
```

## 🔗 참고 자료

- [Rust 공식 설치 가이드](https://www.rust-lang.org/tools/install)
- [Visual Studio Build Tools](https://visualstudio.microsoft.com/downloads/#build-tools-for-visual-studio-2022)
- [Tauri 설치 가이드](https://tauri.app/v1/guides/getting-started/prerequisites)
