const csv = require('csvtojson')

function isValidUrl(url) {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

async function parseCSV(buffer) {
  const data = buffer.toString()
  const jsonArray = await csv({ noheader: false, trim: true }).fromString(data)

  // Validate rows for required fields and URLs
  for (const row of jsonArray) {
    if (!row['Serial Number'] || isNaN(Number(row['Serial Number']))) {
      throw new Error(`Invalid or missing Serial Number in row: ${JSON.stringify(row)}`)
    }
    if (!row['Product Name'] || row['Product Name'].trim() === '') {
      throw new Error(`Missing Product Name in row: ${JSON.stringify(row)}`)
    }
    if (!row['Input Image Urls'] || row['Input Image Urls'].trim() === '') {
      throw new Error(`Missing Input Image Urls in row: ${JSON.stringify(row)}`)
    }
    const urls = row['Input Image Urls'].split(',').map(url => url.trim())
    for (const url of urls) {
      if (!isValidUrl(url)) {
        throw new Error(`Invalid URL '${url}' in row: ${JSON.stringify(row)}`)
      }
    }
  }

  return jsonArray.map(row => ({
    serialNumber: Number(row['Serial Number']),
    productName: row['Product Name'],
    inputImageUrls: row['Input Image Urls'].split(',').map(url => url.trim())
  }))
}

module.exports = { parseCSV }