export type AccountData = {
  name: string;
  email: string;
};

export type PasswordData = {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
};

export type Administrator = {
  id?: string;
  name: string;
  email: string;
  password?: string;
};
