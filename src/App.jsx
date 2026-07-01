import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/header.jsx';
import Footer from './components/Footer.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import Home from './pages/Home.jsx';
import Aboutus from './pages/Aboutus.jsx';
import Blogs from './pages/Blogs.jsx';
import BlogDetails from "./pages/BlogDetails.jsx";
import Contactus from './pages/Contactus.jsx';
import GalleryPage from './pages/Gallery.jsx';
import ChatbotWidget from './components/chatbotwidget.jsx';
import WhatsappButton from './components/Whatsappbtn.jsx';
import './index.css';

const routerBasename = import.meta.env.BASE_URL.replace(/\/$/, '');

function App() {
  return (
    <Router basename={routerBasename}>
      <Header />
      <ScrollToTop />
      <ChatbotWidget /> 
      <WhatsappButton />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<Aboutus />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/blog/:id" element={<BlogDetails />} />
        <Route path="/contact" element={<Contactus />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
