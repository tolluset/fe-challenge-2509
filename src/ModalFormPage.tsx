import {
  Button,
  ErrorMessage,
  FormField,
  FormInput,
  FormLabel,
  FormSelect,
} from "./FormField";
import { FORM_FIELDS, useFormIds } from "./formHelpers";
import { Modal } from "./Modal";
import { useModal } from "./useModal";
import "./modal.css";

const ModalFormPage = () => {
  const ids = useFormIds();

  const {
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
  } = useModal();

  const handleOpenButtonClick = async () => {
    try {
      const result = await openModal();
      if (result) {
        console.log("폼 제출 결과:", result);
      }
    } catch (error) {
      console.error("폼 처리 중 오류 발생:", error);
      alert("폼 제출 중 문제가 발생했습니다. 다시 시도해주세요.");
    }
  };

  return (
    <div className="page-container">
      <Button
        ref={triggerButtonRef}
        type="button"
        onClick={handleOpenButtonClick}
        className="primary-button"
      >
        🚀신청 폼 작성하기
      </Button>

      <Modal
        open={open}
        onClose={() => closeModal()}
        titleId={ids.titleId}
        descriptionId={ids.descriptionId}
        modalRef={modalRef}
      >
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="modal-header">
            <h1 ref={titleRef} id={ids.titleId} tabIndex={-1}>
              신청 폼
            </h1>
            <p id={ids.descriptionId}>
              이메일과 FE 경력 연차 등 간단한 정보를 입력해주세요.
            </p>
          </div>

          <div className="modal-content">
            {FORM_FIELDS.map((field) => {
              const fieldId = ids.getFieldId(field.name);
              const errorId = ids.getErrorId(field.name);
              const hasError = !!errors[field.name];
              const fieldValue = formData[field.name];

              return (
                <FormField key={field.name} className={field.className}>
                  <FormLabel htmlFor={fieldId}>{field.label}</FormLabel>

                  {field.type === "select" ? (
                    <FormSelect
                      id={fieldId}
                      value={fieldValue}
                      onChange={(value) => handleInputChange(field.name, value)}
                      hasError={hasError}
                      errorId={hasError ? errorId : undefined}
                    >
                      {field.options?.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </FormSelect>
                  ) : (
                    <FormInput
                      id={fieldId}
                      type={field.type}
                      value={fieldValue}
                      onChange={(value) => handleInputChange(field.name, value)}
                      hasError={hasError}
                      errorId={hasError ? errorId : undefined}
                    />
                  )}

                  {hasError && errors[field.name] && (
                    <ErrorMessage id={errorId}>
                      {errors[field.name]}
                    </ErrorMessage>
                  )}
                </FormField>
              );
            })}
          </div>

          <div className="modal-footer">
            <div className="button-group">
              <Button type="button" onClick={() => closeModal()}>
                취소
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="submit-button"
              >
                {isSubmitting ? "제출 중..." : "제출하기"}
              </Button>
            </div>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ModalFormPage;
