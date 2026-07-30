将基于 Nginx 的前端项目（如包含编译后的 `dist` 文件夹的 Vue 或 React 应用）容器化部署是一个常见的需求。通过 Docker 化，可以确保应用程序在不同环境中具有一致的行为，并简化部署流程。以下是详细的步骤来实现这一目标。

## 1.1. 准备工作

1. **构建前端应用**：确保你的前端项目已经成功构建，并且生成了 `dist` 文件夹，里面包含了所有静态资源文件（HTML、CSS、JavaScript 等）。
2. **安装 Docker**：确认你已经在开发机器上安装了 Docker。如果没有，请访问 [Docker 官方网站](https://www.docker.com/)下载并安装适合你操作系统的版本。
3. **创建 Dockerfile**：这是告诉 Docker 如何构建镜像的指令文件。我们将使用它来配置 Nginx 以服务前端应用。

## 1.2. 创建 Dockerfile

在项目的根目录下创建一个名为 `Dockerfile` 的文件，并添加以下内容：

```dockerfile
# 使用官方 Nginx 镜像作为基础镜像
FROM nginx:alpine

# 将本地的 dist 文件夹复制到容器内的 /usr/share/nginx/html 目录下
COPY ./dist /usr/share/nginx/html

# 暴露 80 端口供外部访问
EXPOSE 80

# 使用默认的 Nginx 配置启动 Nginx
CMD ["nginx", "-g", "daemon off;"]
```

这个 Dockerfile 做了几件事情：

- 选择了轻量级的 `nginx:alpine` 作为基础镜像；
- 将本地构建好的 `dist` 文件夹中的静态文件复制到容器内的 `/usr/share/nginx/html` 目录中，这是 Nginx 默认的服务静态文件位置；
- 暴露了 80 端口，让外部能够访问到 Nginx 服务器；
- 设置了启动命令为 `nginx -g 'daemon off;'`，即以后台守护进程模式运行 Nginx。

## 1.3. 构建 Docker 镜像

在项目根目录（即包含 `Dockerfile` 的地方），打开终端并执行以下命令来构建 Docker 镜像：

```bash
docker build -t my-frontend-app .
```

这里 `-t` 参数指定了要给新创建的镜像打上的标签名 `my-frontend-app`，你可以根据实际情况修改这个名称。

## 1.4. 运行 Docker 容器

构建完成后，可以通过下面的命令启动容器：

```bash
docker run -d -p 8080:80 --name my-frontend-container my-frontend-app
```

解释一下这条命令：

- `-d` 表示以分离模式（后台）运行容器；
- `-p 8080:80` 将主机的 8080 端口映射到容器的 80 端口，这样你就可以通过 `http://localhost:8080` 访问你的应用了；
- `--name` 给容器指定一个名字 `my-frontend-container`，方便管理；
- 最后是之前构建的镜像名称 `my-frontend-app`。

## 1.5. 自定义 Nginx 配置（可选）

如果你的应用需要更复杂的路由规则或特定的 Nginx 配置，可以在项目中创建一个自定义的 Nginx 配置文件 `nginx.conf`，然后修改 `Dockerfile` 中的相关部分来覆盖默认配置。例如：

```dockerfile
FROM nginx:alpine

# 复制自定义的 Nginx 配置文件到容器内
COPY ./nginx.conf /etc/nginx/nginx.conf

# 复制 dist 文件夹到容器内的默认静态文件位置
COPY ./dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

## 1.6. 使用 Docker Compose（可选）

对于更复杂的项目结构或者当你有多个服务时（比如前后端分离的应用），可以考虑使用 Docker Compose 来管理多容器应用。创建一个 `docker-compose.yml` 文件如下：

```yaml
version: '3'
services:
  web:
    image: my-frontend-app
    build: .
    ports:
      - "8080:80"
    volumes:
      - ./dist:/usr/share/nginx/html # 如果你希望实时更新而不需要重建镜像的话
```

然后只需运行 `docker-compose up -d` 即可启动整个应用。