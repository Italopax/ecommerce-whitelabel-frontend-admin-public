export enum UserStatus {
  PENDING_VALIDATION = 1,
  ACTIVE = 2,
}

export type User = {
  email: string;
  document: string;
  phone: string;
  name: string;
  password: string;
  status: UserStatus;
  verificationCode: string;
};