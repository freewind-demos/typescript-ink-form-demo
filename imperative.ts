// 从 ink-form 引入命令式 openForm API 与类型
import { openForm, type FormProps } from 'ink-form'

// 精简表单：专门演示 openForm 的 Promise 用法
const quickSetupForm: FormProps = {
  form: {
    title: '快速创建分支（命令式 API）',
    sections: [
      {
        title: '分支信息',
        fields: [
          {
            type: 'string',
            name: 'branchName',
            label: '分支名',
            initialValue: 'feature/ink-form-demo',
            required: true,
          },
          {
            type: 'boolean',
            name: 'pushToRemote',
            label: '创建后立即 push',
            initialValue: false,
          },
        ],
      },
    ],
  },
}

// 异步 IIFE：await openForm，适合在非 React 入口或脚本中调用
;(async () => {
  // openForm 会接管终端，用户提交或取消后 resolve
  const result = await openForm(quickSetupForm)

  // 与声明式 onSubmit 一样，得到字段名 → 值的映射
  console.log('\nopenForm 返回：')
  console.log(JSON.stringify(result, null, 2))
})()
