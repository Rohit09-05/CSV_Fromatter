const sharp = require('sharp')
const axios = require('axios')

async function compressImage(url, quality) {
  const response = await axios.get(url, { responseType: 'arraybuffer' })
  const compressedBuffer = await sharp(response.data)
    .jpeg({ quality })
    .toBuffer()
  return compressedBuffer
}

module.exports = { compressImage }
