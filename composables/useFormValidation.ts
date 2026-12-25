import { reactive } from 'vue';

export function useFormValidation() {
  const errors = reactive<Record<string, string>>({});

  const clearErrors = () => {
    Object.keys(errors).forEach((key) => {
      delete errors[key];
    });
  };

  const validateRequired = (field: string, value: string, label: string): boolean => {
    if (!value || !value.trim()) {
      errors[field] = `${label} alanı zorunludur.`;
      return false;
    }
    delete errors[field];
    return true;
  };

  const validateEmail = (field: string, value: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!value || !emailRegex.test(value.trim())) {
      errors[field] = 'Geçerli bir e-posta adresi giriniz.';
      return false;
    }
    delete errors[field];
    return true;
  };

  const validateMinLength = (field: string, value: string, min: number, label: string): boolean => {
    if (!value || value.trim().length < min) {
      errors[field] = `${label} en az ${min} karakter olmalıdır.`;
      return false;
    }
    delete errors[field];
    return true;
  };

  return { errors, clearErrors, validateRequired, validateEmail, validateMinLength };
}