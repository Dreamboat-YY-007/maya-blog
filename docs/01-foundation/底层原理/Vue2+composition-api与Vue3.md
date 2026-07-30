# `Vue2` + `@vue/composition-api` 与 `Vue3`

## 1.当vue2中使用@vue/composition-api，javascript代码中`export default {}`和`export default defineComponent({})`有什么区别

### 1.1. `export default {}`

这是Vue 2中最常用的组件定义方式，基于Options API。即使引入了`@vue/composition-api`，您依然可以使用这种方式定义组件，并且可以在`setup`选项中使用Composition API的功能。

```javascript
import Vue from 'vue';
import { useSomeComposable } from '@/composables';

export default {
  setup() {
    // 使用Composition API的逻辑
    const someState = useSomeComposable();

    return {
      someState,
    };
  },
  // 其他传统选项如data、methods、computed等
};
```

这种方式保持了Vue 2的传统风格，对于熟悉Options API的开发者来说更加直观易懂。

### 1.2. `export default defineComponent({})`

当使用`defineComponent`（通常从`@vue/composition-api`或更现代的版本中引入）时，主要是为了获得更好的类型推断支持（特别是对TypeScript用户而言）。它并不会改变您的代码运行方式，但在编写TypeScript时能够提供更好的类型检查和自动补全功能。

```javascript
import { defineComponent } from '@vue/composition-api';
import { useSomeComposable } from '@/composables';

export default defineComponent({
  setup() {
    // 使用Composition API的逻辑
    const someState = useSomeComposable();

    return {
      someState,
    };
  },
  // 其他传统选项如data、methods、computed等
});
```

### 1.3. 主要区别

1. **类型支持**：`defineComponent`提供了更好的**TypeScript**支持，使得代码具有更好的类型安全性和开发体验。
2. **代码风格**：虽然两种方式都可以在Vue 2项目中与Composition API一起使用，但`defineComponent`代表了一种更现代的编码风格，鼓励使用组合式API进行逻辑复用和代码组织。
3. **兼容性**：如果您不使用TypeScript，或者不需要额外的类型检查和提示，那么使用哪种方式定义组件主要是一个偏好问题。两者在Vue 2中与Composition API结合使用时都是兼容的。

## 2. 写法上的注意事项

### 2.1.vue2：

- 使用setup()中定义的数据和方法，都要 return出去