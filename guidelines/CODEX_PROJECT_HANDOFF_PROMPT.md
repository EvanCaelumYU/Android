# Codex Project Handoff Prompt

## 用法

新同学打开本项目后，可以把下面整段提示词复制给 Codex。它用于统一项目背景、技术栈、页面边界、关键文件路径和验收标准。

## 完整接手提示词

```text
你正在接手一个 React + TypeScript + Vite + Capacitor Android 项目，项目名是 Premium Mobile Home Screen。

项目定位：
这是一个移动端“AI 生涯任务编排助手”。当前已有高保真前端页面和 Capacitor Android 工程，目标不是新增页面，而是在现有页面和文件结构基础上，把静态界面改造成可运行、可交互、可构建 APK 的应用。

核心原则：
1. 不新增页面。
2. 不新增底部导航项。
3. 不重做视觉设计。
4. 保留当前深绿色、毛玻璃、移动端容器、底部导航和卡片风格。
5. 优先让现有 5 个已注册页面形成真实任务闭环。
6. 代码必须能通过 npm run build。
7. Android 构建前需要执行 npm run build 和 npx cap sync android。

当前技术栈：
- React + TypeScript
- Vite
- React Router
- Capacitor Android
- Tailwind CSS / CSS modules style files
- 当前没有后端，短期可以使用 localStorage 和 mock 数据实现演示闭环

核心页面与路由：
- / 对应 src/app/pages/HomePage.tsx
- /radar 对应 src/app/pages/RadarPage.tsx
- /execute 对应 src/app/pages/ExecutePage.tsx
- /skill 对应 src/app/pages/SkillPage.tsx
- /calendar 对应 src/app/pages/CalendarPage.tsx

注意：
src/app/pages/ProfilePage.tsx 当前存在，但没有在 src/app/routes.tsx 注册。本轮不要为了 Profile 新增页面或导航项，先保证已注册 5 页可用。

产品闭环：
首页 / 机会页 / 缺口页
→ 用户点击加入执行、发起补足或加入日程
→ 数据写入全局状态
→ 执行页展示任务链、子任务、AI 工具、提示词和进度
→ 用户更新子任务状态
→ 进度自动变化
→ 日程页展示相关计划
→ 刷新页面后核心数据不丢失

核心关键文件：
- package.json：项目脚本和依赖
- capacitor.config.json：Capacitor 配置，webDir 是 dist
- vite.config.ts：Vite 配置和路径别名
- src/main.tsx：React 入口
- src/app/App.tsx：应用 Provider 和 RouterProvider 入口
- src/app/routes.tsx：当前路由定义，不要随意新增页面
- src/app/context/AppContext.tsx：全局状态，优先在这里扩展执行任务、日程、持久化和状态更新
- src/app/components/MobileShell.tsx：移动端外壳和 Outlet
- src/app/components/BottomNavBar.tsx：底部导航，不要新增导航项
- src/app/pages/HomePage.tsx：首页
- src/app/pages/RadarPage.tsx：机会页
- src/app/pages/SkillPage.tsx：能力缺口页
- src/app/pages/ExecutePage.tsx：执行页
- src/app/pages/CalendarPage.tsx：日程页
- android/build.gradle：Android 顶层构建配置，已包含 Kotlin stdlib 冲突修复
- android/app/build.gradle：Android app 模块配置
- android/gradle.properties：Gradle 配置
- README.md：运行和构建说明

建议新增的辅助目录：
- src/app/types：统一业务类型
- src/app/data：mock 数据
- src/app/services：数据服务和 AI 服务
- src/app/utils：localStorage、日期、进度计算等工具

推荐数据结构：
ExecutionProject 表示执行项目。
ExecutionSubtask 表示子任务。
CalendarItem 表示日程项。
Opportunity 表示机会项。
SkillGap 表示能力缺口。

不要让每个页面各自定义一套不同字段。共享数据结构要放到统一文件中。

AI 模块落地原则：
1. 前端不要写真实 API Key。
2. 短期先实现 mock AI，返回固定 JSON，保证 Android 离线可演示。
3. 长期可以通过后端代理调用真实大模型。
4. AI 输出必须是结构化 JSON，不要让页面解析自然语言。
5. 推荐服务函数：
   - generateOpportunities(goal)
   - analyzeSkillGaps(goal)
   - createExecutionPlan(source)

本轮最重要的验收标准：
1. npm run build 通过。
2. 当前 5 个路由页面都能打开。
3. HomePage、RadarPage、SkillPage 至少有入口可以创建执行任务。
4. ExecutePage 能从全局状态读取并展示执行任务。
5. 子任务状态可以切换，项目进度能自动变化。
6. CalendarPage 能显示加入的日程。
7. 刷新后执行任务和日程不丢失。
8. 不提交 node_modules、dist、APK 构建产物、local.properties、.env。

协作要求：
1. 开始前先读 src/app/routes.tsx 和 src/app/context/AppContext.tsx。
2. 修改共享类型或 AppContext 前，确认不会破坏其他页面已有调用。
3. 不删除他人代码，不重写整体结构。
4. 优先做最小可运行闭环，再优化 UI 细节。
5. 完成后运行 npm run build。
```

## A 任务入口

A 任务对应文档是：

```text
guidelines/TASK_A_STATE_AND_MAIN_FLOW_PROMPT.md
```

该任务负责全局状态、首页到执行页主流程、本地持久化和执行任务状态更新。

