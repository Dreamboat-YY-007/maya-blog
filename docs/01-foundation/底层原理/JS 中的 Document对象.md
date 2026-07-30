# JS 中的 Document对象

**`document`** 对象是 Web 浏览器环境中最核心的 API 之一，它是 DOM（文档对象模型）的入口点，代表当前加载的网页文档。

## 1. 基本概念

### 1.1、定义

**`document`** 是 **`window`** 对象的一个属性，表示整个 HTML 文档的根节点，属于浏览器提供的全局对象。

### 1.2、类型

- 在 TypeScript/Web API 中定义为 **`Document`** 接口
- 继承自 **`Node`** 和 **`EventTarget`**，具有两者的所有属性和方法

## 2. 核心特性

### 2.1、文档结构访问

```javascript
// 获取文档基本结构
document.documentElement;  // <html> 元素
document.head;            // <head> 元素
document.body;            // <body> 元素
```

### 2.2、常用属性

| **属性**                  | **描述**                              |
| ------------------------- | ------------------------------------- |
| **`document.title`**      | 获取/设置文档标题                     |
| **`document.URL`**        | 当前文档完整 URL                      |
| **`document.cookie`**     | 读写 cookie                           |
| **`document.readyState`** | 文档加载状态 (`"loading"/"complete"`) |

## 3. 主要功能方法

### 3.1、元素选择

```javascript
// 常用选择方法
document.getElementById('app');
document.querySelector('.container');
document.getElementsByTagName('div');
```

### 3.2、节点操作

```javascript
// 创建/添加节点
const newDiv = document.createElement('div');
document.body.appendChild(newDiv);
```

### 3.3、事件处理

```javascript
// 事件监听
document.addEventListener('click', (e) => {
  console.log('点击了文档', e.target);
});
```

## 4. 实际应用场景

### 4.1、动态修改内容

```javascript
document.getElementById('title').textContent = '新标题';
```

### 4.2. 表单操作

```javascript
const formData = new FormData(document.forms[0]);
```

### 4.3. 样式管理

```javascript
document.documentElement.style.setProperty('--theme-color', '#f00');
```

## 5. 特殊文档类型

| **文档类型** | **特点**       |
| ------------ | -------------- |
| HTMLDocument | 标准 HTML 文档 |
| XMLDocument  | XML 文档       |
| SVGDocument  | SVG 文档       |

## 6. 生命周期相关

### 6.1、加载事件

```javascript
document.addEventListener('DOMContentLoaded', () => {
  // DOM 解析完成时触发（不等待图片等资源）
});

window.addEventListener('load', () => {
  // 所有资源加载完成
});
```

### 6.2、内容安全策略

通过 `**<meta>**` 标签或 HTTP 头控制：

```html
<meta http-equiv="Content-Security-Policy" content="default-src 'self'">
```

## 7. 与其他API的关系

![image.png](/docImages/01-foundation/1750415814431-08d5668a-0964-4c85-af36-01bc08437a6b.png)

## 8. 安全注意事项

1. **避免 innerHTML 插入未过滤内容**（XSS 风险）

```javascript
// 危险！
element.innerHTML = userInput;

// 更安全的方式
element.textContent = userInput;
```

1. **内容安全策略 (CSP)** 限制不安全操作
2. **跨域限制**：不同源的 iframe 文档访问受限

## 9. 现代开发中的使用建议

1. **框架优先**：在 Vue/React 中尽量减少直接 DOM 操作
2. **性能优化**：批量操作使用 `**DocumentFragment**`

```javascript
const fragment = document.createDocumentFragment();
// 添加多个节点到 fragment
document.body.appendChild(fragment);
```

1. **选择器缓存**：重复使用的选择结果应保存引用

**`document`** 对象作为 Web 开发的基石，虽然现代框架抽象了大部分直接操作，但深入理解其原理对解决复杂问题至关重要。