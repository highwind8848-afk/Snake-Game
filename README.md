# 用 OpenClaw + OpenCode + GitHub + Vercel 实现 Agent Coding

很多人聊 Agent Coding，容易停留在概念层：  
“AI 会写代码”“AI 能自动部署”“AI 能接管开发流程”。

但真正把一整条链路跑通，体验其实完全不一样。

这次我做了一次很完整的实战：

- 用 **OpenClaw** 作为总调度和聊天入口
- 用 **OpenCode** 作为代码执行 Agent
- 用 **GitHub** 承接代码托管
- 用 **Vercel** 做线上部署
- 最终把一个可玩的 **贪吃蛇游戏**，从一句话需求，直接变成了：
  - 本地代码
  - GitHub 仓库
  - GitHub Pages 页面
  - Vercel 线上链接

这篇文章就把这条链路完整拆开，讲清楚 **Agent Coding 到底是怎么落地的**。

---

## 一、什么是这次的 Agent Coding？

先别把它想复杂。

这次做的事情，本质上就是把下面这几个动作串起来：

1. 人提出需求
2. Agent 准备开发环境
3. Agent 调起真正写代码的编码助手
4. Agent 把代码托管到 GitHub
5. Agent 把项目部署到 Vercel
6. 人拿到最终可访问链接

也就是说，Agent 不只是“写一段代码”，而是开始具备了：

- **环境准备能力**
- **工具安装能力**
- **项目初始化能力**
- **代码生成能力**
- **仓库管理能力**
- **部署上线能力**

这和过去“让 AI 帮我写个函数”不是一个量级。

---

## 二、这次用到的四个核心角色

### 1）OpenClaw：总控台
OpenClaw 扮演的是“上层编排器”。

你可以把它理解成一个能：

- 接收自然语言指令
- 安排工具执行
- 调用其他 Agent / CLI
- 处理文件、终端、浏览器、部署动作

的统一入口。

它不是单纯聊天，而是能真的“动手”。

---

### 2）OpenCode：编码 Agent
OpenCode 是这次真正负责写项目代码的 Agent。

它的角色类似：

- 在指定目录里工作
- 根据 prompt 生成项目文件
- 完成 HTML / CSS / JS 代码
- 给出运行说明

也就是说，**OpenClaw 负责调度，OpenCode 负责 coding**。

---

### 3）GitHub：代码托管中心
GitHub 在这条链路里承接两个价值：

- 作为代码的正式存储位置
- 作为后续自动化部署的潜在触发源

代码不是只停留在本地目录，而是有了一个标准化的版本管理入口。

---

### 4）Vercel：一键上线平台
Vercel 的价值很直接：

- 把静态项目快速变成线上网页
- 给出可访问域名
- 后续可以继续接 GitHub 自动部署

对于这种纯前端小游戏，它非常合适。

---

## 三、这次实战到底做了什么？

这次目标很简单：

> 在 OpenCode 里开发一个贪吃蛇游戏，开发完后推送到 GitHub，再部署到 Vercel。

最后产出包括：

- 一个浏览器可玩的贪吃蛇
- GitHub 仓库
- GitHub Pages 地址
- Vercel 生产环境地址

这其实已经是一个完整的小型 AI 开发闭环了。

---

## 四、完整流程图

先看总流程：

```mermaid
flowchart TD
    A[用户在 OpenClaw 提需求] --> B[检查并安装 OpenCode]
    B --> C[配置模型 Provider]
    C --> D[初始化 Git 环境]
    D --> E[创建独立项目目录]
    E --> F[启动 OpenCode]
    F --> G[用 Prompt 让 OpenCode 生成贪吃蛇项目]
    G --> H[本地检查生成文件]
    H --> I[初始化 Git 仓库并提交]
    I --> J[创建 GitHub 仓库]
    J --> K[推送代码到 GitHub]
    K --> L[开启 GitHub Pages]
    K --> M[安装并配置 Vercel CLI]
    M --> N[部署到 Vercel]
    N --> O[返回线上访问链接]
```

如果拆成“职责视角”，会更清楚：

