/**
 * Check if a string is a valid email address
 * @param {string} email - The email to validate
 * @returns {boolean} True if valid
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Check if a file is a valid CSV or Excel file
 * @param {File} file - The file to validate
 * @returns {boolean} True if valid
 */
export const isValidDataFile = (file) => {
  if (!file) return false;

  const validTypes = [
    "text/csv",
    "application/vnd.ms-excel",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  ];

  return validTypes.includes(file.type);
};

/**
 * Check if a file is a valid Power BI file
 * @param {File} file - The file to validate
 * @returns {boolean} True if valid
 */
export const isValidPowerBIFile = (file) => {
  if (!file) return false;
  return file.name.toLowerCase().endsWith(".pbix");
};

/**
 * Validate numeric input with allowed range
 * @param {string|number} value - The value to validate
 * @param {number} min - Minimum allowed value
 * @param {number} max - Maximum allowed value
 * @returns {boolean} True if valid
 */
export const isValidNumber = (value, min = -Infinity, max = Infinity) => {
  if (value === "" || value === null || value === undefined) return false;

  const num = Number(value);
  if (isNaN(num)) return false;

  return num >= min && num <= max;
};

/**
 * Check if all required form fields are filled
 * @param {Object} formData - Object containing form field values
 * @param {Array} requiredFields - Array of required field names
 * @returns {boolean} True if all required fields are filled
 */
export const areRequiredFieldsFilled = (formData, requiredFields) => {
  if (!formData || !requiredFields) return false;

  return requiredFields.every((field) => {
    const value = formData[field];
    return value !== undefined && value !== null && value !== "";
  });
};
