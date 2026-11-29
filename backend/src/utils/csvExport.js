const { createObjectCsvWriter } = require('csv-writer');
const path = require('path');
const fs = require('fs');

/**
 * Export data to CSV file
 * @param {string} filename - output filename (no extension)
 * @param {Array} headers - [{id, title}]
 * @param {Array} records - array of objects
 * @returns {string} - absolute path to the generated CSV file
 */
const exportToCSV = async (filename, headers, records) => {
  const exportDir = path.join(process.cwd(), 'uploads', 'exports');

  if (!fs.existsSync(exportDir)) {
    fs.mkdirSync(exportDir, { recursive: true });
  }

  const filePath = path.join(exportDir, `${filename}-${Date.now()}.csv`);

  const csvWriter = createObjectCsvWriter({
    path: filePath,
    header: headers,
  });

  await csvWriter.writeRecords(records);

  return filePath;
};

module.exports = { exportToCSV };
