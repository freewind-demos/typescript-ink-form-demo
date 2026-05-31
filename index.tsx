// 从 ink-form 引入声明式表单组件与类型定义
import { Form, type FormProps } from 'ink-form'
// 从 ink 引入终端渲染入口
import { render } from 'ink'

// 下拉选项：演示 select / boolean 字段
const deployTargetOptions = [
  { label: '开发环境 (dev)', value: 'dev' },
  { label: '预发环境 (staging)', value: 'staging' },
  { label: '生产环境 (prod)', value: 'prod' },
]

// 表单结构：覆盖 ink-form 支持的主要字段类型
const formConfig: FormProps = {
  form: {
    title: 'CLI 项目初始化',
    sections: [
      {
        title: '文本字段',
        fields: [
          {
            type: 'string',
            name: 'projectName',
            label: '项目名称',
            initialValue: 'my-cli-app',
            required: true,
            description: '只能包含字母、数字和连字符',
          },
          {
            type: 'string',
            name: 'apiToken',
            label: 'API Token（掩码输入）',
            mask: '*',
            placeholder: '粘贴 token',
          },
          {
            type: 'string',
            name: 'repoUrl',
            label: '仓库地址（URL 校验）',
            regex:
              /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_+.~#?&/=]*)$/,
            placeholder: 'https://github.com/user/repo',
          },
        ],
      },
      {
        title: '数值字段',
        fields: [
          {
            type: 'integer',
            name: 'port',
            label: '本地端口',
            initialValue: 3000,
            min: 1024,
            max: 65535,
            step: 1,
          },
          {
            type: 'float',
            name: 'coverageThreshold',
            label: '测试覆盖率阈值',
            initialValue: 0.8,
            min: 0,
            max: 1,
            step: 0.05,
          },
        ],
      },
      {
        title: '选择与布尔字段',
        fields: [
          {
            type: 'select',
            name: 'deployTarget',
            label: '默认部署目标',
            options: deployTargetOptions,
            initialValue: 'dev',
          },
          {
            type: 'boolean',
            name: 'enableCi',
            label: '启用 CI 流水线',
            initialValue: true,
          },
        ],
      },
      {
        title: '操作说明',
        description: [
          '方向键 ↑↓ 在字段间移动，Enter 进入编辑或确认。',
          '文本字段直接输入；整数/浮点用 ↑↓ 调整；select 用 ↑↓ 选择。',
          '编辑完成后再次 Enter 提交整表；Ctrl+C 取消。',
        ],
        fields: [],
      },
    ],
  },
}

// 启动声明式 Form 组件，提交后在终端打印结果
render(
  <Form
    {...formConfig}
    onSubmit={(values) => {
      // 提交成功：打印结构化结果，便于观察各字段返回值
      console.log('\n提交结果：')
      console.log(JSON.stringify(values, null, 2))
    }}
  />,
)
