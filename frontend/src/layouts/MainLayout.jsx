import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-[#f8faf8]">

      <Navbar />

      <main className="max-w-7xl mx-auto px-8 py-8">
        <Outlet />
      </main>

      <Footer />

    </div>
  );
}