import { BrowserRouter, Route, Routes } from "react-router-dom"
import Login from "./features/auth/Login"
import SignUp from "./features/auth/SignUp"
import ProtectedRoute from './routes/ProtectedRoute'
import Home from "./features/home/Home"
import PatientDashboard from './features/dashboards/patient/PatientDashboard'
import DoctorDashboard from './features/dashboards/doctor/DoctorDashboard'
import DashboardLayout from "./features/dashboards/layout/DashboardLayout"
import Reports from "./features/dashboards/patient/reports/Reports"
import Appointments from "./features/dashboards/patient/appointments/Appointments"
import AskMyRecords from "./features/dashboards/patient/askAi/AskMyRecords"
import PatientOverview from "./features/dashboards/patient/overview/PatientOverview"
import PublicRoute from "./routes/PublicRoute"
import FindDoctors from "./features/dashboards/patient/findDoctor/FindDoctors"
import MedicalRecords from "./features/dashboards/patient/medicalRecords/MedicalRecords"
const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>

          <Route path="/" element={<Home />} />

          <Route element={<PublicRoute/>}>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
          </Route>
          
          <Route element={<ProtectedRoute />}>
            <Route element={<DashboardLayout />}>
              <Route path="/patient-dashboard" element={<PatientDashboard />}>
                <Route index element={<PatientOverview />} />
                <Route path="reports" element={<Reports />} />
                <Route path="find-doctors" element={<FindDoctors/>} />
                <Route path="appointments" element={<Appointments />} />
                <Route path="medical-records" element={<MedicalRecords/>} />
                <Route path="ask" element={<AskMyRecords />} />
              </Route>
              <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
            </Route>
          </Route>

        </Routes>
      </BrowserRouter>

    </div>
  )
}

export default App
