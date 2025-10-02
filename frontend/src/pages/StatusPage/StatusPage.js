import React, { useState } from 'react'
import { getStatus } from '../../api/api'
import './StatusPage.css'

const StatusPage = () => {
  const [requestId, setRequestId] = useState(() => localStorage.getItem('lastRequestId') || '')
  const [statusData, setStatusData] = useState(null)
  const [error, setError] = useState('')

  const fetchStatus = async () => {
    setError('')
    setStatusData(null)
    try {
      const res = await getStatus(requestId)
      setStatusData(res.data)
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch status')
    }
  }

  return (
    <div className="status-container">
      <h2>Check Processing Status</h2>
      <input
        type="text"
        placeholder="Enter Request ID"
        value={requestId}
        onChange={e => setRequestId(e.target.value)}
      />
      <button onClick={fetchStatus} disabled={!requestId}>Get Status</button>
      {error && <p className='error'>{error}</p>}
      {statusData && (
        <div className="status-result">
          <p>Status: <strong>{statusData.status}</strong></p>
          {statusData.products.map((p) => (
            <div key={p.serialNumber} className="product">
              <strong>{p.productName} (S.No: {p.serialNumber})</strong>
              <p>Input URLs:</p>
              <ul>{p.inputImageUrls.map((url, i) => <li key={i}><a href={url} target="_blank" rel="noreferrer">{url}</a></li>)}</ul>
              <p>Output URLs:</p>
              <ul>{p.outputImageUrls?.length > 0 ? p.outputImageUrls.map((url, i) => <li key={i}>{url ? <a href={url} target="_blank" rel="noreferrer">{url}</a> : 'Processing/Error'}</li>) : 'Not processed yet'}</ul>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default StatusPage
