import { Routes, Route, Navigate } from 'react-router-dom'
import SpicesLanding from '../SpicesLanding.jsx'
import NineSignatureSpices from './pages/NinesignatureSpices.jsx'
import Contact from '../Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
    return (
        <>
            <Routes>
                <Route path="/" element={<SpicesLanding />} />
                <Route path="/spices-range" element={<SpicesLanding />} />
                <Route path="/ninesignaturespices" element={<NineSignatureSpices />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<Navigate to="/spices-range" replace />} />
            </Routes>
            <Footer />
        </>
    )
}
