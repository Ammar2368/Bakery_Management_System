import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MainLayout } from "./layout/MainLayout.jsx";
import { Dashboard } from "./pages/Dashboard.jsx"; 
import { Products } from "./pages/Products.jsx"; 
import { Orders } from "./pages/Orders.jsx"; 
import { Customers } from "./pages/Customers.jsx"; 
import { Analytics } from "./pages/Analytics.jsx";
import { Settings } from "./pages/Settings.jsx";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout><Dashboard /></MainLayout>} />
        <Route path="/products" element={<MainLayout><Products /></MainLayout>} />
        <Route path="/orders" element={<MainLayout><Orders /></MainLayout>} />
        <Route path="/customers" element={<MainLayout><Customers /></MainLayout>} />
        <Route path="/analytics" element={<MainLayout><Analytics /></MainLayout>} />
        <Route path="/settings" element={<MainLayout><Settings /></MainLayout>} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;