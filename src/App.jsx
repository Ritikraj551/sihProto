import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Landing from "./pages/Landing";
import Premium from "./components/Premium";
import Dashboard from "./components/Dashboard";
import HelpSupport from "./components/HelpSupport";
import Account from "./components/Account";
import Auth from "./pages/Auth";

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-16">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/premium" element={<Premium />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/help" element={<HelpSupport />} />
          <Route path="/account" element={<Account />} />
          <Route path="/auth" element={<Auth />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