```mermaid
flowchart LR
    U[用户] --> OC1[OpenClaw]
    OC1 --> OCode[OpenCode]
    OC1 --> GH[GitHub]
    OC1 --> V[Vercel]

    OCode --> P[生成 HTML/CSS/JS 项目]
    GH --> R[仓库存档与版本管理]
    V --> D[生产环境部署]
```

---

## 五、步骤拆解：从一句需求到线上链接

### 第一步：准备 OpenCode

真正开始 Coding 之前，先要把 OpenCode 装好。

这里一个很有意思的点是：  
同名的 `opencode` 其实可能对应不同仓库，所以先做了仓库辨认，最后选定了正确的项目线：

- **anomalyco/opencode**

然后完成：

- 安装 CLI
- 清理错误安装版本
- 验证命令可用
- 启动基础配置检查

这一步的意义是：  
**别一上来就写代码，先把“编码 Agent 本体”准备好。**

---

### 第二步：给 OpenCode 配模型

一个编码 Agent 不是装完就能干活，它还需要接 LLM。

这次给 OpenCode 配的是 OpenAI-compatible 模型接口：

- `baseURL`
- `apiKey`
- `model`

核心思路不是“只能接官方 OpenAI”，而是：

> 只要是兼容 OpenAI 协议的 provider，都有机会接进去。

配置完成后，OpenCode 启动时已经能识别出：

- Provider：OpenAI
- Model：GPT-5.3 Codex

这一步其实很关键。  
因为它说明 Agent Coding 不是绑死某一家模型平台，而是可以接进你自己的模型供应体系。

---

### 第三步：初始化 Git 环境

OpenCode 这类工具在 Git 仓库里工作体验更完整，所以先做了：

```bash
git init
```

这样做的意义有两个：

1. 让编码 Agent 处在一个标准项目环境里
2. 为后续提交、推送、部署打基础

---

### 第四步：创建独立项目目录

为了避免代码和其他工作区内容混在一起，单独新建了一个目录：

```bash
my OpenCode
```

这个目录专门放这次 OpenCode 开发出来的代码。

这是一个很简单但很实用的习惯：

- 开发产物分区
- 后续推仓库时更清晰
- 不会把工作区别的文件一起带上

---

### 第五步：启动 OpenCode 并下发任务

接下来不是手写代码，而是直接给 OpenCode 一个明确任务：

- 在当前目录里
- 创建一个完整的浏览器贪吃蛇游戏
- 使用 HTML / CSS / JavaScript
- 支持键盘控制、开始重开、分数、Game Over、响应式布局

也就是说，真正的 coding 是由 OpenCode 执行的。

这一步就已经体现出 Agent Coding 的味道了：

> 人不再给出“函数级”指令，而是给出“产品级”目标。

---

### 第六步：生成本地项目文件

OpenCode 最终生成了三个核心文件：

- `index.html`
- `style.css`
- `script.js`

对应职责也很清楚：

#### `index.html`
负责页面结构：

- 标题
- 分数 HUD
- 开始按钮
- canvas 画布
- overlay 提示层

#### `style.css`
负责视觉表现：

- 页面居中
- 卡片式布局
- 响应式适配
- 游戏面板与按钮样式

#### `script.js`
负责核心逻辑：

- 蛇移动
- 食物生成
- 碰撞检测
- 分数更新
- 游戏结束
- 重新开始

这一步意味着：  
**Agent 已经不是给你“代码片段”，而是生成了一个完整可运行的小应用。**

---

### 第七步：托管到 GitHub

接下来把项目正式放到 GitHub。

流程包括：

1. 初始化本地提交
2. 创建新仓库
3. push 到远程

最终得到仓库：

- `highwind8848-afk/Snake-Game`

这一步的价值不只是“备份代码”，更重要的是：

- 项目从“本地临时产物”变成“正式工程”
- 后续可以继续演进
- 可以接自动化部署
- 可以公开分享

---

### 第八步：开启 GitHub Pages

在 GitHub 仓库有了以后，还顺手开了 GitHub Pages。

得到的页面地址是：

- `https://highwind8848-afk.github.io/Snake-Game/`

这一步有点像“免费静态分发层”。

虽然最终还会用 Vercel，但 GitHub Pages 本身就是一个非常轻量的发布方式。

---

### 第九步：部署到 Vercel

最后把项目发到 Vercel。

过程中遇到一个很真实的问题：

