> [!IMPORTANT]
>
> ResizeBar：用于实现可调整大小的面板或区域分隔功能

# 1. 介绍

### 1.1. **核心功能**

#### 1、**宽度调整**

- 通过鼠标拖拽实现面板宽度的实时调整

- 支持初始化宽度（**`initialWidth`**）、最小宽度（**`minWidth`**）和动态最大宽度（**`maxWidth`**）的配置

- 宽度值通过 **`width`** ref 暴露，可供模板或其他逻辑使用

#### 2、**状态管理**

- **`isDragging`** 标记当前是否处于拖拽状态
- 拖拽时禁用文本选择（**`userSelect: none`**）并修改光标样式（**`col-resize`**）

#### 3、**持久化存储**

- 将调整后的宽度保存到 **`localStorage`**（通过 **`storageKey` **指定键名）
- 组件挂载时自动从本地存储恢复宽度

### 1.2. **实现细节**

#### 1、**事件处理**

- **`handleMouseDown`**
  启动拖拽，设置全局状态和样式
- **`handleMouseMove`**
  动态计算新宽度，并应用最小/最大宽度限制
- **`handleMouseUp`**
  结束拖拽，保存宽度到本地存储，恢复全局样式

#### 2、**生命周期**

- **`onMounted`**：初始化宽度 + 绑定全局事件
- **`onBeforeUnmount`**：清理事件监听

#### 3、**配置灵活性**

- **`maxWidth`**支持动态计算（如根据窗口宽度减去偏移量）
- 所有配置参数可通过 **`options`** 覆盖默认值

# 2. 源代码

1. 封装的组件 **ResizeBar.vue**

```vue
<template>
  <div class="resize-bar" @mousedown="onMouseDown">
    <slot></slot>
  </div>
</template>

<script>
  import { defineComponent } from '@vue/composition-api';

  export default defineComponent({
    name: 'ResizeBar',

    emits: ['mousedown'],

    setup(props, { emit }) {
      const onMouseDown = (e) => {
        emit('mousedown', e);
      };

      return {
        onMouseDown,
      };
    },
  });
</script>

<style lang="scss" scoped>
  .resize-bar {
    width: 6px;
    height: 100%;
    background-color: transparent;
    cursor: col-resize;
    transition: background-color 0.3s;

    &:hover,
    &:active {
      background-color: #e8e8e8;
    }
  }
</style>
```

1. 对应的 **composables/useResizeBar.js**

```javascript
// src/composables/useResizeBar.js
import { ref, onMounted, onBeforeUnmount } from '@vue/composition-api';

export function useResizeBar(options = {}) {
  // 默认配置和用户配置合并
  const {
    initialWidth = 300, // 初始宽度
    minWidth = 200, // 最小宽度
    // 最大宽度可以是一个函数，返回当前窗口的最大宽度
    maxWidth = () => window.innerWidth - 400, // 根据窗口宽度减去偏移量 400px
    storageKey = 'leftPaneWidth', // 本地存储的键名，用于保存宽度
  } = options;

  // 响应式状态
  const width = ref(initialWidth); // 存储当前宽度的响应式变量
  const isDragging = ref(false); // 是否处于拖拽状态

  // 鼠标按下事件处理（启动拖拽）
  const handleMouseDown = (e) => {
    isDragging.value = true;
    document.body.style.cursor = 'col-resize'; // 改变光标样式
    document.body.style.userSelect = 'none'; // 禁用文本选择
  };

  // 鼠标移动事件处理（动态计算新宽度，并应用最小/最大宽度限制）
  const handleMouseMove = (e) => {
    if (!isDragging.value) return;

    // 获取鼠标 X 坐标作为新宽度
    // e.clientX：获取鼠标相对于视口的水平位置
    let newWidth = e.clientX;

    // 限制最小最大宽度
    newWidth = Math.max(minWidth, newWidth); // 确保不小于最小宽度 minWidth
    newWidth = Math.min(typeof maxWidth === 'function' ? maxWidth() : maxWidth, newWidth); // 确保不大于最大宽度 maxWidth

    width.value = newWidth; // 更新响应式宽度值
  };

  // 鼠标松开事件处理（结束拖拽）
  const handleMouseUp = () => {
    if (isDragging.value) {
      // 保存宽度到本地存储
      localStorage.setItem(storageKey, width.value.toString());
    }
    // 恢复全局样式
    isDragging.value = false;
    document.body.style.cursor = '';
    document.body.style.userSelect = '';
  };

  // 组件挂载时
  onMounted(() => {
    // 从本地存储恢复宽度
    const savedWidth = localStorage.getItem(storageKey);
    if (savedWidth) {
      width.value = parseInt(savedWidth); // 覆盖初始值，如果存在的话
    }

    // 添加全局事件监听
    // 注意：事件绑定在 document 上确保拖拽不中断
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  });

  // 组件卸载时
  onBeforeUnmount(() => {
    // 移除全局事件监听，防止内存泄漏
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseup', handleMouseUp);
  });

  // 返回需要的状态和方法
  return {
    width, // 当前宽度(响应式变量)
    isDragging, // 拖拽状态(响应式变量)
    handleMouseDown, // 拖拽启动函数
  };
}
```

# 3. 项目中的引用实例

Iterms-Pro 应用体v1.5.0：审查规则库-审查清单详情

```vue
<template>
  <div class="page-wrap-box">
    <!-- ……其它代码 -->
    <div class="page-wrap">
      <LeftTree ref="refLeftTree" :style="{ width: `${width}px` }" />
      <ResizeBar @mousedown="handleMouseDown" />
      <RightContent ref="refContent" :style="{ width: `calc(100% - ${width}px - 6px)` }" />
    </div>
  </div>
</template>

<script>
  import { defineComponent } from '@vue/composition-api';
  import LeftTree from './components/LeftTree';
  import RightContent from './components/RightContent';
  import { useResizeBar } from '@/composables/useResizeBar';
  import ResizeBar from '@/components/ResizeBar.vue';

  export default defineComponent({
    components: {
      LeftTree,
      RightContent,
      ResizeBar,
    },

    setup(props, { root }) {
      // ……其他代码逻辑

      // 页面拖拽逻辑
      const { width, handleMouseDown } = useResizeBar({
        initialWidth: 300,
        minWidth: 200,
        maxWidth: () => window.innerWidth - 400,
        storageKey: 'leftPaneWidth',
      });

      return {
        width,
        handleMouseDown,
      };
    },
  });
</script>

<style lang="scss" scoped>
  .page-wrap-box {
    display: flex;
    flex: 1;
    flex-direction: column;
    height: 100%;
    background-color: #fff;

    .page-wrap {
      position: relative;
      display: flex;
      height: 100%;
      height: calc(100vh - 60px);
    }
  }
</style>
```