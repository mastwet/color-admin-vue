# Color Admin Vue

Vue 3 复刻版 [Color Admin](https://seantheme.com/color-admin/admin/html/index_v3.html) 管理后台模板。

基于 Vue 3 + Vite + Tailwind CSS 4 构建，包含 **87+ 页面**，完整覆盖原版所有子页面。

## 预览

```bash
npm install
npm run dev
```

访问 http://localhost:3000

## 技术栈

| 技术 | 版本 |
|------|------|
| Vue 3 | ^3.5.0 |
| Vite | ^6.3.0 |
| Tailwind CSS | ^4.1.0 |
| Vue Router | ^4.5.0 |
| ApexCharts | ^5.10.0 |
| Chart.js | ^4.5.1 |
| FullCalendar | ^6.1.21 |

## 特性

- **87+ 页面** — 完整覆盖原版 Color Admin 所有子页面
- **深色/浅色模式** — 一键切换，localStorage 持久化
- **12 种主题色** — Teal、Blue、Red、Purple 等可选
- **中英文 i18n** — 513 个翻译 key，侧边栏全覆盖
- **路由懒加载** — 主包仅 22KB，按需加载
- **响应式布局** — 移动端侧边栏自动收起
- **FullCalendar** — 日历组件，支持拖拽事件
- **ApexCharts + Chart.js** — 双图表库支持

## 项目结构

```
src/
├── assets/           # CSS 全局样式
├── components/       # 公共组件
│   ├── ai/           # AI Chat 组件
│   ├── email/        # 邮箱组件
│   ├── ui/           # UI 基础组件
│   └── ...
├── composables/      # 组合式函数
│   ├── useI18n.js    # 国际化
│   └── useTheme.js   # 主题切换
├── layouts/          # 布局组件
├── locales/          # 翻译文件 (en.json / zh.json)
├── router/           # 路由配置
└── views/            # 页面视图
    ├── auth/         # 登录注册
    ├── email/        # 邮件系统
    ├── pages/        # Page Options 布局变体
    ├── pos/          # POS 系统
    ├── tables/       # 表格变体
    └── ui/           # UI Elements 展示
```

## 已实现页面

### Dashboard
- Dashboard v1 / v2 / v3

### AI Studio
- AI Chat、AI Image Generator

### Email
- Inbox、Compose、Detail
- System Template、Newsletter Template

### UI Elements (18 页)
- General、Typography、Tabs & Accordions、Buttons、Icons 等

### Form (10 页)
- Elements、Plugins、Slider、Validation、Wizards、WYSIWYG、X-Editable、File Upload、Summernote、Dropzone

### Tables (12 页)
- Basic Tables、Managed Tables (Default/Buttons/ColReorder/Fixed Column/Header/KeyTable/Responsive/RowReorder/Scroller/Select/Combination)

### POS System (5 页)
- Customer Order、Kitchen Order、Counter Checkout、Table Booking、Menu Stock

### Charts (4 页)
- Apex Chart、Chart JS、Flot Chart、d3 Chart

### Extra (15 页)
- Timeline、Invoice、Profile、Messenger、Orders/Products、Data Management、File Manager、Scrum Board、Pricing、Settings、Coming Soon、Search Results、404 Error、Cookie Banner

### Page Options (18 页)
- Blank、Footer、Sidebar 变体、Menu 变体、Boxed Layout 等

### Auth (4 页)
- Login v1/v2/v3、Register v3

### 其他
- Calendar、Vector Map、Google Map、Gallery v1/v2、Widgets、Landing Page、Helper CSS

## 构建

```bash
# 开发
npm run dev

# 生产构建
npm run build

# 预览构建产物
npm run preview
```

## License

MIT
