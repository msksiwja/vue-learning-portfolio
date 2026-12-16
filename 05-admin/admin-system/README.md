# Vue3 后台管理系统

> 零基础 Vue3 学习计划 · 第 10–12 周综合项目（项目 D）
> 简历可写项目：登录鉴权 + 路由守卫 + 用户管理 CRUD + 数据看板

## 演示账号

| 用户名 | 密码 |
|---|---|
| `admin` | `123456` |
| `demo` | `123456` |

## 技术栈

- Vue 3（Composition API / `<script setup>`）
- Vite 6
- Vue Router 4（hash 模式 + 全局前置守卫）
- Pinia（登录状态 + 用户数据）
- Element Plus（表格、表单、弹窗、菜单、消息提示）
- Axios（已封装，本项目的演示数据走 localStorage，接口可直接替换）
- ECharts（角色分布饼图 + 近 7 天新增柱状图）

## 功能清单

- [x] 登录页：表单校验、假登录、token 存 localStorage
- [x] 路由守卫：未登录跳登录页、已登录不回登录页
- [x] 后台布局：侧边栏菜单 + 面包屑 + 退出登录
- [x] 用户管理：搜索（姓名/邮箱/电话）、角色与状态筛选、分页
- [x] 新增 / 编辑：弹窗表单 + 校验 + 删除二次确认
- [x] 数据看板：统计卡片 + ECharts 双图表 + 最近用户列表
- [x] 数据持久化：localStorage，刷新不丢；一键恢复演示数据
- [x] 404 页面

## 本地启动

需要 Node.js 18+（推荐 20/22）。

```bash
cd 05-admin/admin-system
npm install
npm run dev
```

打开终端里显示的地址（通常是 `http://localhost:5173`）。

## 生产构建与预览

> 注意：构建产物用了 ES module，`file://` 双击打开会被浏览器 CORS 拦截，
> **必须用本地服务器查看**。

```bash
npm run build      # 产物在 dist/
npm run preview    # 本地预览构建产物
```

## 部署到 Vercel

1. 把本目录单独推到 GitHub 仓库（或作为 monorepo 的子目录）。
2. 打开 [vercel.com](https://vercel.com) → Import Git Repository → 选中仓库。
3. Framework Preset 选 **Vite**。
4. 如果项目在子目录：把 Root Directory 设为 `05-admin/admin-system`。
5. Build Command 填 `npm run build`，Output Directory 填 `dist`。
6. 点 Deploy，拿到 `https://xxx.vercel.app` 公网链接。

> hash 路由（URL 里带 `#`）的好处：刷新页面不会 404，Vercel 不需要配置重写规则。

## 目录结构

```
src/
├── main.js                 # 入口：注册 Pinia / Router / Element Plus / 图标
├── router/index.js         # 路由表 + 全局守卫
├── stores/
│   ├── user.js             # token / 登录 / 退出
│   └── users.js            # 用户数据 CRUD + localStorage 持久化
├── layout/MainLayout.vue   # 侧边栏 + 顶栏 + 子路由出口
├── views/
│   ├── LoginView.vue       # 登录页
│   ├── DashboardView.vue   # 数据看板
│   ├── UserView.vue        # 用户管理
│   └── NotFoundView.vue    # 404
└── style.css               # 全局样式
```

## 如何写进简历

> **后台管理系统** ｜ Vue3 + Vite + Vue Router + Pinia + Element Plus + ECharts
> - 独立完成从登录鉴权、路由守卫到业务模块 CRUD 的全流程开发
> - 使用 Pinia 管理跨页面状态，localStorage 实现无后端的数据持久化
> - 基于 Element Plus 实现表格分页、表单校验、弹窗交互，ECharts 实现数据可视化
> - 通过 Vercel 部署上线，项目地址：https://xxx.vercel.app

把最后一行换成你自己的真实链接，并把「独立完成了什么、遇到什么问题、怎么解决的」准备成 3 分钟口述。
