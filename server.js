const { createServer } = require('http')
const { parse } = require('url')
const path = require('path')
const fs = require('fs')
const next = require('next')
const open = require('open')

// pkg 환경 감지 (실행 파일로 패키징된 경우)
const isPkg = typeof process.pkg !== 'undefined'

// 실행 파일 위치 결정
// pkg 환경에서는 실행 파일이 있는 디렉토리 사용
// 일반 환경에서는 현재 파일(__dirname) 기준 사용
const appDir = isPkg 
  ? path.dirname(process.execPath) // 실행 파일이 있는 디렉토리 (배포 환경)
  : __dirname // 개발 환경

// 개발 모드 확인 (pkg로 빌드된 경우 항상 production)
const isDev = process.env.NODE_ENV !== 'production' && !isPkg
const hostname = process.env.HOSTNAME || 'localhost'
const port = parseInt(process.env.PORT || '3000', 10)

// Next.js 앱 초기화
// pkg 환경에서는 hostname과 port를 전달하지 않음 (Invalid host defined options 에러 방지)
// dir만 명시하여 경로 문제 해결
const nextOptions = isPkg 
  ? {
      dev: isDev,
      dir: appDir,
      // pkg 환경에서는 hostname/port를 제외 (서버 시작 시 별도로 listen)
    }
  : {
      dev: isDev,
      hostname,
      port,
      dir: appDir,
    }

const app = next(nextOptions)

const handle = app.getRequestHandler()

app.prepare().then(() => {
  const server = createServer(async (req, res) => {
    try {
      const parsedUrl = parse(req.url, true)
      await handle(req, res, parsedUrl)
    } catch (err) {
      console.error('Error occurred handling', req.url, err)
      res.statusCode = 500
      res.end('internal server error')
    }
  })

  server.once('error', (err) => {
    console.error('서버 시작 오류:', err)
    if (err.code === 'EADDRINUSE') {
      console.error(`포트 ${port}가 이미 사용 중입니다.`)
      console.error('다른 포트를 사용하려면 PORT 환경 변수를 설정하세요.')
    }
    process.exit(1)
  })

  server.listen(port, () => {
    const url = `http://${hostname}:${port}`
    console.log(`=================================`)
    console.log(`> 한자 교육 튜터링 프로그램`)
    console.log(`> 서버 주소: ${url}`)
    console.log(`> 브라우저를 자동으로 엽니다...`)
    console.log(`=================================`)
    console.log(`> 프로그램을 종료하려면 이 창을 닫거나 Ctrl+C를 누르세요.`)
    
    // 자동으로 브라우저 열기 (서버 시작 후 약간의 지연)
    setTimeout(async () => {
      try {
        await open(url)
        console.log(`> 브라우저가 열렸습니다!`)
      } catch (error) {
        console.error('브라우저 실행 중 오류 발생:', error.message)
        console.log(`> 브라우저에서 ${url} 을(를) 직접 열어주세요.`)
      }
    }, 2000) // 2초 후 브라우저 열기 (서버 시작 안정화 시간)
  })
}).catch((err) => {
  console.error('Next.js 준비 중 오류:', err)
  process.exit(1)
})
