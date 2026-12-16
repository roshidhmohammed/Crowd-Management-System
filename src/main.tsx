import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter } from "react-router-dom";
import ToastProvider from "./app/providers/ToastProvider.tsx";
import { Provider } from "react-redux";
import { store } from "./app/store.ts";
import QueryClientProvider from "./app/providers/QueryClientProvider.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Provider store={store}>
        <ToastProvider>
          <QueryClientProvider>
            <App />
          </QueryClientProvider>
        </ToastProvider>
      </Provider>
    </BrowserRouter>
  </StrictMode>,
);
