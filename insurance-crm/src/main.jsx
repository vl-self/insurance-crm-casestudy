import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { TanStackDevtools } from "@tanstack/react-devtools";
import { ReactQueryDevtoolsPanel } from "@tanstack/react-query-devtools";
import {
  QueryClient,
  QueryClientProvider,
  keepPreviousData,
  useInfiniteQuery,
  useQuery,
} from "@tanstack/react-query";
import {
  tableDevtoolsPlugin,
  useTanStackTableDevtools,
} from "@tanstack/react-table-devtools";
import { Auth0Provider } from "@auth0/auth0-react";
import { Provider } from "react-redux";
import { store } from "./store.js";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  // <StrictMode>
  //   <App />
  // </StrictMode>,
  <StrictMode>
    <Auth0Provider
      // domain={import.meta.env.VITE_AUTH0_DOMAIN}
      // clientId={import.meta.env.VITE_AUTH0_CLIENT_ID}
      domain="dev-m5st2jiiv31cotqw.us.auth0.com"
      clientId="wjRLmXOPWJU4EzXnVQkxo2VLuhdEz6Yo"
      authorizationParams={{
        redirect_uri: window.location.origin,
      }}
      useRefreshTokens={true}
      cacheLocation="localstorage"
    >
      <Provider store={store}>
        <QueryClientProvider client={queryClient}>
          <App />
          <TanStackDevtools
            plugins={[
              tableDevtoolsPlugin(),
              {
                name: "TanStack Query",
                render: <ReactQueryDevtoolsPanel />,
              },
            ]}
          />
        </QueryClientProvider>
      </Provider>
    </Auth0Provider>
  </StrictMode>,
);
