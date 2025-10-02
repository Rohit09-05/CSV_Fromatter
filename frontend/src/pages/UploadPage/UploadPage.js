import React, { useState } from 'react'
import { uploadCSV } from '../../api/api'
import './UploadPage.css'

const UploadPage = () => {
  const [csvData, setCsvData] = useState('')
  const [webhookUrl, setWebhookUrl] = useState('')
  const [requestId, setRequestId] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setRequestId('')
    setLoading(true)
    try {
      const res = await uploadCSV({ csvData, webhookUrl: webhookUrl.trim() || undefined })
      setRequestId(res.data.requestId)
      localStorage.setItem('lastRequestId', res.data.requestId)
      setCsvData('') // Clear CSV data after successful upload
    } catch (err) {
      setError(err.response?.data?.error || 'Upload failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="upload-container">
      <h2>Upload CSV</h2>
      <form onSubmit={handleSubmit}>
        <textarea
          placeholder="Paste CSV data here"
          value={csvData}
          onChange={e => setCsvData(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Webhook URL (optional)"
          value={webhookUrl}
          onChange={e => setWebhookUrl(e.target.value)}
        />
        <button type="submit" disabled={loading}>Upload</button>
      </form>
      {loading && <p>Uploading...</p>}
      {requestId && <p>Request ID: <code>{requestId}</code></p>}
      {error && <p className="error">{error}</p>}
    </div>
  )
}

export default UploadPage
