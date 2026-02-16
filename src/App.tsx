import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppShell } from "./components/AppShell";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Assistant from "./pages/Assistant";
import Optimization from "./pages/Optimization";
import NetWorth from "./pages/NetWorth";
import Portfolio from "./pages/Portfolio";
import Filing from "./pages/Filing";
import AddData from "./pages/AddData";

import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";

// Force update
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route element={<AppShell />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/add-data" element={<AddData />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="assistant" element={<Assistant />} />
          <Route path="optimization" element={<Optimization />} />
          <Route path="net-worth" element={<NetWorth />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="filing" element={<Filing />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
