import { type FormEventHandler, useEffect, useId, useRef } from "react";
import type { ModalFormData } from "./ModalFormData.type";

/** FE 경력 연차 선택지 */
const careerYearsOptions = [
  { value: 0, label: "0-3년" },
  { value: 4, label: "4-7년" },
  { value: 8, label: "8년 이상" },
];

type ModalFormProps = {
  /** 모달 창의 표시 여부 */
  open: boolean;
  /** 취소 이벤트 핸들러 */
  onCancel?(): void;
  /** 제출 이벤트 핸들러 */
  onSubmit?(modalFormData: ModalFormData): void;
};

const ModalForm = ({ open = false, onCancel, onSubmit }: ModalFormProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const focusRef = useRef<HTMLInputElement>(null);
  const labelledbyId = useId();
  const describedbyId = useId();

  const handleSubmit: FormEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const careerYears = formData.get("careerYears");
    const githubLink = formData.get("githubLink");

    if (!name || !email || !careerYears) {
      throw new Error("필수 항목이 비어 있습니다.");
    }

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof careerYears !== "string" ||
      (githubLink && typeof githubLink !== "string")
    ) {
      throw new Error("폼 데이터가 올바르지 않습니다.");
    }

    onSubmit?.({
      name,
      email,
      careerYears: Number(careerYears),
      githubLink: githubLink || undefined,
    });
  };

  const handleCancelButtonClick = () => {
    onCancel?.();
  };

  useEffect(
    function appendCancelHandlers() {
      if (!open) return;

      const handleKeydown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          onCancel?.();
        }
      };

      const handleDocumentClick = (event: MouseEvent) => {
        if (
          event.target instanceof Node &&
          !dialogRef.current?.contains(event.target)
        ) {
          onCancel?.();
        }
      };

      focusRef.current?.focus();

      requestAnimationFrame(() => {
        document.addEventListener("keydown", handleKeydown);
        document.addEventListener("click", handleDocumentClick);
      });

      return () => {
        document.removeEventListener("keydown", handleKeydown);
        document.removeEventListener("click", handleDocumentClick);
      };
    },
    [onCancel, open]
  );

  return (
    <dialog
      ref={dialogRef}
      open={open}
      aria-labelledby={labelledbyId}
      aria-describedby={describedbyId}
    >
      <h2 id={labelledbyId}>신청 폼</h2>
      <p id={describedbyId}>
        이메일과 FE 경력 연차 등 간단한 정보를 입력해주세요.
      </p>
      <form onSubmit={handleSubmit}>
        <label>
          <h3>이름 / 닉네임</h3>
          <input ref={focusRef} type="text" name="name" required />
        </label>
        <label>
          <h3>이메일</h3>
          <input type="email" name="email" required />
        </label>
        <label>
          <h3>FE 경력 연차</h3>
          <select name="careerYears" required>
            <option value="">선택해주세요</option>
            {careerYearsOptions.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label>
          <h3>GitHub 링크 (선택)</h3>
          <input type="url" name="githubLink" />
        </label>
        <div>
          <button type="button" onClick={handleCancelButtonClick}>
            취소
          </button>
          <button type="submit">제출하기</button>
        </div>
      </form>
    </dialog>
  );
};

export type { ModalFormProps };
export { ModalForm };
