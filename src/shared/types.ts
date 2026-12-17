import type { ComponentPropsWithoutRef, ReactNode } from "react";

export type ToastContextValue = {
  success: (message: string) => void;
  error: (message: string) => void;
};

export type ToastProviderProps = {
  children: ReactNode;
};

export type ApiErrorResponse = {
  message?: string;
  errors?: string[];
};

export type LiveAlert = {
  eventId: string;
  ts: number;
  direction: string;
  personName: string;
  siteId: string;
  siteName: string;
  zoneId: string;
  zoneName: string;
  severity: string;
};

export type ButtonProps = ComponentPropsWithoutRef<"button">;

export type LiveAlertsPanelProps = {
  alerts: LiveAlert[];
  onClose: () => void;
};
