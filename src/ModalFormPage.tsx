import { useId } from 'react';
import { useModal } from './useModal';
import {
  FormField,
  FormLabel,
  FormInput,
  FormSelect,
  ErrorMessage,
  Button,
} from './FormField';
import { Modal } from './Modal';
import './modal.css';

const ModalFormPage = () => {
  const titleId = useId();
  const descriptionId = useId();
  const nameId = useId();
  const nameErrorId = useId();
  const emailId = useId();
  const emailErrorId = useId();
  const experienceId = useId();
  const experienceErrorId = useId();
  const githubId = useId();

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

  const handleToggleOpen = async () => {
    if (open) {
      closeModal();
    } else {
      const result = await openModal();
      console.log('폼 결과:', result);
    }
  };


  return (
    <div className="page-container">
      <Button
        ref={triggerButtonRef}
        type="button"
        onClick={handleToggleOpen}
        className="primary-button"
      >
        🚀신청 폼 작성하기
      </Button>

      <Modal
        open={open}
        onClose={() => closeModal()}
        titleId={titleId}
        descriptionId={descriptionId}
        modalRef={modalRef}
      >
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="modal-header">
            <h1 ref={titleRef} id={titleId} tabIndex={-1}>
              신청 폼
            </h1>
            <p id={descriptionId}>
              이메일과 FE 경력 연차 등 간단한 정보를 입력해주세요.
            </p>
          </div>

          <div className="modal-content">

          <FormField>
            <FormLabel htmlFor={nameId}>이름/닉네임</FormLabel>
            <FormInput
              id={nameId}
              type="text"
              value={formData.name}
              onChange={(value) => handleInputChange('name', value)}
              hasError={!!errors.name}
              errorId={nameErrorId}
            />
            {errors.name && (
              <ErrorMessage id={nameErrorId}>{errors.name}</ErrorMessage>
            )}
          </FormField>

          <FormField>
            <FormLabel htmlFor={emailId}>이메일</FormLabel>
            <FormInput
              id={emailId}
              type="email"
              value={formData.email}
              onChange={(value) => handleInputChange('email', value)}
              hasError={!!errors.email}
              errorId={emailErrorId}
            />
            {errors.email && (
              <ErrorMessage id={emailErrorId}>{errors.email}</ErrorMessage>
            )}
          </FormField>

          <FormField>
            <FormLabel htmlFor={experienceId}>FE 경력 연차</FormLabel>
            <FormSelect
              id={experienceId}
              value={formData.experience}
              onChange={(value) => handleInputChange('experience', value)}
              hasError={!!errors.experience}
              errorId={experienceErrorId}
            >
              <option value="">선택해주세요</option>
              <option value="0-3년">0-3년</option>
              <option value="4-7년">4-7년</option>
              <option value="8년 이상">8년 이상</option>
            </FormSelect>
            {errors.experience && (
              <ErrorMessage id={experienceErrorId}>
                {errors.experience}
              </ErrorMessage>
            )}
          </FormField>

          <FormField className="form-group-last">
            <FormLabel htmlFor={githubId}>GitHub 링크 (선택)</FormLabel>
            <FormInput
              id={githubId}
              type="url"
              value={formData.github}
              onChange={(value) => handleInputChange('github', value)}
            />
          </FormField>
          </div>

          <div className="modal-footer">
            <div className="button-group">
              <Button type="button" onClick={() => closeModal()}>
                취소
              </Button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="submit-button"
              >
                {isSubmitting ? '제출 중...' : '제출하기'}
              </button>
            </div>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ModalFormPage;
