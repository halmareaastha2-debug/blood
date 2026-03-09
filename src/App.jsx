import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import { useEffect } from "react";
import { seedSampleData } from "./utils/seedData";
import Home from "./pages/Home/Home";
import AddDonor from "./pages/AddDonor/AddDonor";
import DonorList from "./pages/DonorList/DonorList";
import RequestBlood from "./pages/RequestBlood/RequestBlood";
import BloodStock from "./pages/BloodStock/BloodStock";

import Login from "./pages/Login/Login";
import Profile from "./pages/Profile/Profile";

import PrivateRoute from "./components/PrivateRoute";

import AdminDashboard from "./pages/Admin/AdminDashboard";
import DonorManagement from "./pages/Admin/DonorManagement";
import BloodRequests from "./pages/Admin/BloodRequests";
import Analytics from "./pages/Admin/Analytics";
import AdminRequests from "./pages/AdminRequests/AdminRequests";

function App() {
useEffect(() => {
  seedSampleData();
}, []);
  return (

    <BrowserRouter>

      {/* Navbar */}

      <Navbar />

      {/* Routes */}

      <Routes>

        {/* Public Routes */}

        <Route path="/" element={<Home />} />
        <Route path="/add-donor" element={<AddDonor />} />
        <Route path="/donors" element={<DonorList />} />
        <Route path="/request" element={<RequestBlood />} />
        <Route path="/stock" element={<BloodStock />} />
        <Route path="/login" element={<Login />} />

        {/* Profile (Protected) */}

        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
          }
        />

        {/* Admin Routes */}

        <Route
          path="/admin"
          element={
            <PrivateRoute>
              <AdminDashboard />
            </PrivateRoute>
          }
        />

        <Route
          path="/admin/donors"
          element={
            <PrivateRoute>
              <DonorManagement />
            </PrivateRoute>
          }
        />

        <Route
          path="/admin/requests"
          element={
            <PrivateRoute>
              <BloodRequests />
            </PrivateRoute>
          }
        />

        <Route
          path="/admin/analytics"
          element={
            <PrivateRoute>
              <Analytics />
            </PrivateRoute>
          }
        />

        <Route
          path="/admin/all-requests"
          element={
            <PrivateRoute>
              <AdminRequests />
            </PrivateRoute>
          }
        />

      </Routes>

      {/* Footer */}

      <Footer />

    </BrowserRouter>

  );

}

export default App;