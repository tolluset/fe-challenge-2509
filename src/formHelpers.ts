import { useId } from "react";
import type { FormData } from "./formUtils";

export interface FieldConfig {
  name: keyof FormData;
  label: string;
  type: "text" | "email" | "url" | "select";
  required: boolean;
  options?: Array<{ value: string; label: string }>;
  className?: string;
}

export const FORM_FIELDS: FieldConfig[] = [
  {
    name: "name",
    label: "이름/닉네임",
    type: "text",
    required: true,
  },
  {
    name: "email",
    label: "이메일",
    type: "email",
    required: true,
  },
  {
    name: "experience",
    label: "FE 경력 연차",
    type: "select",
    required: true,
    options: [
      { value: "", label: "선택해주세요" },
      { value: "0-3년", label: "0-3년" },
      { value: "4-7년", label: "4-7년" },
      { value: "8년 이상", label: "8년 이상" },
    ],
  },
  {
    name: "github",
    label: "GitHub 링크 (선택)",
    type: "url",
    required: false,
    className: "form-group-last",
  },
];

export const useFormIds = () => {
  const baseId = useId();

  const getFieldId = (fieldName: string) => `${baseId}-${fieldName}`;
  const getErrorId = (fieldName: string) => `${baseId}-${fieldName}-error`;

  return {
    titleId: `${baseId}-title`,
    descriptionId: `${baseId}-description`,
    getFieldId,
    getErrorId,
  };
};
