项目名称：HiLegal 官网

标签：<font style="background:#C0CAFC;color:#101E60">前端开发</font><font style="background:#C0CAFC;color:#101E60">Nuxt4</font><font style="background:#C0CAFC;color:#101E60">AI编程（Gemini CLI）</font><font style="background:#C0CAFC;color:#101E60">工程化提效</font>

# 💡 背景与痛点
最近在开发一个新的跨境法务官网项目（HiLegal）。在此之前，我已经从 0 到 1 完整跑通过另一个官网项目（睿契），里面沉淀了我摸索出的所有 Nuxt 4 最佳实践：

+ 启用了最新的 `app/` 目录结构规范。
+ 深度集成了 `@nuxtjs/tailwindcss`、`@nuxtjs/seo` 和 `@nuxt/icon` 三件套。
+ 封装了全局的路由过渡动画和基础页面骨架。

**痛点来了**：每次起新项目，如果直接把老项目复制一份再去手动“拔毛”（删业务组件、清理静态资源、修改 SEO 元数据），不仅极其繁琐，还很容易漏删导致潜在报错。如果从零开始重新配一遍，又是在浪费生命做重复劳动。

**我的解法**：结合现代 AI IDE（如 Cursor 或 Windsurf 的跨目录读取能力），**先用官方命令打个安全的地基，然后用一段“神级提示词”让 AI 自动读取老项目配置，瞬间为我重构出一个拥有成熟架构但 100% 纯净的新项目骨架。**

---

# 🛠️ 实战步骤：从 0 到 1 极速搭建工作流
## 第一步：打好底层地基（⚠️ 避坑关键）
千万不要让 AI 凭空生成整个项目，否则极易丢失核心的底层构建文件。最稳妥的做法是，先用官方命令建一个空壳。

在终端执行：

```bash
pnpm create nuxt hilegal-website --template minimal
```

