// Email validation using RegEx
export const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

// Password strength validation
// Requires: minimum 8 characters, at least one letter, at least one number
export const isStrongPassword = (password) => {
  return /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]{8,}$/.test(password);
};

// Validate email and password before API call
export const validateLoginInput = (email, password) => {
  if (!email || !password) {
    return { isValid: false, error: "Email and password are required." };
  }

  if (!isValidEmail(email)) {
    return { isValid: false, error: "Invalid email format." };
  }

  return { isValid: true, error: null };
};

// Validate registration input
export const validateRegisterInput = (email, password, name) => {
  if (!email || !password || !name) {
    return { isValid: false, error: "All fields are required." };
  }

  if (!isValidEmail(email)) {
    return { isValid: false, error: "Invalid email format." };
  }

  if (!isStrongPassword(password)) {
    return { isValid: false, error: "Password must be at least 8 characters long and include letters and numbers." };
  }

  return { isValid: true, error: null };
};
