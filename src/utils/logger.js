/**
 * A simple, modular logger utility for the EV Bunk application.
 * This ensures all actions are tracked consistently.
 */

const isDevelopment = process.env.NODE_ENV === "development";

export const logger = {
  // Use for general information and successful actions
  info: (action, details = {}) => {
    if (isDevelopment) {
      console.log(`[INFO] ${new Date().toISOString()} - ${action}`, details);
    }
  },

  // Use for warnings (e.g., user tried to book a full slot)
  warn: (action, details = {}) => {
    if (isDevelopment) {
      console.warn(`[WARN] ${new Date().toISOString()} - ${action}`, details);
    }
  },

  // Use for try/catch blocks and failed operations
  error: (action, error) => {
    // We almost always want to log errors, even in production
    console.error(`[ERROR] ${new Date().toISOString()} - ${action}`, error);
  },

  // Use for tracking user navigation or specific interactions
  action: (userRole, actionName, data = {}) => {
    if (isDevelopment) {
      console.log(
        `[ACTION - ${userRole.toUpperCase()}] ${new Date().toISOString()} - ${actionName}`,
        data,
      );
    }
  },
};
