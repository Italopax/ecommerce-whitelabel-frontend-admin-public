import { getInstance } from "@/utils/instance";

export async function getDashboardData() {
  const instance = getInstance({ useToken: true });

  const { data } = await instance.get("/dashboard").catch((error) => {
    throw error;
  });

  return data;
}
