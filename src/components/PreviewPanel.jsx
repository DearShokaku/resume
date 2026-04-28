import { useState, useEffect, useRef, useCallback } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { THEMES } from '../themes'

const A4_HEIGHT_MM = 297
const PADDING_MM = 20
const CONTENT_HEIGHT_MM = A4_HEIGHT_MM - 2 * PADDING_MM

function PreviewPanel({ markdown, theme }) {
  const themeInfo = THEMES[theme] || THEMES.academic
  const [pages, setPages] = useState([{ content: markdown, pageNum: 1 }])
  const containerRef = useRef(null)
  const measureRef = useRef(null)

  const splitContentIntoPages = useCallback((content) => {
    if (!content.trim()) {
      return [{ content: '', pageNum: 1 }]
    }

    const sections = content.split(/(?=^#{1,3}\s)/gm)
    const result = []
    let currentPage = ''
    let currentHeight = 0

    const estimatedHeightPerLine = 6
    const paddingLines = 3

    sections.forEach((section) => {
      if (!section.trim()) return

      const lines = section.trim().split('\n').length
      const sectionHeight = (lines + paddingLines) * estimatedHeightPerLine

      if (currentHeight + sectionHeight > CONTENT_HEIGHT_MM && currentPage) {
        result.push({ content: currentPage.trim(), pageNum: result.length + 1 })
        currentPage = section
        currentHeight = sectionHeight
      } else {
        currentPage += (currentPage ? '\n\n' : '') + section
        currentHeight += sectionHeight
      }
    })

    if (currentPage.trim()) {
      result.push({ content: currentPage.trim(), pageNum: result.length + 1 })
    }

    return result.length > 0 ? result : [{ content: markdown, pageNum: 1 }]
  }, [markdown])

  useEffect(() => {
    const newPages = splitContentIntoPages(markdown)
    setPages(newPages)
  }, [markdown, splitContentIntoPages])

  const renderPage = (page, index) => (
    <div 
      key={index} 
      className="a4-page" 
      id={index === 0 ? 'preview-page' : `preview-page-${index}`}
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
      {pages.length > 1 && (
        <div className="page-number">
          第 {page.pageNum} 页 / 共 {pages.length} 页
        </div>
      )}
    </div>
  )

  return (
    <div className="preview-container" ref={containerRef}>
      {pages.map((page, index) => renderPage(page, index))}
    </div>
  )
}

export default PreviewPanel
