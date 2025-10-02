const mongoose = require('mongoose')

const productSchema = new mongoose.Schema({
  serialNumber: Number,
  productName: String,
  inputImageUrls: [String],
  outputImageUrls: [String]
})

const requestSchema = new mongoose.Schema({
  requestId: { type: String, unique: true },
  status: { type: String, default: 'processing' },
  products: [productSchema],
  webhookUrl: String,   // Optional webhook URL
  createdAt: { type: Date, default: Date.now }
})

module.exports = mongoose.model('ProductRequest', requestSchema)