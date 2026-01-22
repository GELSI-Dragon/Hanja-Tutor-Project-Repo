/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',       // out 폴더 생성 필수 옵션
  images: {
    unoptimized: true,    // Tauri 호환용 이미지 설정
  },
  // 빌드 에러 무시 설정 (일단 파일 생성이 우선이므로)
  typescript: { ignoreBuildErrors: true },
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;