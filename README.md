# Hakutaku Verify

一个支持攻击检测模式的验证码验证系统，基于 Next.js 15 构建。

## 功能特性

### 🔐 验证码验证
- 集成腾讯验证码服务
- 支持标准验证码验证
- 响应式UI设计

### 🛡️ 攻击检测模式
- 支持 `envfrom=diff-protect` 攻击检测
- 自动解析URL参数
- 身份验证滑块ticket数据获取
- 支持签名参数URL解码

### 📱 响应式设计
- 现代化UI界面
- 移动端适配
- 优雅的交互体验

## 快速开始

### 安装依赖
```bash
pnpm install
```

### 开发模式
```bash
pnpm dev
```

### 构建生产版本
```bash
pnpm build
```

### 启动生产服务器
```bash
pnpm start
```

## 使用说明

### 标准验证
访问 `http://localhost:3000` 进行标准验证码验证。

### 攻击检测验证
访问 `http://localhost:3000/login/attack` 进行攻击检测模式验证。

支持以下URL参数：
- `envfrom=diff-protect`: 启用攻击检测模式
- `uin`: 用户标识
- `sig`: 签名参数（自动URL解码）
- `_wv`: 版本参数
- `_wwv`: 扩展版本参数

### 示例URL
```
http://localhost:3000/login/attack?envfrom=diff-protect&uin=123456789&sig=test_signature&_wv=3&_wwv=128
```

## 技术栈

- **框架**: Next.js 15.2.4
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **UI组件**: Radix UI
- **图标**: Lucide React
- **包管理**: pnpm

## 项目结构

```
hakutaku-verify/
├── app/                    # 应用页面
│   ├── page.tsx           # 主页面
│   ├── layout.tsx         # 布局组件
│   └── login/
│       └── attack/
│           └── page.tsx   # 攻击检测页面
├── components/            # 组件
│   ├── captcha-verification.tsx
│   └── result-display.tsx
├── middleware.ts          # 中间件
├── next.config.mjs       # Next.js配置
└── package.json          # 项目配置
```

## 部署

详细部署说明请参考 [DEPLOYMENT.md](./DEPLOYMENT.md)

## 开发

### 环境要求
- Node.js 18+
- pnpm 包管理器

### 开发命令
```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 构建项目
pnpm build

# 启动生产服务器
pnpm start

# 代码检查
pnpm lint
```

## 许可证

MIT License

## 贡献

欢迎提交 Issue 和 Pull Request！

---

**Hakutaku Verify** - 安全可靠的验证码验证系统
