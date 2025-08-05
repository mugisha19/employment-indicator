/**
 * Delay execution using a promise
 * @param {number} ms - Milliseconds to delay
 * @returns {Promise} Promise that resolves after the delay
 */
export const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Generate a unique ID
 * @returns {string} Unique ID
 */
export const generateUniqueId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
};

/**
 * Group an array of objects by a specific key
 * @param {Array} array - Array to group
 * @param {string} key - The key to group by
 * @returns {Object} Grouped object
 */
export const groupBy = (array, key) => {
  return array.reduce((result, item) => {
    const groupKey = item[key];
    if (!result[groupKey]) {
      result[groupKey] = [];
    }
    result[groupKey].push(item);
    return result;
  }, {});
};

/**
 * Deep clone an object
 * @param {Object} obj - Object to clone
 * @returns {Object} Cloned object
 */
export const deepClone = (obj) => {
  if (obj === null || typeof obj !== "object") {
    return obj;
  }

  return JSON.parse(JSON.stringify(obj));
};

/**
 * Convert an array of objects to CSV string
 * @param {Array} data - Array of objects
 * @param {Array} headers - Array of column headers
 * @returns {string} CSV string
 */
export const arrayToCSV = (data, headers) => {
  if (!data || !data.length) return "";

  const headerRow = headers.join(",");
  const rows = data.map((row) => {
    return headers
      .map((header) => {
        const cell =
          row[header] === null || row[header] === undefined ? "" : row[header];
        return typeof cell === "string"
          ? `"${cell.replace(/"/g, '""')}"`
          : cell;
      })
      .join(",");
  });

  return [headerRow, ...rows].join("\n");
};

/**
 * Download data as a file
 * @param {string} content - File content
 * @param {string} fileName - Name of the file
 * @param {string} contentType - MIME type
 */
export const downloadFile = (content, fileName, contentType) => {
  const a = document.createElement("a");
  const file = new Blob([content], { type: contentType });
  a.href = URL.createObjectURL(file);
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(a.href);
};
