import Cheesecake from "./Cheesecake";
import ContactForm from "./Contact-Form";
import Footer from "./Footer";
import Header from "./Header";
import History from "./History";
import Intro from "./Intro";
import Products from "./Products";

const HomeScreen = () => {
  return (
    <div>
      <Intro />
      <Products />
      <Cheesecake />
      <History />

      <Footer />
    </div>
  );
};

export default HomeScreen;
