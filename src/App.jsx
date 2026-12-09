import { useState } from "react";
import Header from "./Components/Static/Header";
import Footer from "./Components/Static/Footer";
import MobileBottomDock from "./Components/Static/MobileBottomDock";
import Home from "./Components/Pages/Homepage/Home";
import AppointmentModal from "./Components/Modals/AppointmentModal";
import SearchModal from "./Components/Modals/SearchModal";
import "./App.css";

function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingDept, setBookingDept] = useState("");
  const [bookingDoctor, setBookingDoctor] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);

  const handleOpenBooking = (department = "", doctor = "") => {
    setBookingDept(department);
    setBookingDoctor(doctor);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] font-sans antialiased text-[#0D1117] flex flex-col justify-between">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#0D1117] focus:text-white focus:text-xs focus:font-bold"
      >
        Skip to main content
      </a>

      <Header
        onOpenBooking={handleOpenBooking}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main id="main-content" className="flex-grow">
        <Home onOpenBooking={handleOpenBooking} />
      </main>

      <Footer onOpenBooking={handleOpenBooking} />

      <MobileBottomDock onOpenBooking={handleOpenBooking} />

      <AppointmentModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        initialDepartment={bookingDept}
        initialDoctor={bookingDoctor}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onBookDepartment={handleOpenBooking}
      />
    </div>
  );
}

export default App;