![](https://cdn.nlark.com/yuque/0/2026/png/35220910/1774261235474-c824e0f1-4429-40f6-986e-87ff5231885b.png?x-oss-process=image%2Fformat%2Cwebp)

**避坑指南 1：网络报错 `fetch failed` **

国内由于网络环境，这一步可能会连不上 GitHub 下载模板。遇到的话，可以在终端临时设置代理（如：`$env:HTTP_PROXY="http://127.0.0.1:7890"`），然后再执行。

**避坑指南 2：模块选择** 

运行过程中如果提示 `Would you like to browse and install modules?`，请**果断选择 `No`**。我们要用 AI 精准还原老项目的依赖，不需要官方的推荐列表。

>  因为如果我们选了 Yes，它会弹出一个包含几百个 Nuxt 模块的超大列表让我们手动挑。但我们的目标是**“100% 复刻睿契官网的底层架构”**。为了保证版本和依赖完全一致，我们不需要它官方的推荐列表，而是要让 AI（或者我们自己敲命令）去精准安装那三个核心模块（Tailwind、SEO、Icon）。  
>

![](https://cdn.nlark.com/yuque/0/2026/png/35220910/1774261738674-a02d0afa-9ce3-4c70-8656-e55b97e6a1ef.png)



## 第二步：召唤 AI 魔法（使用神级提示词）
用你的 AI IDE（推荐 Cursor 或 Windsurf，我是用的是 Antigravity）打开刚刚创建好的 `hilegal-website` 目录。

调出 AI 对话框，输入以下这段我反复打磨过的**<font style="color:#117CEE;">“神级提示词”</font>**（注意替换你自己的本地相对路径）：

> **<font style="color:#DF2A3F;">提示词模板：</font>**
>
> 你好，我需要你作为一名资深的前端架构师，帮我搭建名为 **HiLegal** 的新官网项目骨架。这是一款针对跨境法务服务产品的官方网站，要求代码规范、专业、严谨。
>
> **【当前状态】**
>
> ​		我已经通过命令行在当前目录下生成了 Nuxt 4 的最基础空壳。
>
> **【参考模板】**
>
> ​		请读取本地文件夹：`../09_Ricky/richeeai-website`_(注：请替换为你的老项目路径)_ 
>
> 参考其中的 `package.json`（依赖版本）、`nuxt.config.ts` 以及 `app.vue` 的底层架构。
>
> **【核心诉求】**
>
> ​		请完全照搬老项目的底层架构和规范（特别是 Nuxt 4 的 `app/` 目录规范，以及 Tailwind、SEO、Icon 这三大模块的集成），但**绝对不要**保留任何业务页面、UI 布局或静态资源。
>
> **【请为新项目执行以下操作】**
>
> 1. **安装核心依赖**：在终端执行命令，为当前项目安装参考模板中用到的 `@nuxtjs/tailwindcss`、`@nuxtjs/seo` 和 `@nuxt/icon`。
> 2. **重写 **`**nuxt.config.ts**`：继承老项目的配置结构（包含 `srcDir: 'app/'`），把 `site` 和 `seo` 相关的元数据替换为 HiLegal（跨境合规与法务出海）的专业占位文案。
> 3. **重构目录与极简文件（全空壳）**：
>    - 删除当前根目录下自动生成的 `app.vue`。
>    - 创建 `app/app.vue`：只保留路由入口 `<NuxtLayout><NuxtPage /></NuxtLayout>` 和全局过渡动画配置。
>    - 创建 `app/layouts/default.vue`：只要一个最基础的 HTML 骨架和 `<slot />`，去除所有头部导航和底部版权。
>    - 创建 `app/pages/index.vue`：极简页面，只写一行 `<template><div class="p-10 text-2xl">HiLegal 跨境法务系统官网开发中...</div></template>` 用于测试路由。

## 第三步：处理高阶模块与启动
发送提示词后，AI 会在一瞬间帮你删掉冗余文件、建好 `app/` 目录，并写好精美的 `nuxt.config.ts`。

**1. 检查依赖**

确保 AI 或你自己执行了 `pnpm install`。

**2. 启动项目**

```bash
pnpm dev
```

**避坑指南 3：SEO 渲染器选择**

启动时，由于我们集成了强大的 `@nuxtjs/seo`，终端可能会提示你选择 OG Image（社交媒体分享卡片）的渲染器：

`Which renderer would you like to use?` 请毫不犹豫地选择：**`● satori`**。这是目前性能最好、最轻量的标准渲染器。

<!-- 这是一张图片，ocr 内容为： -->
![](https://cdn.nlark.com/yuque/0/2026/png/35220910/1774322810589-39a4d250-721c-42cc-a329-925bc4f63d9b.png?x-oss-process=image%2Fformat%2Cwebp)

> ## 💡 为什么选这个？
> 这个提示来自于 SEO 模块中的 `nuxt-og-image` 插件。它的作用是：当别人把你们的 HiLegal 官网链接分享到微信、飞书、Twitter 或 LinkedIn 时，它能**自动生成一张带有文章标题或网页描述的精美预览图（卡片）**。
>
> 为了画这张图，它需要一个“画笔（Renderer）”：
>
> + **`satori`**：由 Vercel 开发的极速渲染器，轻量、速度极快，是目前绝大多数现代 Nuxt 项目的**首选标准**。
> + **`browser`**：使用无头浏览器（比如 Chromium）来截图，太重了，会导致项目体积变大，而且服务器部署时容易报错，坚决不选。
>

最后，打开浏览器访问 `http://localhost:3000`，看到屏幕中央极简的**“HiLegal 跨境法务系统官网开发中...”**，宣告我们的全新纯净版脚手架完美落地！

---

# 📝 总结
在现代前端工程化中，“代码复用”绝不应该只是痛苦的复制粘贴加手动删改。

通过 **“官方脚手架打底 + AI 跨目录读取参考 + 提示词精准重构”** 的工作流，我们不仅能在几十秒内剥离出完美的底层架构，还能避免人类手动操作带来的遗漏。这套提示词模板完全可以作为个人或团队开新项目的标准 SOP，极大地提升了前端开发的幸福感。

# 🚀【进阶篇】实战：老项目页面的无损迁移与 AI 自动拆分
**场景痛点**：脚手架搭好了，但我之前在别的项目里已经写好了一个完整的官网首页（一个巨大的 `.vue` 单文件）。我现在想把它搬进 Nuxt 4。如果手动去拆分组件、提取代码、替换路由标签，不仅费时，还极容易导致 Tailwind 样式跑版或静态资源丢失。

**我的 AI 解法**：采用“**<font style="color:#117CEE;">先入库，再指令切割，附带资源审查”</font>**的策略。

## 1. 准备工作：提供素材
将老项目中的那个巨大单文件，直接原封不动地拷贝到新项目的 `app/` 目录下，临时命名为 `OldHome.vue`，作为喂给 AI 的素材库。

## 2. 发送“防丢失版重构提示词”
在 Cursor/Windsurf 中，利用跨文件读取能力，发送以下经过严密设计的提示词：

:::color5
**<font style="color:#DF2A3F;">核心提示词模板：</font>**

你好，我需要你帮我完成官网首页的代码迁移与组件化重构。 我已经把老项目的完整单文件页面拷贝到了当前目录：`app/OldHome.vue`。

**【核心诉求（最高优先级）】**

**100% 保持原有的视觉样式和交互效果！** 绝对不允许修改、删除或“优化”任何原有的 CSS 类名（如 Tailwind）、内联样式或 DOM 结构嵌套关系。

**【请严格按照以下步骤执行重构】**

**第一步：静态资源与依赖审查（预警机制）** 

请仔细扫描 `OldHome.vue` 的 `<template>`、`<script>` 和 `<style>`：

+ 找出所有本地图片/视频的引用路径（如 `src="../assets/..."` 或 `background-image: url(...)`）。
+ 找出所有外部 CSS 或 SCSS 的导入（如 `@import`）。
+ 找出原项目中可能用到但在此文件中未定义的全局组件或全局方法。
+ **执行完重构后，请务必在对话框给我输出一份详细的《资源搬运清单》，**明确告诉我还需要从老项目中拷贝哪些静态资源过来。

**第二步：智能拆分组件**

+ 在 `app/components/` 下新建 `Home/` 文件夹。
+ 按视觉区块进行高内聚拆分（如 `HomeHero.vue`, `HomeFeatures.vue` 等）。
+ 拆分时，原有的模板、局部逻辑和样式必须完美平移。

**第三步：组装 Nuxt 4 首页与特性适配**

+ 重写 `app/pages/index.vue`，利用 Nuxt 4 自动导入组装组件（无需写 import）。
+ 在不破坏样式的前提下，将 `<a>` / `<router-link>` 替换为 `<NuxtLink>`。
+  将相对路径的静态资源引用，适配为 Nuxt 的规范路径（提示：静态无需编译的资源假设放在 `public/` 目录下，用 `/xxx.png` 引用；需要编译的假设放在 `app/assets/` 下，用 `~/assets/xxx.png` 引用）。

请直接完成所有文件的创建和重写，并在最后向我汇报《资源搬运清单》  。

:::

### 📦 《资源搬运清单》
  根据对您 `OldHome.vue` 文件的预警扫描分析，在目前的新 Nuxt 项目中，您还需要从老项目中搬运或配置以下内容，否则会导致代码报错或显示异常：

1. 全局或基础配置模块
+ 全局配置文件：@/utils/config (或 @/utils/config.ts)
    - 必须包含导出常量 HILEGAL_URL，供 HomeHero.vue 引用。
2. 全局组件依赖
+ SVG图标组件：全局组件  目前在此文件中未定义。
    - 您需要从老项目中拷贝 SvgIcon.vue 组件，并在 Nuxt 中通过 app/components/ 注册为自动导入，或以插件形式全局注册。
+ 图标文件依赖：HomeNavbar.vue 中调用了 name="common-logo-light" 的 SVG 图标。
    - 请确认是否需要搬运相关的 SVG 源文件或雪碧图 (Sprite) 资源至 app/assets/icons/ 或 public/ 目录下（视您 SvgIcon 组件的实现方式而定）。
3. 字体资源 (可选检查)
+ index.vue 中定义的根节点使用了特定的字体：font-family-base: 'Inter', 'Noto Sans SC', sans-serif;
    - 若老项目中配套了这些字体的本地文件或在 nuxt.config.ts 中引入了 Google Fonts，请一并搬运或配置。

  (注：代码中未检测到直接通过  标签或 background-image 引用的外部 .jpg/.png/.mp4 资源，无需搬运常规图文媒体。)

<!-- 这是一张图片，ocr 内容为： -->
![](https://cdn.nlark.com/yuque/0/2026/png/35220910/1774434165284-47813a50-3c48-4472-ab5f-3dfa5467d4f9.png)

## 3. 验收与资源归位
这套指令发出去后，AI 会帮你完成极其优雅的代码切割，`app/pages/index.vue` 会变得非常清爽。同时，AI 会在对话框给你输出一份**<font style="color:#117CEE;">《资源搬运清单》</font>**。

在 Nuxt 4（采用 `app/` 目录规范）中，放资源有两个地方

根据清单，我们需要手动将老项目的图片、CSS 搬运到 Nuxt 4 的标准目录中：

1. `**<font style="color:#ED740C;">public/</font>**`**<font style="color:#ED740C;"> 目录（放在项目根目录，和 </font>**`**<font style="color:#ED740C;">app/</font>**`**<font style="color:#ED740C;"> 平级）：  </font>**
    -  **适用场景：**不需要被构建工具 Vite 编译的静态文件（ 比如网站的 `favicon.ico`，或者你直接通过 URL 访问的大图片、视频  ），
    - **代码里的引用方式：**在代码中直接用 `/` 绝对路径引用（如`public/logo.png`，在代码里直接写`<img src="/logo.png">`）。
2. `**<font style="color:#ED740C;">app/assets/</font>**`**<font style="color:#ED740C;"> 目录（放在 </font>**`**<font style="color:#ED740C;">app/</font>**`**<font style="color:#ED740C;"> 里面）：  </font>**
    - **适用场景：**需要被打包工具处理、压缩 、或者在 CSS 里引用的资源（如全局 CSS、字体文件、小图标）
    - **代码里的引用方式：** 使用 `~/assets/`。比如 `app/assets/css/main.css`，在代码里写 `@import '~/assets/css/main.css'`。  

把资源放对位置后，运行 `pnpm dev`，你会发现老项目的页面已经在全新的 SSR 架构下完美复活，且代码结构达到了企业级标准！临时充当素材的 `OldHome.vue` 此时就可以功成身退，直接删除了。

## 💡 核心感悟
使用 AI 辅助编程，**“防守”往往比“进攻”更重要**。在要求它写代码之前，先通过指令确立底线（绝对不能改样式），并建立预警机制（资产审查清单），这样才能让 AI 真正成为受控的高效生产力工具，而不是制造潜在 Bug 的黑盒。

