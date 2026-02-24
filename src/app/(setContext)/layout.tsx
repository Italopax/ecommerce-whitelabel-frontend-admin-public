'use client';

import { useGlobalContext } from "@/store/context";
import { getStoreConfig } from "@/services/storeConfig";
import { useEffect, useState } from "react";

export default function SetContextLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [storeConfigData, setStoreConfigData] = useState();
  const { setStoreConfig } = useGlobalContext();

  useEffect(() => {
    async function fetchStoreConfig() {
      const storeConfig = await getStoreConfig();
      setStoreConfigData(storeConfig);
    }
    fetchStoreConfig();

    setStoreConfig(storeConfigData);
  }, []);

  return children;
}
