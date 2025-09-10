# Hakutaku Verify - 验证码验证系统部署说明

## 项目信息

**项目名称：** Hakutaku Verify  
**版本：** 0.1.0  
**框架：** Next.js 15.2.4  

## 构建信息

✅ **构建成功** - Next.js 15.2.4
- 构建时间: 2025年
- 构建状态: 成功
- 类型检查: 已跳过
- 代码检查: 已跳过

## 路由信息

| 路由 | 类型 | 大小 | 首次加载JS |
|------|------|------|------------|
| `/` | 静态 | 556 B | 114 kB |
| `/login/attack` | 静态 | 482 B | 114 kB |
| `/_not-found` | 静态 | 975 B | 103 kB |

## 功能特性

### 1. 主页面 (`/`)
- 标准验证码验证
- 支持腾讯验证码服务
- 简洁的UI界面

### 2. 攻击检测页面 (`/login/attack`)
- 支持攻击检测模式 (`envfrom=diff-protect`)
- 自动解析URL参数
- 显示身份验证滑块ticket数据获取成功
- 支持以下参数：
  - `sig`: 签名参数（URL解码）
  - `_wv`: 版本参数
  - `_wwv`: 扩展版本参数
  - `uin`: 用户标识
  - `envfrom`: 环境来源

## 部署方式

### 1. 静态部署
```bash
# 构建静态文件
pnpm build

# 启动生产服务器
pnpm start
```

### 2. 服务器部署
```bash
# 安装依赖
pnpm install

# 构建项目
pnpm build

# 启动生产服务器
pnpm start
```

### 3. Docker部署
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 环境要求

- Node.js 18+
- pnpm 包管理器
- 现代浏览器支持

## 配置说明

### Next.js配置
- 图片优化: 已禁用 (`unoptimized: true`)
- TypeScript错误: 构建时忽略
- ESLint错误: 构建时忽略

### 中间件
- 支持 `/login/attack` 路径重写
- 自动处理URL参数传递

## 测试URL

### 攻击检测测试
```
http://localhost:3000/login/attack?envfrom=diff-protect&uin=123456789&sig=test_signature&_wv=3&_wwv=128
```

### 完整参数测试
```
http://localhost:3000/login/attack?_wv=3&_wwv=128&envfrom=diff-protect&uin=3811428704&sig=miVwgYn7U62AX78Jw55tjgbk2v85o6EE%2FDdLqJpNiuXe7PjbtixO3MYEsVDtILF32GJjDJUQBA9X5ICknsjH4y2n9RLOMEw8Vc1hnYfmf%2B0U9BT568ieuanb%2Fb6zbbnykZhQrfViUBI%2FRfr85F9fnH7skRHESFGAKJUFakjP2onMUJDeZmZQHHvZ53oeMYPBWDlKm3k4B1jvo2HOvjDnlY95veo9Ma6BLU70JKEir3Bv4jYlR812NIEPQ0rhkGCiKubXYfMVlxKXhasPFL%2FHmxruNb4W%2BMwFr2X%2FSbC%2BlJnfg%2B%2BUIlrkXcjCVqoqSngf
```

## 文件结构

```
.next/                    # 构建输出目录
├── server/              # 服务器端文件
├── static/              # 静态资源
└── cache/               # 缓存文件

app/                     # 应用源码
├── page.tsx            # 主页面
├── layout.tsx          # 布局组件
└── login/
    └── attack/
        └── page.tsx    # 攻击检测页面

components/              # 组件
├── captcha-verification.tsx
└── result-display.tsx

middleware.ts            # 中间件
next.config.mjs         # Next.js配置
```

## 注意事项

1. 确保服务器支持Node.js 18+
2. 生产环境建议配置HTTPS
3. 验证码服务需要网络连接
4. 建议配置CDN加速静态资源
5. 定期更新依赖包

## 性能优化

- 静态页面预渲染
- 代码分割和懒加载
- 图片优化（已禁用）
- 中间件缓存
- 构建时优化

构建完成，可以部署到生产环境！
