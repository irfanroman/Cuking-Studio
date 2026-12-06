export const SERVICE_OPTIONS = [
  { value: 'Application Design', label: 'Application Design (UI/UX & Systems)' },
  { value: 'Website Design', label: 'Website Design (Editorial & Product Web)' },
  { value: 'Both', label: 'Both — Application & Website Design' },
];

export const BUDGET_OPTIONS = [
  { value: '', label: 'Select an estimated range (optional)' },
  { value: 'Under $3,000', label: 'Under $3,000' },
  { value: '$3,000 – $7,500', label: '$3,000 – $7,500' },
  { value: '$7,500 – $15,000', label: '$7,500 – $15,000' },
  { value: '$15,000+', label: '$15,000+' },
  { value: 'Not sure yet', label: 'To be discussed' },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateInquiryField(name, rawValue) {
  const value = typeof rawValue === 'string' ? rawValue.trim() : '';

  switch (name) {
    case 'name': {
      if (!value) return 'Please enter your name.';
      if (value.length < 2) return 'Name must be at least 2 characters.';
      if (value.length > 100) return 'Name must be 100 characters or fewer.';
      return '';
    }
    case 'email': {
      if (!value) return 'Please enter your email address.';
      if (value.length > 160 || !EMAIL_PATTERN.test(value)) {
        return 'Please enter a valid email address (for example, name@company.com).';
      }
      return '';
    }
    case 'company': {
      if (value.length > 120) return 'Company name must be 120 characters or fewer.';
      return '';
    }
    case 'service': {
      const allowed = SERVICE_OPTIONS.map((item) => item.value);
      if (!value || !allowed.includes(value)) {
        return 'Please select the design service you need.';
      }
      return '';
    }
    case 'budget': {
      if (value.length > 80) return 'Estimated budget selection is invalid.';
      return '';
    }
    case 'description': {
      if (!value) return 'Please share a brief overview of your project, goals, and timeline.';
      if (value.length < 20) {
        return 'Please add a bit more detail (at least 20 characters) so we can prepare a thoughtful reply.';
      }
      if (value.length > 3000) {
        return 'Project description must be 3,000 characters or fewer.';
      }
      return '';
    }
    default:
      return '';
  }
}

export function validateInquiryPayload(values) {
  const fields = ['name', 'email', 'company', 'service', 'budget', 'description'];
  const errors = {};

  for (const field of fields) {
    const error = validateInquiryField(field, values[field]);
    if (error) {
      errors[field] = error;
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
