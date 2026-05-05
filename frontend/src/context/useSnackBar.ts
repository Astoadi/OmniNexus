import { createContext, useContext } from "react";
import type { SnackbarContextType } from "../types/SnackBar";

// We create the context here but don't provide it yet
export const SnackbarContext = createContext<SnackbarContextType | undefined>(
  undefined,
);

export const useSnackbar = () => {
  const context = useContext(SnackbarContext);
  if (!context) {
    throw new Error("useSnackbar must be used within a SnackbarProvider");
  }
  return context;
};
