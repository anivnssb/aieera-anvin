import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { Provider } from "react-redux";
import { store } from "./Store/store.ts";
import AppLoader from "./components/AppLoader.tsx";
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <AppLoader>
          <App />
        </AppLoader>
      </BrowserRouter>
    </Provider>
  </StrictMode>
);
