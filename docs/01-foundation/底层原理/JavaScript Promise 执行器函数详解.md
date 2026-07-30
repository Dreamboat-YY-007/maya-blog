# JavaScript `Promise 执行器函数`详解

执行器函数（Executor Function）是 Promise 构造函数接收的一个特殊函数参数，它决定了 Promise 的初始状态和最终结果。

它是 Promise 机制中最核心的部分，它决定了 Promise 的生命周期和行为。

## 1. 执行器函数的基本结构

每个 Promise 构造函数都接收一个执行器函数作为参数：

```javascript
 const promise = new Promise(function executor(resolve, reject) {
  // 异步操作代码
  if (/* 成功 */) {
     resolve(value); // 将Promise状态改为fulfilled
  } else {
    reject(reason); // 将Promise状态改为rejected
  }
});
```

## 2. 基本概念

执行器函数是当你创建 **`new Promise()`** 时必须提供的函数参数

```javascript
const promise = new Promise(function executor(resolve, reject) {
  // 这里是执行器函数的代码
});
```

## 3. 执行器函数的四个关键特性

### 3.1、同步执行性

- 当 **`new Promise()`** 被调用时，执行器函数会**立即同步执行**
- 这是 Promise 构造函数与其他部分（如 **`.then()`**）的重要区别
- 示例证明：

```javascript
console.log('开始');
new Promise(() => console.log('执行器中'));
console.log('结束');

// 开始
// 执行器中
// 结束
```

输出顺序：**`开始 → 执行器中 → 结束`**

### 3.2、决议控制权（控制 Promise 的命运）

- 必须调用 **`resolve`** 或 **`reject`** 之一来决议 Promise
- 未调用将导致 Promise 永远保持 pending 状态（内存泄漏风险）

### 3.3、一次性决议

- 只有第一次调用 **`resolve/reject`**有效
- 后续调用会被忽略：

```javascript
new Promise((resolve, reject) => {
  resolve('第一次有效');
  reject('被忽略'); 
  resolve('也被忽略');
});
```

### 3.4、参数传递（接收两个参数）

- **`resolve`** 可以接收一个值（可以是任何JS类型）- 将 Promise 状态改为"已完成"（`fulfilled`）
- **`reject`** 通常接收 Error 对象或错误信息- 将 Promise 状态改为"已拒绝"（`rejected`）

## 4. 执行器函数的执行时机

### 4.1. 与事件循环的关系

```javascript
console.log('脚本开始');

new Promise(resolve => {
  console.log('执行器同步代码');
  setTimeout(() => {
    console.log('异步操作完成');
    resolve('结果');
  }, 1000);
}).then(console.log);

console.log('脚本结束');
```

**执行流程**：

1. 同步输出："脚本开始"
2. 同步执行执行器函数，输出："执行器同步代码"
3. 注册 setTimeout 宏任务
4. 同步输出："脚本结束"
5. 1秒后执行宏任务，输出："异步操作完成"
6. 调用 resolve 触发微任务，输出："结果"

### 4.2. 错误处理机制

```javascript
new Promise(() => {
  throw new Error('执行器错误');
}).catch(console.error);  // 会被捕获

// 对比：
try {
  new Promise(() => {
    throw new Error('这个错误无法被外部try捕获');
  });
} catch(e) {
  console.log('这里不会执行');
}
```

## 5. 常见用法示例

**简单包装异步操作**：

```javascript
function readFileAsync(path) {
  return new Promise((resolve, reject) => {
    fs.readFile(path, (err, data) => {
      if (err) reject(err);
      else resolve(data);
    });
  });
}
```

**超时控制**：

```javascript
function timeout(ms) {
  return new Promise((_, reject) => {
    setTimeout(() => reject(new Error('Timeout')), ms);
  });
}
```

## 6. 高级应用模式

### 6.1. 延迟执行模式

```javascript
function createLazyPromise(fn) {
  let resolve, reject;
  const promise = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });

  return {
    promise,
    resolve,
    reject,
    execute: () => new Promise(fn)
  };
}
```

### 6.2. 取消模式实现

```javascript
function cancellablePromise(executor) {
  let cancel;
  const promise = new Promise((resolve, reject) => {
    cancel = reject;
    executor(resolve, reject);
  });

  return { promise, cancel };
}

const { promise, cancel } = cancellablePromise(resolve => {
  setTimeout(() => resolve('完成'), 2000);
});

// 可以调用cancel()提前终止Promise
```

