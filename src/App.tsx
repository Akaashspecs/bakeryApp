import { Route, Routes } from "react-router-dom";
import Cheesecake from "./Cheesecake";
import ContactForm from "./Contact-Form";
import Footer from "./Footer";
import Header from "./Header";
import History from "./History";
import HomeScreen from "./HomeScreen";
import Intro from "./Intro";
import Products from "./Products";
import About from "./About";
import BlogSection from "./BlogSection";
import Booking from "./Booking";

function App() {
  return (
    <div className="w-screen h-screen ">
      <Header />
      <Routes>
        <Route path="/" element={<HomeScreen />} />
        <Route path="/about" element={<About />} />

        <Route path="/blog" element={<BlogSection />} />
        <Route path="/contact" element={<ContactForm />} />
        <Route path="/booking" element={<Booking />} />
      </Routes>
    </div>
  );
}

export default App;
