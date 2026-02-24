import { StoreSettings } from "@/models/types/settings";
import { getInstance } from "@/utils/instance";
import axios from "axios";

export async function getStoreConfig() {
  const instance = getInstance();
  
  const { data } = await instance.get("/storeConfig").catch((error) => {
    throw error;
  });

  return data;
}

export async function updateStoreConfig(params: StoreSettings) {
  const instance = getInstance({ useToken: true });
  
  await instance.put("/storeConfig", params).catch((error) => {
    throw error;
  });
}

export async function getStoreConfigBucket() {
  const instance = getInstance({ useToken: true });
  
  const { data } = await instance.get("/storeConfig/bucket").catch((error) => {
    throw error;
  });

  return data;
}
