const express = require('express')
const { uploadCSV, getStatus, exportCSV } = require('../controllers/csvController')

const router = express.Router()

router.post('/upload', uploadCSV)

router.get('/status/:requestId', getStatus)
router.get('/export/:requestId', exportCSV)

module.exports = router