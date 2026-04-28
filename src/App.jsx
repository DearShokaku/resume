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
- 主修课程：分布式系统、机器学习、计算机网络、数据结构与算法

**北京大学** | 软件工程 | 学士学位 | 2014 - 2018
- GPA: 3.9/4.0
- 专业排名：前5%
- 获得国家奖学金、优秀毕业生称号

---

## 工作经验

### 高级前端工程师
**阿里巴巴集团** | 2021 - 至今
- 负责核心业务系统的前端架构设计与开发
- 主导前端性能优化，页面加载速度提升40%
- 带领5人团队完成多个重要项目的交付
- 制定前端技术规范和代码审查标准
- 参与技术选型和架构评审工作

### 前端开发工程师
**字节跳动** | 2019 - 2021
- 参与抖音Web版的开发与维护
- 实现复杂的动画效果和交互逻辑
- 优化移动端适配和用户体验
- 负责性能监控和错误追踪系统的前端实现
- 参与组件库的开发和维护工作

### 前端实习生
**腾讯科技** | 2018 - 2019
- 参与微信小程序的开发
- 负责H5活动页面的开发
- 学习并实践前端工程化最佳实践

---page---

## 技能专长

### 前端技术栈
- **框架**: React, Vue 3, Angular, Next.js, Nuxt.js
- **语言**: JavaScript/TypeScript, HTML5, CSS3/Sass/Less
- **状态管理**: Redux, MobX, Vuex, Pinia, Zustand
- **构建工具**: Webpack, Vite, Rollup, Parcel
- **测试工具**: Jest, Cypress, Playwright, React Testing Library

### 后端与其他
- **编程语言**: Python, Go, Node.js, Java
- **数据库**: MySQL, PostgreSQL, MongoDB, Redis
- **云服务**: AWS, 阿里云, Docker, Kubernetes
- **其他**: Git, CI/CD, Nginx, 性能优化

### 数据可视化
- **图表库**: D3.js, ECharts, Chart.js, AntV
- **大屏展示**: 实时数据监控、数据看板
- **地图可视化**: 百度地图、高德地图API

### 个人能力
- 优秀的问题分析和解决能力
- 良好的团队协作和沟通能力
- 持续学习新技术的热情
- 英文读写能力优秀

---

## 项目经历

### 电商平台前端重构
**阿里巴巴** | 2022
- 使用React 18 + TypeScript重构旧版电商系统
- 实现微前端架构，支持独立部署
- 页面加载速度提升50%，用户转化率提升15%
- 引入性能监控系统，首屏加载时间从3s降低到1.2s

### 数据可视化大屏
**字节跳动** | 2020
- 设计并实现实时数据监控大屏
- 使用D3.js和WebSocket实现数据实时更新
- 支持多种图表类型和自定义主题
- 支持多端适配（PC、iPad、手机）

---page---

### 智能客服系统
**阿里巴巴** | 2021
- 设计并实现智能客服的前端界面
- 集成NLP智能对话能力
- 支持多轮对话和上下文理解
- 客服满意度提升20%

### 移动端性能优化项目
**字节跳动** | 2020
- 主导移动端H5页面性能优化
- 使用PWA技术提升离线体验
- 实现图片懒加载和资源预加载
- 页面加载速度提升60%

### 企业级组件库
**个人开源项目** | 2019 - 至今
- 基于React开发的企业级UI组件库
- 包含50+常用组件
- GitHub Stars: 2000+
- 持续维护和版本迭代

---

## 荣誉奖项

### 企业奖项
- 2022年度阿里巴巴优秀员工
- 2021年度字节跳动技术创新奖
- 2020年度腾讯优秀实习生

### 学术奖项
- 2021届清华大学优秀毕业生
- 2020年国家奖学金
- 2019年全国大学生程序设计竞赛金奖
- 2018年ACM-ICPC亚洲区域赛银牌

### 其他
- 2022年阿里云天池大赛Top 10
- 2021年GitHub Arctic Code Vault贡献者
- 技术博客累计阅读量100万+

---

## 自我评价

我是一名拥有5年以上经验的前端工程师，热爱技术，追求卓越。擅长React生态和前端架构设计，有丰富的大型项目开发经验。注重代码质量和用户体验，善于团队协作和技术分享。

期待能够加入一个充满活力的团队，共同创造优秀的产品。

---

## 联系方式

- 📧 邮箱：zhangsan@example.com
- 📱 手机：138-0000-0000
- 🌐 GitHub：github.com/zhangsan
- 💼 LinkedIn：linkedin.com/in/zhangsan
- 📝 技术博客：blog.zhangsan.dev
- 🏠 地址：北京市海淀区中关村

> 期待与您的合作！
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
