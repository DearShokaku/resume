import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { THEMES } from '../themes'

const PAGE_BREAK_MARKER = '---page---'

function PreviewPanel({ markdown, theme }) {
  const themeInfo = THEMES[theme] || THEMES.academic

  const splitByPageBreaks = (content) => {
    if (!content.includes(PAGE_BREAK_MARKER)) {
      return [{ content, isFirstPage: true }]
    }

    const parts = content.split(new RegExp(`\\s*${PAGE_BREAK_MARKER}\\s*`, 'g'))
    return parts.map((part, index) => ({
      content: part.trim(),
      isFirstPage: index === 0
    })).filter(page => page.content.length > 0)
  }

  const pages = splitByPageBreaks(markdown)

  const renderPage = (page, index) => (
    <div 
      key={index} 
      className="a4-page" 
      id={`preview-page-${index}`}
    >
      <div className={`preview-content ${themeInfo.className}`}>
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            h1: ({ children }) => <h1>{children}</h1>,
            h2: ({ children }) => <h2>{children}</h2>,
            h3: ({ children }) => <h3>{children}</h3>,
            p: ({ children }) => <p>{children}</p>,
            ul: ({ children }) => <ul>{children}</ul>,
            ol: ({ children }) => <ol>{children}</ol>,
            li: ({ children }) => <li>{children}</li>,
            hr: () => <hr />,
            strong: ({ children }) => <strong>{children}</strong>,
            em: ({ children }) => <em>{children}</em>,
            blockquote: ({ children }) => <blockquote>{children}</blockquote>,
            code: ({ className, children }) => {
              const match = /language-(\w+)/.exec(className || '')
              return (
                <code className={className}>
                  {children}
                </code>
              )
            },
            pre: ({ children }) => <pre>{children}</pre>,
            a: ({ href, children }) => (
              <a href={href} target="_blank" rel="noopener noreferrer">
                {children}
              </a>
            ),
            table: ({ children }) => (
              <table style={{ width: '100%', borderCollapse: 'collapse', margin: '10px 0' }}>
                {children}
              </table>
            ),
            thead: ({ children }) => <thead>{children}</thead>,
            tbody: ({ children }) => <tbody>{children}</tbody>,
            tr: ({ children }) => <tr>{children}</tr>,
            th: ({ children }) => (
              <th style={{ 
                border: '1px solid #ddd', 
                padding: '8px', 
                textAlign: 'left',
                backgroundColor: '#f5f5f5'
              }}>
                {children}
              </th>
            ),
            td: ({ children }) => (
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                {children}
              </td>
            ),
          }}
        >
          {page.content}
        </ReactMarkdown>
      </div>
      <div className="page-number page-number-preview">
        第 {index + 1} 页 / 共 {pages.length} 页
      </div>
    </div>
  )

  return (
    <div className="preview-container">
      {pages.map((page, index) => renderPage(page, index))}
    </div>
  )
}

export default PreviewPanel