## 7. 性能优化建议

### 7.1、避免执行器函数中的重型同步操作

```javascript
// 不推荐
new Promise(resolve => {
  const data = heavySyncOperation(); // 阻塞性操作
  resolve(data);
});

// 推荐
Promise.resolve().then(() => {
  return heavySyncOperation();
});
```

### 7.2、谨慎处理未决议的Promise

- 未调用 resolve/reject 的 Promise 会导致内存泄漏
- 使用超时拒绝作为保护：

```javascript
function timeoutPromise(promise, timeout) {
  return new Promise((resolve, reject) => {
    promise.then(resolve, reject);
    setTimeout(() => reject(new Error('超时')), timeout);
  });
}
```

## 8. 与 async/await 的关系

执行器函数是 async 函数的底层机制：

```javascript
async function foo() {
  return 123;
}

// 近似等价于
function foo() {
  return new Promise(resolve => {
    resolve(123);
  });
}
```

关键区别：

- async 函数自动包装返回值到 `Promise`
- async 函数内可以使用 `await`
- 错误处理方式不同（`try/catch vs .catch()`）

## 9. 代码执行顺序解析

```javascript
console.log('脚本开始');

new Promise((resolve) => {
  console.log('执行器同步代码');
  setTimeout(() => {
    console.log('异步操作完成');
    resolve('结果');
  }, 1000);
}).then(console.log);

console.log('脚本结束');
```

### 9.1. 代码结构回顾

```javascript
console.log('脚本开始');

new Promise((resolve) => {
  console.log('执行器同步代码');
  setTimeout(() => {
    console.log('异步操作完成');
    resolve('结果');
  }, 1000);
}).then(console.log);

console.log('脚本结束');
```

### 9.2. 执行步骤分解

#### 9.2.1、同步执行阶段（立即执行）

- **`console.log('脚本开始')`** → 输出：**`脚本开始`**

- 执行 **`new Promise`** 的 **执行器函数（同步执行）**：

  - **`console.log('执行器同步代码')`** → 输出：**`执行器同步代码`**

  - 注册 **`setTimeout`** 回调（1秒后执行）→ **宏任务队列**

- **`console.log('脚本结束')`**→ 输出：`脚本结束`

**当前输出**：

```javascript
脚本开始
执行器同步代码
脚本结束
```

#### 9.2.2、微任务队列检查（当前宏任务结束）

- 此时没有已决议的 `Promise`，微任务队列为空
- 无输出

#### 9.2.3、宏任务队列执行（1秒后）

- 执行 **`setTimeout`**回调：

  - **`console.log('异步操作完成')`** → 输出：**`异步操作完成`**

  - **`resolve('结果')`** 决议 Promise，触发 **`.then()`** 回调 → **将** **`console.log('结果')`加入微任务队列**

- **立即执行微任务队列**：
  - **`console.log('结果')`** → 输出：**`结果`**

**最终完整输出**：

```javascript
脚本开始
执行器同步代码
脚本结束
// （1秒后）
异步操作完成
结果
```

### 9.3. 关键点图解

![image-20260727154327518](/docImages/01-foundation/image-20260727154327518.png)

### 9.4. 常见误区澄清

1、**为什么 `'结果'` 在 `'异步操作完成'` 之后输出？**

- **`resolve()`** 调用后，**`.then()`** 回调会被放入微任务队列，但需要等到当前宏任务（`setTimeout`回调）执行完毕后才会处理微任务队列。

2、**执行器函数内的 `setTimeout` 是否影响 Promise 的决议？**

- 不影响。Promise 的异步性由 `.then()` 回调的微任务机制保证，与执行器函数内的同步/异步操作无关。

3、**如果把 `resolve('结果')` 移到 `setTimeout` 外部会怎样？**

```javascript
new Promise((resolve) => {
  console.log('执行器同步代码');
  resolve('结果');  // 立即决议
  setTimeout(() => console.log('异步操作完成'), 1000);
}).then(console.log);
```

**输出顺序**：

```javascript
脚本开始
执行器同步代码
脚本结束
结果          // .then() 回调立即执行（仍是异步的）
// （1秒后）
异步操作完成
```

### 9.5. 这个例子完美展示了 JavaScript 中：

- 同步代码的立即执行
- Promise 执行器函数的同步特性
- 宏任务与微任务的优先级关系
- 事件循环的分层处理机制