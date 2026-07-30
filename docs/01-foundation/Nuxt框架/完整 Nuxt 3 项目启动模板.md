## 1️⃣ 项目整体结构（推荐最终形态）

```csharp
nuxt-app/
    ├─ app/                         # 应用启动与全局编排
│  ├─ bootstrap.client.ts       # 客户端启动逻辑
│  ├─ bootstrap.server.ts       # 服务端启动逻辑
│  ├─ plugins.ts                # 插件集中注册
│  └─ permission.ts             # 权限初始化
│
├─ assets/                      # 静态资源
├─ components/                  # 全局通用组件
├─ composables/                 # 通用 hooks
├─ layouts/                     # 布局
├─ pages/                       # 页面（轻逻辑）
│
├─ modules/                     # 业务模块（核心）
│  ├─ user/
    │  │  ├─ pages/
    │  │  ├─ components/
    │  │  ├─ service.ts
│  │  └─ store.ts
│  └─ xxx/
    │
├─ services/                    # 前端基础设施层
│  ├─ http.ts                   # 请求统一出口
│  ├─ error.ts                  # 错误归一化
│  └─ api/                      # 前端 API 抽象
│     ├─ user.ts
│     ├─ auth.ts
│     └─ ai.ts
│
├─ server/                      # BFF（Nuxt Nitro）
│  ├─ api/
    │  │  ├─ user.get.ts
│  │  ├─ auth.post.ts
│  │  └─ ai.post.ts
│  └─ utils/
    │
├─ stores/                      # Pinia 全局状态
├─ utils/                       # 工具函数
├─ middleware/                  # 路由中间件
├─ plugins/                     # Nuxt 插件
│
├─ app.vue
├─ nuxt.config.ts
├─ .env.development
├─ .env.production
├─ tsconfig.json
├─ eslint.config.js
└─ README.md
```

------

## 2️⃣ 核心设计原则（非常重要）

### 原则一：**pages 只负责“路由 + 组合”**

- 不直接写接口
- 不写复杂业务逻辑
- 业务逻辑下沉到 `modules`

👉 页面越“瘦”，系统越稳。

------

### 原则二：**modules = 领域边界**

- 一个模块 = 一个业务域
- 模块内自闭环：

- 页面
- 状态
- service

👉 这是你从“写页面”进阶为“系统工程师”的关键一步。

------

### 原则三：**services 是前端的“基础设施层”**

- 所有接口统一出口
- 所有错误统一处理
- 页面永远不关心 URL / Header / Token

👉 前端也要有“架构分层”。

------

## 3️⃣ nuxt.config.ts（工程级思路）

```typescript
export default defineNuxtConfig({
  runtimeConfig: {
    apiSecret: process.env.NUXT_API_SECRET,

    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE,
      aiBase: process.env.NUXT_PUBLIC_AI_BASE
    }
  },

  imports: {
    dirs: ['composables', 'stores']
  },

  modules: ['@pinia/nuxt'],

  devtools: { enabled: true }
})
```

**你要理解的是：**

- 所有环境差异 → runtimeConfig
- 前端永远不判断环境
- 配置 > 代码