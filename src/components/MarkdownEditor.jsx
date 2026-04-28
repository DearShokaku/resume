function MarkdownEditor({ markdown, onMarkdownChange }) {
  const handleChange = (e) => {
    onMarkdownChange(e.target.value)
  }

  return (
    <div className="editor-container">
      <div className="editor-header">
        Markdown 编辑器
      </div>
      <textarea
        className="editor"
        value={markdown}
        onChange={handleChange}
        placeholder="在此输入 Markdown 内容..."
        spellCheck={false}
      />
    </div>
  )
}

export default MarkdownEditor
