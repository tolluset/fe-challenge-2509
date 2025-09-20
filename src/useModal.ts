import { useCallback, useEffect, useRef, useState } from "react";
import {
  type FormData,
  type FormErrors,
  validateForm as validateFormData,
  getEmptyFormData,
  hasErrors,
} from "./formUtils";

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
    console.log("validateForm 호출됨, 현재 formData:", formData);
    const newErrors = validateFormData(formData);
    console.log("검증 결과 오류들:", newErrors);
    setErrors(newErrors);
    const isValid = !hasErrors(newErrors);
    console.log("검증 성공 여부:", isValid);
    return isValid;
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    console.log("handleSubmit 호출됨", formData);
    e.preventDefault();

    // Enter 키로 제출 시 현재 포커스된 요소가 제출 버튼인지 확인
    const activeElement = document.activeElement as HTMLElement;
    const isSubmitButton = activeElement &&
      (activeElement.type === 'submit' ||
       activeElement.classList.contains('submit-button'));

    // 제출 버튼이 아닌 요소에서 Enter를 눌렀다면 제출하지 않음
    if (!isSubmitButton) {
      console.log("제출 버튼이 아닌 요소에서 Enter 키 눌림 - 제출 취소");
      return;
    }

    const newErrors = validateFormData(formData);
    console.log("검증된 오류들:", newErrors);

    // 오류가 있는 경우
    if (hasErrors(newErrors)) {
      console.log("검증 실패 - 오류 상태 설정");
      setErrors(newErrors);
      return;
    }

    console.log("검증 성공 - 제출 진행");
    setIsSubmitting(true);
    // 실제 제출 로직 시뮬레이션
    await new Promise((resolve) => setTimeout(resolve, 500));
    closeModal(formData);

    console.log("폼 제출 성공", formData);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!open) return;

      if (e.key === "Escape") {
        closeModal();
      }

      if (e.key === "Tab") {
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

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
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
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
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
