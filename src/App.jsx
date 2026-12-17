// Root application component with React Router dynamic routes for all header subpages and departments.
import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Static/Header";
import Footer from "./components/Static/Footer";
import MobileBottomDock from "./components/Static/MobileBottomDock";
import FloatingActions from "./components/FloatingActions";
import ScrollToTop from "./components/ScrollToTop";
import AppointmentModal from "./components/Modals/AppointmentModal";
import SearchModal from "./components/Modals/SearchModal";
import HomePage from "./pages/Home";
import DepartmentsPage from "./pages/DepartmentsPage";
import ContactPage from "./pages/Contact";
import GalleryPage from "./pages/GalleryPage";
import AppointmentPage from "./pages/Appointment";
import CareersPage from "./pages/CareersPage";
import EventsPage from "./pages/EventsPage";
import DepartmentPage from "./templates/DepartmentPage";
import SimplePage from "./templates/SimplePage";
import SchemePage from "./templates/SchemePage";
import ServicePage from "./templates/ServicePage";
import {
  DEPARTMENT_ROUTES,
  DIRECTORY_PATHS,
  SIMPLE_ROUTES,
  SCHEME_ROUTES,
  SERVICE_ROUTES,
} from "./routes";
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
      <ScrollToTop />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#0D1117] focus:text-white focus:text-xs focus:font-bold"
      >
        Skip to main content
      </a>

      <Header onOpenBooking={handleOpenBooking} onOpenSearch={() => setSearchOpen(true)} />

      <main id="main-content" className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage onOpenBooking={handleOpenBooking} />} />

          {DIRECTORY_PATHS.map((dirPath) => (
            <Route key={dirPath} path={dirPath} element={<DepartmentsPage onOpenBooking={handleOpenBooking} />} />
          ))}

          {DEPARTMENT_ROUTES.map((route) => (
            <Route key={route.path} path={route.path} element={<DepartmentPage slug={route.slug} onOpenBooking={handleOpenBooking} />} />
          ))}

          {SIMPLE_ROUTES.map((route) => (
            <Route key={route.path} path={route.path} element={<SimplePage slug={route.slug} onOpenBooking={handleOpenBooking} />} />
          ))}

          {SCHEME_ROUTES.map((route) => (
            <Route key={route.path} path={route.path} element={<SchemePage slug={route.slug} onOpenBooking={handleOpenBooking} />} />
          ))}

          {SERVICE_ROUTES.map((route) => (
            <Route key={route.path} path={route.path} element={<ServicePage slug={route.slug} onOpenBooking={handleOpenBooking} />} />
          ))}

          <Route path="/contact-2" element={<ContactPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/book-an-appointment" element={<AppointmentPage onOpenBooking={handleOpenBooking} />} />
          <Route path="/appointment" element={<AppointmentPage onOpenBooking={handleOpenBooking} />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/news-release" element={<EventsPage />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer onOpenBooking={handleOpenBooking} />
      <FloatingActions />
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
