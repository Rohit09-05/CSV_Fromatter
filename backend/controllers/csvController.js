const ProductRequest = require('../models/productRequest')
const { parseCSV } = require('../utils/csvParser')
const { enqueueRequest } = require('../workers/imageWorker')
const { v4: uuidv4 } = require('uuid')
const { Parser } = require('json2csv')  // npm install json2csv

async function uploadCSV(req, res) {
  try {
    const { csvData, webhookUrl } = req.body

    if (!csvData) {
      return res.status(400).json({ error: 'CSV data is required' })
    }

    const products = await parseCSV(Buffer.from(csvData))
    const requestId = uuidv4()

    const newRequest = new ProductRequest({ requestId, products, webhookUrl })
    await newRequest.save()

    enqueueRequest(newRequest)

    res.json({ requestId })
  } catch (err) {
    if (err.message && (err.message.startsWith('Invalid') || err.message.startsWith('Missing'))) {
      return res.status(400).json({ error: err.message })
    }
    console.error('Error processing CSV:', err)
    res.status(500).json({ error: 'Failed to process CSV' })
  }
}

async function getStatus(req, res) {
  try {
    const { requestId } = req.params
    const request = await ProductRequest.findOne({ requestId })
    if (!request) return res.status(404).json({ error: 'Request ID not found' })

    res.json({
      status: request.status,
      products: request.products.map(p => ({
        serialNumber: p.serialNumber,
        productName: p.productName,
        inputImageUrls: p.inputImageUrls,
        outputImageUrls: p.outputImageUrls || []
      }))
    })
  } catch (err) {
    res.status(500).json({ error: 'Failed to get status' })
  }
}

async function exportCSV(req, res) {
  try {
    const { requestId } = req.params
    const request = await ProductRequest.findOne({ requestId })
    if (!request) return res.status(404).json({ error: 'Request ID not found' })

    const fields = ['serialNumber', 'productName', 'inputImageUrls', 'outputImageUrls']
    const data = request.products.map(p => ({
      serialNumber: p.serialNumber,
      productName: p.productName,
      inputImageUrls: p.inputImageUrls.join(', '),
      outputImageUrls: p.outputImageUrls ? p.outputImageUrls.join(', ') : ''
    }))

    const json2csvParser = new Parser({ fields })
    const csv = json2csvParser.parse(data)

    res.header('Content-Type', 'text/csv')
    res.attachment(`processed_images_${requestId}.csv`)
    res.send(csv)
  } catch (err) {
    res.status(500).json({ error: 'Failed to export CSV' })
  }
}

module.exports = { uploadCSV, getStatus, exportCSV }