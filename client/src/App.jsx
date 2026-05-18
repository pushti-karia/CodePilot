import { Toaster } from "react-hot-toast";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";

const App = () => (
  <div className="min-h-screen flex flex-col bg-gray-950">
    <Navbar />
    <Home />
    <Toaster
      position="bottom-right"
      toastOptions={{
        style: {
          background: "#1f2937",
          color: "#f3f4f6",
          border: "1px solid rgba(255,255,255,0.1)",
          fontSize: "14px",
        },
      }}
    />
  </div>
);

export default App;
