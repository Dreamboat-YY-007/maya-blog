## 1.1. [官方地址](https://github.com/coreybutler/nvm-windows/releases)

## 1.2. 选择安装包![img](/docImages/01-foundation/1735183304618-737b3ac9-67fc-498a-87d7-3dc356e30809.png)

## 1.3. 常用命令

1. 查看可下载的node版本

```bash
nvm ls available
```

1. `下载指定版本的node`

```bash
nvm install 16.16.0 //后面的是版本号
```

1. `删除指定node版本`

```bash
nvm uninstall 16.16.0
```

1. `查看所有下载的node版本`

```bash
nvm ls
```

1. `切换node版本`

```bash
nvm use 14.20.0
```

1. `查看nvm安装目录`

```bash
nvm root
```

### 1.3.1. 可能遇到的问题

```
切换版本失败
```

![img](/docImages/01-foundation/1735183416155-09cbae04-b3b7-421d-ab34-8b1a7e88b9e1.png)
`如何解决`

- 使用管理员身份运行powerShell窗口
- 通过`nvm root`进入安装目录，查看下面的`setting.txt`文件,如果里面的地址存在空格，则需要重新安装目录
- 更改版本至1.1.7

## 1.4. 一些拓展知识

### 1.4.1. node与npm版本对应关系

[参考官方文档](https://nodejs.org/en/download/releases)

### 1.4.1. nvm、npm、[nodejs](https://so.csdn.net/so/search?q=nodejs&spm=1001.2101.3001.7020)的关系

nvm管理构建[node版本](https://so.csdn.net/so/search?q=node版本&spm=1001.2101.3001.7020)和对应的npm
npm管理对应nodejs的第三方插件（依赖）![img](/docImages/01-foundation/1735184096603-c8b44e86-f615-4453-b46e-889c6a4e7c72.png)

