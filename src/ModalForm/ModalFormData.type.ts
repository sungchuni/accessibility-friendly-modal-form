/** 신청 폼의 데이터 타입 */
type ModalFormData = {
  /** 이름 / 닉네임 */
  name: string;
  /** 이메일 */
  email: string;
  /** FE 경력 연차 */
  careerYears: number;
  /** GitHub 링크 */
  githubLink?: string;
};

export type { ModalFormData };
