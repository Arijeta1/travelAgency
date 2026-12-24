import Navbar from "./components/Navbar";
import ContactInfo from "./components/ContactInfo";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

function App() {
    const site = import.meta.env.VITE_SITE_URL || "http://localhost:5500";

    return (
        <>
            <Navbar site={site} />
            <main>
                <ContactInfo phone="+383 4X XXX XXX" email="info@example.com" address="Prishtinë, Kosovë" />
                <ContactForm />
            </main>
            <Footer site={site} />
        </>
    );
}

export default App;
