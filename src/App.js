import React, { useEffect } from 'react' // Step 1: useEffect ko import karein
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from 'react-router-dom' // Step 1: Hooks ko import karein

import ScrollToTop from './components/ScrollTop'
import Layouts from './components/Layouts/Layouts'
import About from './Pages/About/About'
import Location from './Pages/Location/LocationPage'
import PatientReview from './Pages/PatientReview/PatientReviewPage'
import { OrthopedicPage } from './Pages/Orthopedic/OrthopedicPage'
import NotFoundPage from './Pages/PageNotFound/PageNotFound'

// Step 2: Redirect ka logic is component me daalein
const RedirectLogic = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // Yeh code page ke pehli baar load hone par ya refresh hone par chalega
    if (location.pathname !== '/') {
      navigate('/'); // Agar user homepage par nahi hai, to use homepage par bhej do
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Khali array [] ka matlab hai ki yeh code sirf ek baar hi chalega

  return null; // Yeh component screen par kuch nahi dikhayega
}

const App = () => {
  return (
    <BrowserRouter>
      <RedirectLogic /> {/* Step 3: Logic wale component ko yahan add karein */}
      <ScrollToTop/>
      <Routes>
        <Route path="/" element={<Layouts />} />
        <Route path="/about" element={<About />} />
        <Route path="/location" element={<Location />} />
        <Route path="/patientreview" element={<PatientReview />} />
        <Route path="/Orthopedic" element={<OrthopedicPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App