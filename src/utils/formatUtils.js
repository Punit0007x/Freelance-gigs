/**
 * Format budget amount in Indian Rupees
 */
export const formatBudget = (amount) => {
  return `₹${amount.toLocaleString("en-IN")}`;
};

/**
 * Format number with thousand separators
 */
export const formatNumber = (num) => {
  return num.toLocaleString("en-IN");
};

/**
 * Truncate text with ellipsis
 */
export const truncateText = (text, maxLength = 100) => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + "...";
};

/**
 * Extract skill tags (comma or space separated)
 */
export const getSkillTags = (skills) => {
  if (typeof skills === "string") {
    return skills.split(/[,\s]+/).filter((s) => s);
  }
  return skills || [];
};
