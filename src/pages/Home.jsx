import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import Services from "../components/Services/Services";
import Stats from "../components/Stats/Stats";
import Portfolio from "../components/Portfolio/Portfolio";
import Team from "../components/Team/Team";
import Testimonials from "../components/Testimonials/Testimonials";
import Pricing from "../components/Pricing/Pricing";
import Contact from "../components/Contact/Contact";
import Footer from "../components/Footer/footer";
import CaseStudies from "../components/CaseStudies/CaseStudies";
import ContactCTA from "../components/ContactCTA/ContactCTA";

function Home() {
  return (
    <>
        <Navbar />
        <Hero />
        <Services />
        <Stats />
        <Portfolio />
        <Team />
        <Testimonials />
        <Pricing />
        <Contact />
        <Footer />
        <CaseStudies />
        <ContactCTA />
    </>
  );
}

export default Home;