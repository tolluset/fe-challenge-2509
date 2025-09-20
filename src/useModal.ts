import { useCallback, useEffect, useRef, useState } from 'react';
import {
  type FormData,
  type FormErrors,
  getEmptyFormData,
  hasErrors,
  validateForm as validateFormData,
} from './formUtils';

export const useModal = () => {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState<FormData>(getEmptyFormData());
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const triggerButtonRef = useRef<HTMLButtonElement>(null);
  const modalRef = useRef<HTMLDialogElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  let resolveModalPromise: ((value: FormData | null) => void) | null = null;

  const openModal = (): Promise<FormData | null> => {
    return new Promise((resolve) => {
      resolveModalPromise = resolve;
      setOpen(true);
    });
  };

  const closeModal = useCallback(
    (result: FormData | null = null) => {
      setOpen(false);
      setFormData(getEmptyFormData());
      setErrors({});
      setIsSubmitting(false);
      if (resolveModalPromise) {
        resolveModalPromise(result);
        resolveModalPromise = null;
      }
      triggerButtonRef.current?.focus();
    },
    [resolveModalPromise],
  );

  const validateForm = (): boolean => {
    const newErrors = validateFormData(formData);
    setErrors(newErrors);
    return !hasErrors(newErrors);
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Enter 키로 제출 시 현재 포커스된 요소가 제출 버튼인지 확인
    const activeElement = document.activeElement as HTMLElement;
    const isSubmitButton =
      activeElement &&
      (activeElement.type === 'submit' ||
        activeElement.classList.contains('submit-button'));

    // 제출 버튼이 아닌 요소에서 Enter를 눌렀다면 제출하지 않음
    if (!isSubmitButton) {
      return;
    }

    // 유효성 검증
    const newErrors = validateFormData(formData);
    if (hasErrors(newErrors)) {
      setErrors(newErrors);
      return;
    }

    // 제출 처리
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 500)); // API 호출 시뮬레이션
    closeModal(formData);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!open) return;

      if (e.key === 'Escape') {
        closeModal();
      }

      if (e.key === 'Tab') {
        const focusableElements = modalRef.current?.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );

        if (!focusableElements || focusableElements.length === 0) return;

        const firstElement = focusableElements[0] as HTMLElement;
        const lastElement = focusableElements[
          focusableElements.length - 1
        ] as HTMLElement;

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, closeModal]);

  useEffect(() => {
    if (open && titleRef.current) {
      titleRef.current.focus();
      // 포커스 후 스크롤 위치를 맨 위로 리셋
      const modalContent = modalRef.current?.querySelector('.modal-content');
      if (modalContent) {
        modalContent.scrollTop = 0;
      }
    }
  }, [open]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return {
    open,
    formData,
    errors,
    isSubmitting,
    triggerButtonRef,
    modalRef,
    titleRef,
    openModal,
    closeModal,
    handleInputChange,
    handleSubmit,
  };
};
