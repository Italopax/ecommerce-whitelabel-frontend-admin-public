export type LoginPayload = {
  email: string;
  password: string;
};

export type LoginResponse = {
  token?: string;
  refreshToken?: string;
};

export type RequestPasswordResetPayload = {
  email: string;
};

export type ResetPasswordPayload = {
  email: string;
  code: string;
  newPassword: string;
};