- 本地目录名 `my OpenCode`
- 包含空格和大写
- Vercel 的项目命名规则不接受

于是改成一个合法项目名继续部署，例如：

- `snake-game-highwind`

然后 Vercel 成功完成生产部署，并给出最终可访问链接。

最终线上地址：

- `https://snake-game-highwind.vercel.app`

这一步特别说明一个现实问题：

> Agent Coding 不是永远“一把梭成功”，而是碰到约束后，继续自动调整并完成任务。

这其实正是 Agent 最有价值的地方。

---

## 六、这一套链路为什么有意思？

表面上看，这只是“做了个贪吃蛇”。

但真正有意思的是，**它完整验证了一条 Agent Software Delivery Pipeline**。

也就是：

- 需求输入
- Agent 编码
- Agent 管理项目目录
- Agent 管理 Git
- Agent 创建 GitHub 仓库
- Agent 配置静态发布
- Agent 发到 Vercel
- Agent 返回最终 URL

这已经不是“AI 写代码”，而是：

> **AI 在执行一个小型软件交付流程。**

---

## 七、这一套模式能迁移到什么场景？

贪吃蛇只是 demo，方法论才重要。

这套方式可以直接迁移到很多场景：

### 1）落地页 / 官网
一句话需求 → 生成静态站 → GitHub → Vercel

### 2）工具型网页
比如：
- 计时器
- Todo 应用
- Markdown 预览器
- 图片压缩页面

### 3）活动页 / 小游戏
像这次的：
- 贪吃蛇
- 2048
- 打字游戏
- 抽奖页面

### 4）快速原型开发
当你只是想先验证产品想法，而不是先搭完整工程脚手架时，这条链路尤其快。

---

## 八、这套链路的优点

### 优点 1：快
从需求到线上链接，中间没有大量人工切换上下文。

### 优点 2：闭环
不是只停在“生成代码”，而是直接到“可访问结果”。

### 优点 3：工具分工清晰
- OpenClaw：编排
- OpenCode：编码
- GitHub：托管
- Vercel：上线

### 优点 4：适合做 demo 和 MVP
很多 idea 不值得先手工搭半天工程，Agent 先跑出第一版更高效。

---

## 九、这套链路的限制

当然，也别神化。

### 1）仍然依赖外部凭证
比如：
- GitHub token
- Vercel token
- 模型 API key

### 2）Agent 不是完全零失误
比如这次就遇到了：

- 包源歧义
- 仓库识别偏差
- Vercel 项目名规则
- GitHub / Vercel 连接失败但部署仍成功

这些都需要编排层有补救能力。

### 3）更适合中小型项目
对于大型复杂工程，仍然需要：
- 更严格的 review
- 更明确的架构设计
- 更完整的测试链路

---

## 十、我对 Agent Coding 的一个真实判断

如果问我这次最大的感受是什么，我会说：

> Agent Coding 最有价值的，不是“写代码”本身，而是“把开发链路串起来”。

真正值钱的是这件事：

- 它知道该装什么
- 知道项目该放哪
- 知道什么时候 git init
- 知道什么时候 push 到 GitHub
- 知道怎么发到 Vercel
- 知道最后把链接交回来

这才是“Agent”与“代码补全工具”的本质区别。

代码补全工具是在帮你敲字。  
Agent Coding 是在帮你推进一个任务闭环。

---

## 十一、最终成果

这次最终得到的成果是：

### GitHub 仓库
https://github.com/highwind8848-afk/Snake-Game

### GitHub Pages
https://highwind8848-afk.github.io/Snake-Game/

### Vercel 部署链接
https://snake-game-highwind.vercel.app

也就是说，一句“帮我做一个贪吃蛇游戏”，最后落到了真实可访问的线上结果。

---

## 十二、结语

如果你之前对 Agent Coding 的理解还停留在：

- AI 帮我补补代码
- AI 帮我生成个页面
- AI 帮我写个函数

那建议你试试把它往前再推一步：

> 让 Agent 帮你把“开发 → 托管 → 部署”这条链路打通。

一旦你体验过这种流程，感觉会很明显：

- 不是 AI 更聪明了
- 而是 AI 开始真正参与“交付”

这才是 Agent Coding 真正开始变得有意思的地方。
