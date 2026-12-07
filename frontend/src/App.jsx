import { RouterProvider } from "react-router-dom";
import AppRoutes from "./routes/AppRouter";
import { PortfolioProvider } from "./context/PortfolioContext";

function App() {
  return (
    <PortfolioProvider>
      <div className="min-h-screen bg-zinc-950 text-zinc-100">
        <RouterProvider router={AppRoutes} />
      </div>
    </PortfolioProvider>
  );
}

export default App;
