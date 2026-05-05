export type SnackbarType = "success" | "error" | "info";

export interface SnackbarState {
  message: string;
  type: SnackbarType;
}

export interface SnackbarContextType {
  showSnackbar: (message: string, type?: SnackbarType) => void;
}

export const SNACKBAR_DURATION = 4000;
