import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom'
import UploadPage from './pages/UploadPage/UploadPage'
import StatusPage from './pages/StatusPage/StatusPage'
import ExportPage from './pages/ExportPage/ExportPage'
import './App.css'

const App = () => (
  <Router>
    <nav className="navbar">
      <Link to="/upload">Upload</Link>
      <Link to="/status">Status</Link>
      <Link to="/export">Export</Link>
    </nav>
    <Routes>
      <Route path="/" element={<Navigate to="/upload" replace />} />
      <Route path="/upload" element={<UploadPage />} />
      <Route path="/status" element={<StatusPage />} />
      <Route path="/export" element={<ExportPage />} />
    </Routes>
  </Router>
)

export default App