import { useState, useEffect } from 'react'
import './App.css'
import MarkdownEditor from './components/MarkdownEditor'
import PreviewPanel from './components/PreviewPanel'
import Toolbar from './components/Toolbar'
import { THEMES, DEFAULT_THEME } from './themes'
import { saveToLocalStorage, loadFromLocalStorage } from './utils/storage'

const DEFAULT_MARKDOWN = `# 张三
## 高级前端工程师

📧 zhangsan@example.com | 📱 138-0000-0000 | 🌐 github.com/zhangsan

---

## 教育背景

**清华大学** | 计算机科学与技术 | 硕士学位 | 2018 - 2021
- GPA: 3.8/4.0
- 研究方向：前端性能优化与用户体验

---

## 工作经验

### 高级前端工程师
**阿里巴巴集团** | 2021 - 至今
- 负责核心业务系统的前端架构设计与开发
- 主导前端性能优化，页面加载速度提升40%
- 带领5人团队完成多个重要项目的交付

### 前端开发工程师
**字节跳动** | 2019 - 2021
- 参与抖音Web版的开发与维护
- 实现复杂的动画效果和交互逻辑
- 优化移动端适配和用户体验

---

## 技能专长

- **前端框架**: React, Vue, Angular, Next.js
- **编程语言**: JavaScript/TypeScript, Python, Go
- **工具链**: Webpack, Vite, Babel, ESLint
- **数据可视化**: D3.js, ECharts, Chart.js
- **版本控制**: Git, GitHub, GitLab

---

## 项目经历

### 电商平台前端重构
**阿里巴巴** | 2022
- 使用React 18 + TypeScript重构旧版电商系统
- 实现微前端架构，支持独立部署
- 页面加载速度提升50%，用户转化率提升15%

### 数据可视化大屏
**字节跳动** | 2020
- 设计并实现实时数据监控大屏
- 使用D3.js和WebSocket实现数据实时更新
- 支持多种图表类型和自定义主题

---

## 荣誉奖项

- 2022年度阿里巴巴优秀员工
- 2021届清华大学优秀毕业生
- 2020年全国大学生程序设计竞赛金奖
`

function App() {
  const [markdown, setMarkdown] = useState(() => {
    return loadFromLocalStorage('markdown_content', DEFAULT_MARKDOWN)
  })
  const [currentTheme, setCurrentTheme] = useState(() => {
    return loadFromLocalStorage('current_theme', DEFAULT_THEME)
  })

  useEffect(() => {
    saveToLocalStorage('markdown_content', markdown)
  }, [markdown])

  useEffect(() => {
    saveToLocalStorage('current_theme', currentTheme)
  }, [currentTheme])

  const handleThemeChange = (themeName) => {
    if (THEMES[themeName]) {
      setCurrentTheme(themeName)
    }
  }

  return (
    <div className="app">
      <Toolbar 
        currentTheme={currentTheme}
        onThemeChange={handleThemeChange}
      />
      <div className="main-content">
        <MarkdownEditor 
          markdown={markdown}
          onMarkdownChange={setMarkdown}
        />
        <PreviewPanel 
          markdown={markdown}
          theme={currentTheme}
        />
      </div>
    </div>
  )
}

export default App
