import { THEMES } from '../themes'
import html2canvas from 'html2canvas'
import { jsPDF } from 'jspdf'

function Toolbar({ currentTheme, onThemeChange }) {
  const handleExportPDF = async () => {
    const pages = document.querySelectorAll('[id^="preview-page"]')
    if (pages.length === 0) return

    try {
      const pageNumbers = document.querySelectorAll('.page-number, .page-number-preview')
      pageNumbers.forEach(el => {
        el.style.display = 'none'
      })

      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      })

      const imgWidth = 210
      const imgHeight = 297

      for (let i = 0; i < pages.length; i++) {
        const page = pages[i]
        
        const canvas = await html2canvas(page, {
          scale: 2,
          useCORS: true,
          logging: false,
          backgroundColor: '#ffffff',
        })

        const imgData = canvas.toDataURL('image/png')
        
        if (i > 0) {
          pdf.addPage()
        }
        
        pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight)
      }

      pageNumbers.forEach(el => {
        el.style.display = ''
      })

      pdf.save('resume.pdf')
    } catch (error) {
      console.error('Failed to export PDF:', error)
      
      const pageNumbers = document.querySelectorAll('.page-number, .page-number-preview')
      pageNumbers.forEach(el => {
        el.style.display = ''
      })
      
      alert('导出PDF失败，请重试')
    }
  }

  return (
    <div className="toolbar">
      <h1>Markdown 简历生成器</h1>
      <div className="toolbar-controls">
        <div className="theme-selector">
          <label htmlFor="theme-select">主题:</label>
          <select
            id="theme-select"
            value={currentTheme}
            onChange={(e) => onThemeChange(e.target.value)}
          >
            {Object.entries(THEMES).map(([key, theme]) => (
              <option key={key} value={key}>
                {theme.name}
              </option>
            ))}
          </select>
        </div>
        <button
          className="export-btn"
          onClick={handleExportPDF}
        >
          导出 PDF
        </button>
      </div>
    </div>
  )
}

export default Toolbar
