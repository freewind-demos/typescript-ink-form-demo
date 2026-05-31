# ink-form Demo

## 简介

这个 Demo 演示 [ink-form](https://www.npmjs.com/package/ink-form) 在终端里构建交互式表单：文本、数值、下拉、布尔等字段，以及声明式 `Form` 与命令式 `openForm` 两种用法。

## 快速开始

### 环境要求

- Node.js 20+
- pnpm 9+

### 安装

```bash
pnpm install
```

### 运行

声明式 Form 组件（主 Demo，字段类型最全）：

```bash
pnpm start
```

命令式 openForm API（Promise 风格，适合脚本）：

```bash
pnpm run imperative
```

类型检查：

```bash
pnpm run typecheck
```

## 注意事项

- ink-form 2.x 为纯 ESM，本项目 `"type": "module"` 并用 `tsx` 直接运行 TypeScript。
- 交互在终端内进行，需支持 ANSI 的真实 TTY；在部分 IDE 集成终端里体验最佳。
- v2 移除了 multiselect（依赖不支持 ESM）；本 Demo 演示 string / integer / float / select / boolean。
- 提交成功后程序会打印 JSON 结果并退出；Ctrl+C 可中途取消。

## 教程

### 1. ink-form 是什么

ink-form 基于 [Ink](https://github.com/vadimdemedes/ink)（React 渲染到终端）。它把「多段、多类型、可校验」的表单交互封装成配置驱动，避免手写 Tab/方向键/Enter 的状态机。

两种入口：

- **声明式**：`render(<Form form={...} onSubmit={...} />)`，与 Ink 应用集成。
- **命令式**：`await openForm({ form: ... })`，适合一次性脚本。

### 2. Demo 原理

`index.tsx` 定义 `FormProps`：

- `form.title`：表单标题
- `form.sections[]`：分组；每组有 `title`、`fields`，也可只有 `description` 当说明页
- 每个 `field` 用 `type` 区分行为：`string`、`integer`、`float`、`select`、`boolean`

用户填完后 `onSubmit` 收到 `{ [fieldName]: value }`。

`imperative.ts` 用更少的字段展示同一结构如何通过 `openForm` 以 Promise 返回结果。

### 3. 关键代码解读

表单配置骨架：

```tsx
const formConfig: FormProps = {
  form: {
    title: 'CLI 项目初始化',
    sections: [
      {
        title: '文本字段',
        fields: [
          { type: 'string', name: 'projectName', label: '项目名称', required: true },
        ],
      },
    ],
  },
}
```

声明式挂载：

```tsx
render(
  <Form
    {...formConfig}
    onSubmit={(values) => console.log(values)}
  />,
)
```

命令式调用：

```ts
const result = await openForm(formConfig)
```

常用字段能力（见 `index.tsx`）：

- `string`：`initialValue`、`mask`、`placeholder`、`required`、`regex`
- `integer` / `float`：`min`、`max`、`step`
- `select`：`options: { label, value }[]`
- `boolean`：是/否切换

### 4. 操作指南

1. 运行 `pnpm start`。
2. 用 ↑↓ 在字段间移动，Enter 进入当前字段。
3. 按字段类型输入或调整值，Enter 确认该字段。
4. 全部填完后再次 Enter 提交，终端输出 JSON。
5. 对比运行 `pnpm run imperative`，感受 `openForm` 在短脚本中的用法。

更多 API 见官方文档：<https://lukasbach.github.io/ink-form/>
