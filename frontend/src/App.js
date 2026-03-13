import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import PetProfile from "./pages/PetProfile";
import VetAppointment from "./pages/VetAppointment";
import MedicalRecords from "./pages/MedicalRecords";
import VideoConsultation from "./pages/VideoConsultation";
import EmergencyVet from "./pages/EmergencyVet";
import VaccinationReminder from "./pages/VaccinationReminder";
import VetProfiles from "./pages/VetProfiles";
import MedicalReports from "./pages/MedicalReports";
import NearbyClinics from "./pages/NearbyClinics";
import ChatWithVet from "./pages/ChatWithVet";
import PetCareTips from "./pages/PetCareTips";
import PetAdoption from "./pages/PetAdoption";
import AdminDashboard from "./pages/AdminDashboard";
import AISymptomChecker from "./pages/AISymptomChecker";
import PublicChat from "./pages/PublicChat";




function App() {
    return ( < BrowserRouter >

            ``
            `
  <Routes>

    <Route path="/" element={<Login />} />

    <Route path="/signup" element={<Signup />} />

    <Route path="/home" element={<Home />} />

    <Route path="/pets" element={<PetProfile />} />

    <Route path="/appointments" element={<VetAppointment />} />

    <Route path="/records" element={<MedicalRecords />} />

    <Route path="/video-consultation" element={<VideoConsultation />} />

    <Route path="/emergency" element={<EmergencyVet />} />
    <Route path="/vaccination" element={<VaccinationReminder />} />
    <Route path="/vets" element={<VetProfiles />} />
    <Route path="/medical-reports" element={<MedicalReports />} />
    <Route path="/nearby-clinics" element={<NearbyClinics />} />
    <Route path="/chat" element={<ChatWithVet />} />
    <Route path="/pet-care-tips" element={<PetCareTips />} />
    <Route path="/adoption" element={<PetAdoption />} />
    <Route path="/admin" element={<AdminDashboard />} />
    <Route path="/ai-checker" element={<AISymptomChecker />} />
    <Route path="/community-chat" element={<PublicChat />} />



  </Routes>

</BrowserRouter>


    );
}

export default App;