import { MantineProvider } from "@mantine/core";
import { RouterProvider } from "react-router-dom";
import { router } from "./routes/router";

export const App = () => {
  return(
    <MantineProvider>
      <RouterProvider router={router} />
    </MantineProvider>
  );
}