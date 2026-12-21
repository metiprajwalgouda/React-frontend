import "./Assets/CSS/bootstrap.min.css";
import "./Assets/CSS/styles.css";
import { BrowserRouter } from "react-router-dom";
import { BagProvider } from "./Context/BagContext";
import AppRoutes from "./Routers/AppRoutes";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Toast from "./Components/Toast";

function App() {
  return (
    <BagProvider>
      <BrowserRouter>
        <Navbar />
        <AppRoutes />
        <Footer />
        <Toast />
      </BrowserRouter>
    </BagProvider>
  );
}

export default App;
