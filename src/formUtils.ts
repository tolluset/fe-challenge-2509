export interface FormData {
  name: string;
  email: string;
  experience: string;
  github: string;
}

export interface FormErrors {
  name?: string;
  email?: string;
  experience?: string;
}

export const validateForm = (formData: FormData): FormErrors => {
  const errors: FormErrors = {};

  if (!formData.name.trim()) {
    errors.name = '이름을 입력해주세요.';
  }

  if (!formData.email.trim()) {
    errors.email = '이메일을 입력해주세요.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    errors.email = '올바른 이메일 형식을 입력해주세요.';
  }

  if (!formData.experience) {
    errors.experience = '경력 연차를 선택해주세요.';
  }

  return errors;
};

export const getEmptyFormData = (): FormData => ({
  name: '',
  email: '',
  experience: '',
  github: '',
});

export const hasErrors = (errors: FormErrors): boolean => {
  return Object.keys(errors).length > 0;
};
