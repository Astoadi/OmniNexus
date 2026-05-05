import { AlertCircle, CheckCircle, Info, X } from "lucide-react";
import React, { useCallback, useState } from "react";
import { SNACKBAR_DURATION, type SnackbarType } from "../types/SnackBar";
import { SnackbarContext } from "./useSnackBar";

export const SnackbarProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [snackbar, setSnackbar] = useState<{
    message: string;
    type: SnackbarType;
  } | null>(null);

  const showSnackbar = useCallback(
    (message: string, type: SnackbarType = "info") => {
      setSnackbar({ message, type });
      setTimeout(() => setSnackbar(null), SNACKBAR_DURATION);
    },
    [],
  );

  return (
    <SnackbarContext.Provider value={{ showSnackbar }}>
      {children}
      {/* // Inside your SnackbarProvider.tsx return statement: */}
      {snackbar && (
        <div className="fixed bottom-6 right-6 z-[10000] animate-in fade-in slide-in-from-right-10 duration-300">
          <div
            className={`flex items-center gap-3 px-5 py-4 rounded-xl border backdrop-blur-xl shadow-2xl min-w-[300px] ${
              snackbar.type === "success"
                ? "bg-green-500/10 border-green-500/50 text-green-400"
                : snackbar.type === "error"
                  ? "bg-red-500/10 border-red-500/50 text-red-400"
                  : "bg-[#f5c842]/10 border-[#f5c842]/50 text-[#f5c842]"
            }`}
          >
            <div className="flex-1 flex items-center gap-3">
              {snackbar.type === "success" && <CheckCircle size={18} />}
              {snackbar.type === "error" && <AlertCircle size={18} />}
              {snackbar.type === "info" && <Info size={18} />}

              <span className="font-['Rajdhani'] font-semibold tracking-wide uppercase text-sm">
                {snackbar.message}
              </span>
            </div>

            <button
              title="Msg"
              onClick={() => setSnackbar(null)}
              className="opacity-50 hover:opacity-100 transition-opacity p-1"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}
    </SnackbarContext.Provider>
  );
};
