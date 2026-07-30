## 1. 问题描述 

 在这个代码逻辑中，点击按钮，需要先校验是否具有计费鉴权，有的话才能显示上传文件的弹窗，没有就不弹出，但是现在在safari浏览器中，点击了按钮之后，有计费鉴权也没有弹出上传文件的弹窗  

## 2. 原代码：

```vue
<script lang="ts" setup>
  const handleBeforeOpen = async (e: MouseEvent) => {
    e.preventDefault() 
    e.stopPropagation() 
    try { 
      // 计费鉴权 await checkModuleAccess(BizSourceEnum.Review) 
      // 鉴权通过后，手动触发 el-upload 内部的 file input
      await nextTick() const input = uploaderRef.value?.$el.querySelector('input[type="file"]') as HTMLInputElement 
      input?.click() 
    } catch (error) { 
      console.warn('计费鉴权失败:', error) 
    } 
  }
</script>

<template>
  <el-upload
    ref="uploaderRef"
    v-loading="loading"
    action="#"
    :auto-upload="false"
    :show-file-list="false"
    :accept="acceptFileType"
    :on-change="onChange"
    >
    <div @click="handleBeforeOpen">
      <slot></slot>
    </div>
  </el-upload>
</template>
```

## 3. 问题根因分析

在 Safari（尤其是 macOS / iOS）中，浏览器出于安全考虑，**要求文件选择框（`<input type="file">`）的触发必须源自用户的“直接同步交互事件”**。

也就是说：

- ✅ 允许：直接点击触发 `input.click()`
- ❌ 禁止：`await` / `Promise` / `setTimeout` 等**异步调用链中再触发 `input.click()`**

------

### 3.1. ⚠️ 在你的逻辑中发生了什么：

```typescript
const handleBeforeOpen = async (e: MouseEvent) => {
  e.preventDefault()
  e.stopPropagation()

  // ❌ 这里是异步等待（Promise）
  await checkModuleAccess(BizSourceEnum.Review)

  // ❌ 这里又异步等待 nextTick()
  await nextTick()

  const input = uploaderRef.value?.$el.querySelector('input[type="file"]')
  input?.click() // ← Safari 拦截此调用（不认为是“用户点击触发”）
}
```

在 Safari 看来，这个 `input.click()` 并不是“用户直接点击触发”，而是“程序异步触发”，所以出于隐私保护直接忽略。

------

## 4. 浏览器行为差异

| 浏览器                   | 异步 `click()` 是否被允许触发文件选择框 |
| ------------------------ | --------------------------------------- |
| Chrome / Edge / Firefox  | ✅ 一般允许（较宽松）                    |
| **Safari (macOS / iOS)** | ❌ 严格禁止异步触发                      |

------

## 5. 解决方案

### 5.1. ✅ **方案一：分离同步交互与异步鉴权**

核心思想：

用户点击时 **立即记录“点击意图”**，
鉴权通过后在同步上下文中**再次等待一次“确认点击”**（或在事件回调链中立即触发）。

你可以通过「两阶段触发」来解决：

```typescript
let allowOpen = false

const handleBeforeOpen = async (e: MouseEvent) => {
  e.preventDefault()
  e.stopPropagation()

  try {
    // 先做同步标记，表示用户点击过
    allowOpen = true

    // 异步鉴权
    const pass = await checkModuleAccess(BizSourceEnum.Review)
    if (!pass) {
      allowOpen = false
      return
    }

    // Safari 不允许异步触发 click，这里通过「同步用户点击意图」+「再点击确认」规避
    requestAnimationFrame(() => {
      if (allowOpen) {
        const input = uploaderRef.value?.$el.querySelector('input[type="file"]') as HTMLInputElement
        input?.click()
        allowOpen = false
      }
    })
  } catch (error) {
    allowOpen = false
    console.warn('计费鉴权失败:', error)
  }
}
```

✅ **核心点：**

- 通过 `requestAnimationFrame` 在同一渲染帧内触发；
- 保留“用户交互意图”；
- Safari 会认为这是在同一交互上下文中执行，允许弹出文件选择框。