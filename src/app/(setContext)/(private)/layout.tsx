'use client';

import { useRouter } from "next/navigation";
import { LocalStorageKeys } from "@/models/enums";
import { useEffect } from "react";

export default function PrivatePagesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const router = useRouter();

  useEffect(() => {
    if (!localStorage.getItem(LocalStorageKeys.ACCESS_TOKEN) && !localStorage.getItem(LocalStorageKeys.REFRESH_TOKEN)) {
      router.push('/login');
    }
  }, []);

  return children;
}
