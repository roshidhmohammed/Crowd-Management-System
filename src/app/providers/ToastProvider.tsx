import { createContext, useContext } from "react";
import { toast as sonnerToast, Toaster } from "sonner";
import type { ToastContextValue, ToastProviderProps } from "../../shared/types";

const ToastContext = createContext<ToastContextValue | null>(null);

const toastContextValue: ToastContextValue = {
  success: (message) => sonnerToast.success(message),
  error: (message) => sonnerToast.error(message),
};

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used within ToastProvider.");
  }

  return context;
}

export default function ToastProvider({ children }: ToastProviderProps) {
  return (
    <ToastContext.Provider value={toastContextValue}>
      {children}
      <Toaster
        theme="dark"
        position="top-center"
        richColors
        closeButton
        expand
        duration={5000}
        toastOptions={{
          classNames: {
            toast:
              "bg-zinc-900 border border-zinc-800 text-zinc-100 rounded-lg shadow-lg",
            title: "font-semibold text-white",
            description: "text-zinc-400",
            actionButton: "bg-blue-600 text-white",
            cancelButton: "bg-zinc-700 text-white",
          },
        }}
      />
    </ToastContext.Provider>
  );
}
