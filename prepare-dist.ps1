# 환경 변수 설정
$distFolder = "HanjaTutor_v1"
$zipName = "hanja-tutor.zip"
$exeFile = "hanja-tutor.exe"

Write-Host ">>> [1/5] 이전 빌드 파일 정리 중..." -ForegroundColor Cyan
if (Test-Path $distFolder) { Remove-Item -Recurse -Force $distFolder }
if (Test-Path $zipName) { Remove-Item -Force $zipName }

Write-Host ">>> [2/5] 배포 폴더 구조 생성 중..." -ForegroundColor Cyan
New-Item -ItemType Directory -Path $distFolder
New-Item -ItemType Directory -Path "$distFolder\.next"

Write-Host ">>> [3/5] 필수 파일 복사 중..." -ForegroundColor Cyan
if (Test-Path $exeFile) { Copy-Item $exeFile -Destination "$distFolder\" }
if (Test-Path ".next\static") { Copy-Item -Recurse ".next\static" -Destination "$distFolder\.next\" }
if (Test-Path "public") { Copy-Item -Recurse "public" -Destination "$distFolder\" }
if (Test-Path "data") { Copy-Item -Recurse "data" -Destination "$distFolder\" }

Write-Host ">>> [4/5] 안내문(README.txt) 생성 중..." -ForegroundColor Cyan
$readmeContent = @"
한자 튜터 실행 방법
1. ZIP 파일의 압축을 해제합니다.
2. $exeFile 파일을 실행합니다.
3. 브라우저가 자동으로 열립니다 (http://localhost:3000).
"@
$readmeContent | Out-File -FilePath "$distFolder\README.txt" -Encoding utf8

Write-Host ">>> [5/5] 배포용 ZIP 압축 중..." -ForegroundColor Cyan
Compress-Archive -Path "$distFolder\*" -DestinationPath $zipName -Force

Write-Host "`n>>> 모든 작업 완료! hanja-tutor.zip 파일을 확인하세요." -ForegroundColor Green