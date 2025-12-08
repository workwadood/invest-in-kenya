export const validateSignUp = (formData) => {
  let newErrors = {};

  // NAME RULES (Same as backend Joi)
  if (!formData.fullName.trim()) {
    newErrors.fullName = "Name is required";
  } else if (formData.fullName.length < 5) {
    newErrors.fullName = "Name must be at least 5 characters long";
  } else if (formData.fullName.length > 50) {
    newErrors.fullName = "Name cannot exceed 50 characters";
  }

  // EMAIL RULES (same as Joi)
  if (!formData.email.trim()) {
    newErrors.email = "Email is required";
  } else {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please provide a valid email address";
    }
  }

  // PASSWORD RULES (same as Joi)
  if (!formData.password.trim()) {
    newErrors.password = "Password is required";
  } else if (formData.password.length < 8) {
    newErrors.password = "Password must be at least 8 characters long";
  } else if (formData.password.length > 30) {
    newErrors.password = "Password cannot exceed 30 characters";
  }

  

  return newErrors;
};

export const validateLogin = (formData) => {
  let newErrors = {};

  // EMAIL
  if (!formData.email.trim()) {
    newErrors.email = "Email is required";
  } else {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please provide a valid email address";
    }
  }

  // PASSWORD
  if (!formData.password.trim()) {
    newErrors.password = "Password is required";
  } else if (formData.password.length < 8) {
    newErrors.password = "Password must be at least 8 characters long";
  } else if (formData.password.length > 30) {
    newErrors.password = "Password cannot exceed 30 characters";
  }

  return newErrors;
};
export const validateContactForm = (formData) => {
  const newErrors = {};

  // Regex patterns
  const nameRegex = /^[A-Za-z\s]+$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Only truly disposable domains (example list, can expand)
  const disposableDomains = [
    "mailinator.com",
    "10minutemail.com",
    "tempmail.com",
    "yopmail.com",
    "guerrillamail.com",
  ];

  // 🔹 Validate Full Name
  if (!formData.fullName.trim()) {
    newErrors.fullName = "Full name is required";
  } else if (!nameRegex.test(formData.fullName)) {
    newErrors.fullName = "Only letters allowed (no numbers/symbols)";
  } else if (formData.fullName.length < 3) {
    newErrors.fullName = "Full name must be at least 3 characters long";
  } else if (formData.fullName.length > 30) {
    newErrors.fullName = "Full name too long (max 30 characters)";
  }

  // 🔹 Validate Email
  if (!formData.email.trim()) {
    newErrors.email = "Email is required";
  } else if (!emailRegex.test(formData.email)) {
    newErrors.email = "Invalid email format (e.g., name@example.com)";
  } else {
    const [localPart, domainPart] = formData.email.split("@");

    if (!domainPart) {
      newErrors.email = "Email must contain '@' and domain";
    } else if (localPart.length > 64) {
      newErrors.email = "Local part too long (max 64 characters)";
    } else if (domainPart.length > 255) {
      newErrors.email = "Domain part too long (max 255 characters)";
    } else if (/\.\./.test(formData.email)) {
      newErrors.email = "Email cannot contain consecutive dots";
    } else if (!/^[A-Za-z0-9._%+-]+$/.test(localPart)) {
      newErrors.email = "Invalid characters in email local part";
    } else if (!/^[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(domainPart)) {
      newErrors.email = "Domain must be valid (e.g., gmail.com)";
    } else if (disposableDomains.includes(domainPart.toLowerCase())) {
      newErrors.email = "Disposable emails not allowed";
    }
  }

  // 🔹 Validate Message
  if (!formData.message.trim()) {
    newErrors.message = "Message cannot be empty";
  } else if (formData.message.length < 10) {
    newErrors.message = "Message should be at least 10 characters long";
  } else if (formData.message.length > 300) {
    newErrors.message = "Message too long (max 300 characters)";
  }

  return newErrors;
};


// ✅ Validate full name (not empty and has at least 3 chars)
export const validateName = (name) => {
  if (!name.trim()) return "Full name is required.";
  if (name.trim().length < 3) return "Name must be at least 3 characters long.";
  return "";
};

// ✅ Validate email (proper email format)
export const validateEmail = (email) => {
  if (!email.trim()) return "Email is required.";
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) return "Please enter a valid email address.";
  return "";
};

// ✅ Validate passwords
export const validatePasswords = (data) => {
  const errors = {};
  if (!data.currentPassword)
    errors.currentPassword = "Current password is required.";
  if (data.newPassword.length < 8) {
    errors.newPassword = "New password must be at least 8 characters.";
  }
  if (data.newPassword !== data.confirmPassword) {
    errors.confirmPassword = "Passwords do not match.";
  }
  return Object.keys(errors).length > 0 ? errors : null;
};

export const validatePassword = (password) => {
  if (!password) {
    return "Password is required!";
  }
  if (password.length < 6) {
    return "Password must be at least 6 characters long.";
  }
  if (!/[A-Z]/.test(password)) {
    return "Password must contain at least one uppercase letter.";
  }
  if (!/[0-9]/.test(password)) {
    return "Password must contain at least one number.";
  }
  return ""; // no errors
};
