import { Administrator } from "@/models/types/admin";
import { getInstance } from "@/utils/instance";

export async function createAdmin(params: Administrator) {
  const instance = getInstance({ useToken: true });

  await instance.post("/admin", {
    name: params.name,
    email: params.email,
    password: params.password,
  }).catch((error) => {
    throw error;
  });
}

export async function getAllAdmins() {
  const instance = getInstance({ useToken: true });

  const { data } = await instance.get("/admin/all").catch((error) => {
    throw error;
  });

  return data;
}

export async function getAdminData() {
  const instance = getInstance({ useToken: true });

  const { data } = await instance.get("/admin/me").catch((error) => {
    throw error;
  });

  return data;
}

export async function updateLoggedAdmin(params: { name: string }) {
  const instance = getInstance({ useToken: true });

  const { data } = await instance.put("/admin", {
    name: params.name,
  }).catch((error) => {
    throw error;
  });

  return data;
}

export async function changeLoggedAdminPassword(params: { actualPassword: string, newPassword: string }) {
  const instance = getInstance({ useToken: true });

  const { data } = await instance.patch("/admin/change-password", {
    actualPassword: params.actualPassword,
    newPassword: params.newPassword,
  }).catch((error) => {
    throw error;
  });

  return data;
}

export async function deleteAdmin({ adminId }: { adminId: string }) {
  const instance = getInstance({ useToken: true });

  await instance.delete('/admin', { data: { adminId } }).catch((error) => {
    throw error;
  });
}

export async function requestTokenToResetPassword({ email }: { email: string }) {
  const instance = getInstance({ useToken: true });

  await instance.post('/admin/send-recovery-password-code', { email }).catch((error) => {
    throw error;
  });
}

export async function resetPassword(params: { verificationCode: string, newPassword: string, email: string }) {
  const instance = getInstance({ useToken: true });

  await instance.post('/admin/recovery-password', params).catch((error) => {
    throw error;
  });
}
