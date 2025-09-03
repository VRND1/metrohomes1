// Admin Configuration
// Add or remove admin email addresses here

export const ADMIN_EMAILS = [
  'vrndasso@gmail.com', // EXCLUSIVE admin with full access - ONLY this email has admin privileges
];

// Main admin with full privileges
export const MAIN_ADMIN_EMAIL = 'vrndasso@gmail.com';

// Function to check if an email is admin
export const isAdminEmail = (email) => {
  if (!email) return false;
  return ADMIN_EMAILS.includes(email.toLowerCase());
};

// Function to check if email is main admin
export const isMainAdmin = (email) => {
  if (!email) return false;
  return email.toLowerCase() === MAIN_ADMIN_EMAIL.toLowerCase();
};

// Function to get admin count
export const getAdminCount = () => {
  return ADMIN_EMAILS.length;
};

// Function to add admin email (for future use)
export const addAdminEmail = (email) => {
  if (email && !ADMIN_EMAILS.includes(email.toLowerCase())) {
    ADMIN_EMAILS.push(email.toLowerCase());
    return true;
  }
  return false;
};

// Function to remove admin email (for future use)
export const removeAdminEmail = (email) => {
  const index = ADMIN_EMAILS.indexOf(email.toLowerCase());
  if (index > -1) {
    ADMIN_EMAILS.splice(index, 1);
    return true;
  }
  return false;
};
