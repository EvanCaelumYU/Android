# Task A: Global State And Main Flow Prompt

## 任务定位

A 任务负责项目的主流程骨架：全局状态、首页加入执行、执行页展示任务、子任务状态更新、进度计算和本地持久化。

不要新增页面，不要新增底部导航项，不要重做 UI。

## A 任务负责文件

优先修改：

```text
src/app/context/AppContext.tsx
src/app/pages/HomePage.tsx
src/app/pages/ExecutePage.tsx
```

必要时可以新增：

```text
src/app/types/domain.ts
src/app/utils/storage.ts
src/app/utils/progress.ts
src/app/data/mockProjects.ts
```

需要先阅读但尽量少改：

```text
src/app/routes.tsx
src/app/components/MobileShell.tsx
src/app/components/BottomNavBar.tsx
src/app/pages/RadarPage.tsx
src/app/pages/SkillPage.tsx
src/app/pages/CalendarPage.tsx
```

## A 任务目标

实现这条主链路：

```text
HomePage 点击加入执行
→ AppContext 创建 ExecutionProject
→ ExecutePage 读取并展示该项目
→ 用户切换子任务状态
→ 项目 progress 自动更新
→ localStorage 持久化
→ 刷新页面后数据仍存在
```

## 给 Codex 的 A 任务提示词

```text
你正在完成 Premium Mobile Home Screen 项目的 A 任务。

项目技术栈：
React + TypeScript + Vite + Capacitor Android。

当前要求：
1. 不新增页面。
2. 不新增底部导航项。
3. 不重做视觉设计。
4. 保持当前移动端深绿色、毛玻璃、卡片式视觉风格。
5. 在现有文件结构上实现主流程。

我负责的 A 任务：
全局状态、首页到执行页主流程、本地持久化、任务状态更新和进度计算。

请先阅读以下文件：
- src/app/routes.tsx
- src/app/context/AppContext.tsx
- src/app/pages/HomePage.tsx
- src/app/pages/ExecutePage.tsx
- src/app/pages/RadarPage.tsx
- src/app/pages/SkillPage.tsx
- src/app/pages/CalendarPage.tsx

实现要求：
1. 扩展 AppContext，但保持已有方法兼容：
   - addExecutionProject
   - addCalendarItem
   - isProjectInExecution
   - isItemInCalendar
2. 为执行项目增加子任务数据结构。
3. 增加 updateSubtaskStatus(projectId, subtaskId, status)。
4. 子任务状态支持 todo、doing、done。
5. 项目 progress 根据子任务完成情况自动计算。
6. executionProjects 和 calendarItems 使用 localStorage 持久化。
7. HomePage 点击加入执行后，ExecutePage 能看到对应项目。
8. ExecutePage 能展示任务链、子任务、AI 工具、提示词、交付物和进度。
9. ExecutePage 中能切换子任务状态。
10. 刷新页面后执行任务仍存在。

实现约束：
1. 不要把真实大模型调用写进 HomePage 或 ExecutePage。
2. 如果需要示例任务，使用 mock 数据或 helper 函数生成。
3. 不要破坏 RadarPage、SkillPage、CalendarPage 现有调用。
4. 不要提交 node_modules、dist、APK、local.properties、.env。

推荐新增文件：
- src/app/types/domain.ts：放统一类型
- src/app/utils/storage.ts：封装 localStorage JSON 读写
- src/app/utils/progress.ts：计算项目进度
- src/app/data/mockProjects.ts：放首页默认执行项目模板

验收标准：
1. npm run build 通过。
2. 打开 / 后点击首页加入执行按钮，跳转或进入 /execute 后可以看到新任务。
3. 在 /execute 修改子任务状态后，进度会变化。
4. 刷新浏览器后任务仍然存在。
5. 当前 /radar、/skill、/calendar 页面不报错。

请你先给出简短实现计划，然后直接修改代码，最后运行 npm run build 验证。
```

## A 任务完成后的检查命令

```powershell
npm run build
```

Android 验证命令：

```powershell
npm run build
npx cap sync android
cd android
.\gradlew.bat :app:assembleDebug --no-daemon
```

## A 任务边界

A 任务不负责：

- 真实大模型 API 调用。
- 后端数据库。
- RadarPage 机会页完整数据化。
- SkillPage 能力缺口页完整数据化。
- CalendarPage 日程页整体重构。
- 新增 Profile 路由。

A 任务只需要保证主状态和 Home → Execute 的闭环稳定，给 B、C、D 任务提供可复用的数据基础。

