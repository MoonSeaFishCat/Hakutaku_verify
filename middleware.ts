import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl
  
  // 处理 /login/attack 路径
  if (pathname === '/login/attack') {
    // 检查是否有查询参数
    if (searchParams.toString()) {
      // 重定向到我们的攻击检测页面，保留所有参数
      const url = new URL('/login/attack', request.url)
      url.search = searchParams.toString()
      return NextResponse.rewrite(url)
    }
  }
  
  return NextResponse.next()
}

export const config = {
  matcher: [
    '/login/attack',
    '/login/attack/:path*'
  ]
}
