## 1.1. 简介

PNPM作为新一代的包管理器，通过引入内容可寻址文件系统和硬链接，有效解决了npm存在的重复依赖问题，极大地节省了磁盘空间和提高了安装速度。相比Yarn和npm，PNPM在处理依赖上有其独特的优势：

- **减少磁盘占用**：PNPM通过“只安装一次”的策略，确保每个依赖包在全局存储中只有一个版本，然后通过硬链接或符号链接的方式供各个项目使用，从而大幅度减少了磁盘空间的占用。
- **提升安装速度**：由于大部分依赖已经存在于全局存储中，新项目或现有项目的安装过程主要涉及链接操作，而非重新下载，因此安装速度显著加快。
- **精确的依赖管理**：PNPM通过生成的pnpm-lock.yaml文件，精确记录每个依赖的确切版本和子依赖信息，确保跨环境的一致性，避免“作品在别人机器上无法运行”的问题。

## 1.2. 安装

### 1.2.1. 先安装node.js

### 1.2.2. 安装pnpm

```bash
npm install --global pnpm
```

### 1.2.3. 配置PNPM镜像源（可选，提高下载速度）

若要切换至国内镜像源，如cnpm或其它国内快速源：

```bash
pnpm config set registry https://registry.npmmirror.com
```

### 1.2.4. 配置环境变量（仅当无法全局访问PNPM时）

如果安装Node.js时没有自动设置环境变量，您需手动将PNPM的可执行文件路径添加至系统PATH中：

1. 找到PNPM的安装目录（通常是 %APPDATA%\Roaming\npm 或 %USERPROFILE%\AppData\Local\pnpm），其中包含 pnpm.cmd 文件。
2. 将该目录添加至系统的PATH环境变量内。

## 1.3. 使用

- 初始化新项目：

```shell
pnpm init / pnmp install
```

- 添加依赖：

```shell
pnpm add <package-name>
```

- 安装依赖：

```shell
pnpm install
```