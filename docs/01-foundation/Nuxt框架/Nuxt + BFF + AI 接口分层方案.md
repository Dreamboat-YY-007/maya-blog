这部分是**系统性工程能力的核心**。

------

## 1️⃣ 整体架构图（逻辑视角）

```css
[ 页面 / 组件 ]
↓
[ 前端 API 抽象（services/api） ]
↓
[ BFF（server/api） ]
↓
[ 后端系统 / AI 模型 ]
```

**关键点：**

- 前端 ≠ 直接调后端
- BFF 是系统“缓冲层 & 编排层”

------

## 2️⃣ 各层职责边界（一定要记住）

### 🟦 前端（Browser / SSR）

**只做三件事：**

- UI 渲染
- 用户交互
- 状态管理

❌ 不关心：

- Token 细节
- AI Prompt 安全
- 多接口编排

------

### 🟩 BFF（Nuxt server/api）

**这是你作为系统工程师的主战场**

负责：

- 权限校验
- 接口聚合
- AI Prompt 保护
- 请求裁剪 / 转换

👉 **BFF 是“前端架构能力的体现”**

------

### 🟨 AI / 后端服务

- 专注业务
- 不感知前端复杂性

------

## 3️⃣ 前端接口抽象（示例）

### `services/api/user.ts`

```typescript
export function getUserInfo() {
  return useFetch('/api/user')
}
```

**关键：**

- 前端只知道 `/api/user`
- 不知道真实后端地址

------

### `services/api/ai.ts`

```typescript
export function generateForm(prompt: string) {
  return useFetch('/api/ai', {
    method: 'POST',
    body: { prompt }
  })
}
```

------

## 4️⃣ BFF 层设计（Nuxt Nitro）

### `server/api/ai.post.ts`

```typescript
export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  // 1. 权限校验
  // 2. Prompt 清洗
  // 3. 调用 AI 服务
  // 4. 结果裁剪

  return result
})
```

**这里你可以做的事（系统级）：**

- 限流
- Prompt 模板
- 模型切换
- 失败兜底

👉 **这一步，直接拉开你和普通前端的差距**

------

## 5️⃣ AI 接口分层最佳实践

### ❌ 错误方式

- 前端直接调用 OpenAI
- API Key 暴露
- Prompt 混乱

------

### ✅ 正确方式

```markdown
前端
  → BFF（Prompt 模板 + 权限）
    → AI 服务
```

你未来可以做到：

- 同一前端，切换不同模型
- Prompt 统一管理
- AI 行为可控、可回溯