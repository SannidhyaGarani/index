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
  const [searchOpen, setSearchOpen] = useState(false);

  const handleOpenBooking = (department = "") => {
    setBookingDept(department);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] font-sans antialiased text-[#0D1117] flex flex-col justify-between">
      <Header
        onOpenBooking={handleOpenBooking}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-grow">
        <Home onOpenBooking={handleOpenBooking} />
      </main>

      <Footer onOpenBooking={handleOpenBooking} />

      <MobileBottomDock onOpenBooking={handleOpenBooking} />

      <AppointmentModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        initialDepartment={bookingDept}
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
