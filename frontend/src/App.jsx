import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";

import Events from "./components/Events/Events.jsx";
import NewEvent from "./components/Events/NewEvent.jsx";
import SearchSection from "./components/Search/SearchSection.jsx";
import AdminPage from "./components/admin/Adminpage.jsx";

// Configuración de rutas
const router = createBrowserRouter([
  {
    path: "/",
    element: <Events />,
    children: [
      {
        path: "/publicar/",
        element: <NewEvent />,
      },
    ],
  },
  {
    path: "/search",
    element: <SearchSection />,
  },
  {
    path: "/admin",
    element: <AdminPage />,
  },
]);

// Configuración de React Query
const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}

export default App;
