import { useRef, useState } from "react";
import { ModalForm, type ModalFormData } from "./ModalForm";

const ModalFormPage = () => {
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const [modalFormOpen, setModalFormOpen] = useState(false);

  const handleOpenModalButtonClick = () => {
    setModalFormOpen(true);
  };

  const handleModalFormClose = () => {
    setModalFormOpen(false);
    buttonRef.current?.focus();
  };

  const handleModalFormCancel = () => {
    handleModalFormClose();
  };

  const handleModalFormSubmit = (_modalFormData: ModalFormData) => {
    // biome-ignore lint/suspicious/noDebugger: 이것을 가지고 무엇을 하세요.
    debugger;

    handleModalFormClose();
  };

  return (
    <div>
      <button ref={buttonRef} type="button" onClick={handleOpenModalButtonClick}>
        🚀 신청 폼 작성하기
      </button>
      <ModalForm
        open={modalFormOpen}
        onCancel={handleModalFormCancel}
        onSubmit={handleModalFormSubmit}
      />
    </div>
  );
};

export default ModalFormPage;
