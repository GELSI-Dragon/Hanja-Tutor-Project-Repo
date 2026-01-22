# out 폴더 확인 가이드

Tauri 빌드 전에 Next.js 빌드가 완료되었는지 확인하세요.

## 1. Next.js 빌드 실행

```bash
npm run build
```

이 명령어가 성공하면 프로젝트 루트에 `out` 폴더가 생성됩니다.

## 2. out 폴더 확인

빌드 후 다음 파일들이 있어야 합니다:

```
out/
├── index.html
├── _next/
│   └── static/
└── ... (기타 정적 파일들)
```

**확인 방법:**
```powershell
# PowerShell에서
Test-Path "out"
Test-Path "out\index.html"

# 또는 직접 확인
dir out
```

## 3. tauri.conf.json 경로 확인

`src-tauri/tauri.conf.json`의 `distDir` 설정:
- `"distDir": "../out"` (src-tauri 폴더 기준으로 한 단계 위의 out 폴더)
- 이 경로가 정확해야 Tauri가 빌드 결과물을 찾을 수 있습니다

## 문제 해결

### out 폴더가 없는 경우

1. **Next.js 빌드 실행:**
   ```bash
   npm run build
   ```

2. **빌드 로그 확인:**
   - "✓ Generating static pages" 메시지 확인
   - "Export successful" 또는 유사한 메시지 확인

3. **에러 확인:**
   - 빌드 중 에러가 있다면 먼저 해결

### Tauri가 out 폴더를 찾지 못하는 경우

1. **상대 경로 확인:**
   - `src-tauri/tauri.conf.json`에서 `distDir`이 `"../out"`인지 확인
   - `src-tauri` 폴더에서 한 단계 위로 가면 프로젝트 루트
   - 프로젝트 루트에 `out` 폴더가 있어야 함

2. **절대 경로 시도 (임시):**
   - 상대 경로가 안 되면 절대 경로로 테스트
   - 예: `"distDir": "C:\\hanja-tutor\\out"` (Windows)
   - **주의**: 절대 경로는 배포 시 문제가 될 수 있으므로 상대 경로 권장

3. **파일 인코딩 확인:**
   - `tauri.conf.json` 파일이 UTF-8로 저장되었는지 확인
   - JSON 형식이 올바른지 확인 (따옴표 중복 등)

## 다음 단계

out 폴더가 확인되면:

```bash
npm run tauri:build:windows
```

이제 Tauri 빌드가 정상적으로 진행됩니다!
