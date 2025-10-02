import React, { useState } from 'react'
import { exportCSV } from '../../api/api'
import './ExportPage.css'

const ExportPage = () => {
  const [requestId, setRequestId] = useState(() => localStorage.getItem('lastRequestId') || '')
  const [error, setError] = useState('')

  const handleExport = async () => {
    setError('')
    if (!requestId) return

    try {
      const res = await exportCSV(requestId)
      const url = window.URL.createObjectURL(new Blob([res.data]))
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', `processed_images_${requestId}.csv`)
      document.body.appendChild(link)
      link.click()
      link.remove()
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to export CSV')
    }
  }

  return (
    <div className="export-container">
      <h2>Export Processed CSV</h2>
      <input
        type="text"
        placeholder="Enter Request ID"
        onChange={e => setRequestId(e.target.value)}
        value={requestId}
      />
      <button onClick={handleExport} disabled={!requestId}>Download CSV</button>
      {error && <p className="error">{error}</p>}
    </div>
  )
}

export default ExportPage
