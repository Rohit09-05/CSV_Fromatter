const axios = require('axios')
const ProductRequest = require('../models/productRequest')
const { compressImage } = require('../services/imageProcessingService')

const queue = []

async function processQueue() {
  if (queue.length === 0) return

  const request = queue.shift()

  for (const product of request.products) {
    product.outputImageUrls = []
    for (const url of product.inputImageUrls) {
      try {
        const compressedBuffer = await compressImage(url, 50)
        const compressedUrl = url.replace(/(https?:\/\/[^\/]+\/)/, '$1compressed/')
        product.outputImageUrls.push(compressedUrl)
      } catch (err) {
        product.outputImageUrls.push(null)
      }
    }
  }
  request.status = 'completed'
  await request.save()

  // Trigger webhook callback if URL provided in request.webhookUrl
  if (request.webhookUrl) {
    try {
      await axios.post(request.webhookUrl, {
        requestId: request.requestId,
        status: request.status,
        products: request.products
      })
    } catch (err) {
      console.error('Webhook callback error:', err.message)
    }
  }
}

function startImageWorker() {
  setInterval(() => {
    processQueue()
  }, 3000)
}

function enqueueRequest(request) {
  queue.push(request)
}

module.exports = { startImageWorker, enqueueRequest }
