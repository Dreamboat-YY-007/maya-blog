# vue2中使用组合式API：`setup(props, { emit, root, attrs, slots })`

在Vue 2中，`setup`函数并不是官方支持的API，因为它是Vue 3引入的组合式API的一部分。不过，在Vue 2.7版本中，为了便于向Vue 3迁移，确实加入了对`<script setup>`语法和`setup`选项的支持。

如果你在Vue 2项目中看到了这样的代码：

```javascript
setup(props, context) {
  // 组件逻辑
}
```

这实际上是在使用一个实验性的功能或可能是借助了第三方库（例如 `@vue/composition-api`）来提供Vue 3风格的组合式API给Vue 2项目使用。

让我们解析一下这段代码：

- `props`：这是传递给组件的属性对象。你可以在`setup`函数中直接解构并使用这些属性。

- `{ emit, root }`：这是`context`对象的解构。`context`对象包含了几个有用的属性，它们为组件提供了上下文信息：

  - **attrs**：

    - 类型：`object`

    - 描述：包含所有绑定到组件但未被声明为`props`的特性（attributes），包括静态特性和动态绑定的特性。这类似于`this.$attrs`在选项API中的用法。

    - 使用场景：当你需要访问或传递给子组件那些不是`props`的特性时，可以使用`attrs`。

  - **slots**：

    - 类型：`object`

    - 描述：包含传递给当前组件的所有插槽内容。这是一个由插槽名映射到插槽内容的对象，其中默认插槽可以通过`default`键访问。这类似于`this.$slots`在选项API中的用法。

    - 使用场景：当构建可复用组件并希望支持内容分发时，你需要通过`slots`来获取父组件提供的内容。

  - **emit**：

    - 类型：`function`

    - 描述：用于从组件内部触发自定义事件的方法。它等价于`this.$emit`在选项API中的作用。

    - 使用场景：当组件需要向其父级组件发送消息或通知状态变化时，应该使用`emit`方法来触发事件。

  - **root**：

    - 指向根组件实例的引用。它等价于`this.$root`。

需要注意的是，如果你正在使用Vue 2并且考虑使用`setup`，你应该确保你的项目已经安装了`@vue/composition-api`插件，并且正确配置以启用组合式API。