/**
 * Context Manager - Stores and retrieves user search history and AI responses
 * This allows AI to intelligently pre-fill forms across different modules
 */

const STORAGE_KEY = 'ai_sales_agent_context';

/**
 * Save a product brief to history
 * @param {object} brief - Product brief data
 * @param {string} brief.product - Product name/description
 * @param {Array<string>} brief.categories - Selected categories
 * @param {string} brief.response - AI response
 * @param {string} brief.timestamp - ISO timestamp
 */
export function saveBrief(brief) {
  try {
    const history = getBriefHistory();
    
    // Create a summary (first 100 chars of response)
    const summary = brief.response
      .replace(/[🔥🎯💸⚡📈]/g, '') // Remove emojis
      .split('\n')
      .filter(line => line.trim().length > 0)
      .slice(0, 2)
      .join(' ')
      .substring(0, 100) + '...';
    
    const briefData = {
      id: Date.now().toString(),
      product: brief.product,
      categories: brief.categories,
      response: brief.response,
      summary,
      timestamp: new Date().toISOString(),
    };
    
    // Add to beginning of array (most recent first)
    history.unshift(briefData);
    
    // Keep only last 20 briefs
    const trimmed = history.slice(0, 20);
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
    
    return briefData;
  } catch (error) {
    console.error('Error saving brief:', error);
    return null;
  }
}

/**
 * Get all saved briefs
 * @returns {Array} Array of brief objects
 */
export function getBriefHistory() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading brief history:', error);
    return [];
  }
}

/**
 * Get a specific brief by ID
 * @param {string} id - Brief ID
 * @returns {object|null} Brief object or null
 */
export function getBriefById(id) {
  const history = getBriefHistory();
  return history.find(b => b.id === id) || null;
}

/**
 * Extract key insights from a brief for AI context
 * @param {object} brief - Brief object
 * @returns {string} Formatted context string for AI
 */
export function extractContextForAI(brief) {
  if (!brief) return '';
  
  return `Product Context: ${brief.product}
Categories: ${brief.categories.join(', ')}
Previous Analysis: ${brief.summary}`;
}

/**
 * Clear all history
 */
export function clearHistory() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing history:', error);
  }
}

/**
 * Get dropdown options for product selection
 * @returns {Array} Array of {value, label} objects
 */
export function getProductDropdownOptions() {
  const history = getBriefHistory();
  return history.map(brief => ({
    value: brief.id,
    label: `${brief.product} (${new Date(brief.timestamp).toLocaleDateString()})`,
    product: brief.product,
    categories: brief.categories,
  }));
}
