import RouterComponent from "./components/Router";
import "@mantine/core/styles.css";
import { MantineProvider } from "@mantine/core";
import { theme, resolver } from "./theme";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Notifications } from "@mantine/notifications";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <MantineProvider theme={theme} cssVariablesResolver={resolver}>
        <div className="h-full min-h-screen bg-[var(--bgGrey)] text-white bg-cover bg-center">
          <Notifications position="top-right" />
          <RouterComponent />
        </div>
      </MantineProvider>
    </QueryClientProvider>
  );
}

export default App;
