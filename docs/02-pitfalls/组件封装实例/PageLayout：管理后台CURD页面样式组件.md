> [!IMPORTANT]
>
> 管理后台CURD页面样式组件

## 示例效果

![img](/docImages/02-pitfalls/1776931781375-39d5b632-44cd-4b56-86e3-7deda7a829a4.png)

![image-20260727113932084](/docImages/02-pitfalls/image-20260727113932084.png)

## 源代码

```vue
<script setup lang="ts">
  const slots = useSlots()

  // 定义 props，支持动态设置 sidebar 宽度
  interface Props {
    sidebarWidth?: number // 自定义宽度（px），不传则使用默认值 360
      responsiveBreakpoint?: number // 响应式断点，默认 1300px
      responsiveWidth?: number // 响应式模式下的宽度，默认 260px
      isShowBack?: boolean // 是否显示返回按钮
      onBackClick?: () => void // 可返回回调
      }
  const props = withDefaults(defineProps<Props>(), {
    sidebarWidth: 360, // 默认宽度 360px
    responsiveBreakpoint: 1300, // 默认断点 1300px
    responsiveWidth: 260, // 响应式宽度 260px
    isShowBack: false, // 默认不显示
  })

  const router = useRouter()
  const hasSidebar = ref(false)
  const windowWidth = ref(window.innerWidth)

  // 监听窗口大小变化
  const handleResize = () => {
    windowWidth.value = window.innerWidth
  }

  // 返回事件处理函数
  const back = () => {
    if (props.onBackClick) {
      // 如果传入了自定义点击事件，优先执行
      props.onBackClick()
    } else {
      // 否则执行默认返回
      router.back()
    }
  }

  onMounted(() => {
    // 检测 sidebar 插槽是否有内容
    const sidebarSlot = slots.sidebar?.()
    hasSidebar.value = !!(sidebarSlot && sidebarSlot.length > 0)

    // 监听窗口大小变化
    window.addEventListener('resize', handleResize)
    // 初始化窗口宽度
    windowWidth.value = window.innerWidth
  })

  onBeforeUnmount(() => {
    // 清理事件监听
    window.removeEventListener('resize', handleResize)
  })

  // 计算 sidebar 宽度样式
  const sidebarStyle = computed(() => {
    // 如果视口宽度小于断点，使用响应式宽度
    if (windowWidth.value < props.responsiveBreakpoint) {
      return { width: `${props.responsiveWidth}px` }
    }
    // 否则使用自定义宽度或默认宽度
    return { width: `${props.sidebarWidth}px` }
  })
</script>

<template>
  <div class="page-wrap">
    <!-- 上方标题栏 -->
    <div class="header" v-if="$slots.headerName || $slots.headerBtn">
      <div>
        <i v-show="isShowBack" class="icon-is-back back" @click="back"></i>
        <slot name="headerName"></slot>
      </div>

      <!-- 插槽示例代码（保持类名一致）
      <template #headerName>
      <span class="header-name">{{ $t('自定义标题栏') }}</span>
    </template> 
      -->
      <slot name="headerBtn"></slot>
      <!-- 插槽示例代码（多个按钮需要包一下）
      <template #headerBtn>
      <span>
      <el-button type="primary">{{ $t('操作按钮') }}</el-button>
      <el-button class="secondary">{{ $t('操作按钮') }}</el-button>
    </span> 
    </template> 
      -->
    </div>
    <div class="container">
      <!-- 左侧边栏 -->
      <div v-if="hasSidebar" class="sidebar" :style="sidebarStyle">
        <slot name="sidebar"></slot>
        <!-- <template #sidebar></template> -->
        <!-- 组件使用示例：自定义宽度和响应式断点
        sidebar 默认宽度为 450px，响应式断点为 1200px，响应式宽度为 280px
        <PageLayout :sidebar-width="450" :responsive-breakpoint="1200" :responsive-width="280">
        <template #sidebar>...</template>
      </PageLayout> -->
      </div>
      <!-- 右侧内容 -->
      <div class="content" :class="{ 'full-width': !hasSidebar }">
        <!-- 右侧标题模块 -->
        <div v-if="$slots.title" class="title">
          <slot name="title"></slot>
          <!-- <template #title></template> -->
        </div>
        <!-- 搜索模块 -->
        <div v-if="$slots.search" class="search">
          <slot name="search"></slot>
          <!-- 一个搜索框表单的插槽示例代码
          <template #search>
          <div class="condition">
          <span class="condition-label">{{ $t('搜索框名称') }}</span>
          <el-input clearable :placeholder="$t('请输入搜索内容')" />
        </div>
          ……
          <div class="btn-wrap">
          <el-button class="btn" type="primary">{{ $t('查 询') }}</el-button>
          <el-button class="secondary">{{ $t('重 置') }}</el-button>
        </div>
        </template> 
          -->
        </div>
        <!-- 操作按钮 -->
        <div v-if="$slots.operation" class="page-handle">
          <slot name="operation"></slot>
          <!-- 插槽示例代码
          <template #operation>
          <el-button type="primary" @click="updateTable">{{ $t('刷新') }}</el-button>
        </template> 
          -->
        </div>
        <!-- 自定义模块 -->
        <div v-if="$slots.custom">
          <slot name="custom"></slot>
          <!-- 插槽示例代码
          <template #custom></template> 
          -->
        </div>
        <!-- 表格模块 -->
        <div v-if="$slots.table" class="table">
          <slot name="table"></slot>
          <!-- 插槽示例代码
          <template #table>
          <el-table></el-table>
          <el-pagination></el-pagination>
        </template> 
          -->
        </div>
        <!-- 底部 -->
        <div v-if="$slots.footer" class="footer">
          <slot name="footer"></slot>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
  .page-wrap {
    display: flex;
    flex: 1;
    flex-direction: column;
    height: 100%;
    padding: 0 24px;
    overflow: auto;

    /* 上方标题栏 */
    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      height: 54px;
      border-bottom: solid 1px var(--is-color-page-divider);
      :deep(.back) {
        position: relative;
        padding: 5px;
        margin-right: 20px;
        cursor: pointer;
        border: 1px solid transparent;
        &::before {
          display: inline-block;
          font-size: 15px;
          font-weight: bold;
          color: var(--is-color-text-primary);
        }
        &::after {
          position: absolute;
          top: 6px;
          right: -6px;
          width: 1px;
          height: 16px;
          content: '';
          background-color: var(--is-color-page-divider);
        }
        &:hover {
          background-color: var(--is-color-text-inverse-tertiary);
          border-radius: 4px;
        }
      }
      :deep(.header-name) {
        font-size: 18px;
        font-weight: 600;
        letter-spacing: 1px;
      }
    }
    .container {
      display: flex;
      flex: 1;
      height: calc(100% - 54px);

      /* 预留左侧侧边栏(宽度可调) */
      .sidebar {
        flex-shrink: 0; /* 禁止收缩 */

        /* width 通过 :style 动态绑定 */

        /* 固定宽度 */
        height: 100%;
        border-right: 1px solid #eee;
        transition: width 0.3s ease; /* 添加过渡动画，使宽度变化更平滑 */
      }

      /* 右侧内容 */
      .content {
        display: flex;
        flex: 1;
        flex-direction: column;
        min-width: 0; /* 修复内容溢出问题 */
        height: 100%;

        /* 右侧标题模块 */
        .title {
          padding: 16px 16px 0;
          font-size: 16px;
        }

        /* 搜索模块 */
        .search {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
          padding: 16px 0;
          background-color: var(--is-color-bg-white);

          /* 搜索框表单 */
          :deep(.condition) {
            display: flex;
            align-items: center;
            width: 32%;
            min-width: 300px;
            .condition-label {
              width: 100px;
              padding-right: 12px;
              color: var(--is-color-text-secondary);
              text-align: right;
            }

            // 输入框、下拉选择框、日期范围选择框……（待扩展）
            :deep(.el-input) {
              width: 100%;
            }
            :deep(.el-date-editor) {
              width: 100% !important;
            }
            :deep(.el-select) {
              width: 100%;
            }
            :deep(.el-cascader) {
              width: 100%;
            }
          }
        }

        /* 操作按钮 */
        .page-handle {
          padding: 0 16px 16px;
          text-align: right;
        }

        /* 表格模块 */
        .table {
          display: flex;
          flex: 1;
          flex-direction: column;
          justify-content: space-between;
          min-height: 0; // ⭐ 关键，防止被撑开
          padding-bottom: 24px;
          overflow: hidden; // 防止外溢

          // 隐藏表格空数据时的下边框（Element Plus 的默认样式）
          :deep(.el-table__inner-wrapper::before) {
            display: none;
          }
        }
      }
    }
  }
</style>
```