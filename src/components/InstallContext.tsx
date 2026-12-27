"use client";

import { createContext, useContext } from "react";

export type InstallState = {
  promptDesktopInstall: () => Promise<void>;
  installHint: string;
};

const InstallContext = createContext<InstallState | null>(null);

export const InstallProvider = InstallContext.Provider;

export function useInstall(): InstallState {
  return useContext(InstallContext) ?? { promptDesktopInstall: async () => {}, installHint: "" };
}
