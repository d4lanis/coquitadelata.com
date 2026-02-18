import './App.css';
import { Navbar } from '@/sections/Navbar';
import { Hero } from '@/sections/Hero';
import { Services } from '@/sections/Services';
import { Process } from '@/sections/Process';
import { Results } from '@/sections/Results';
import { CTA } from '@/sections/CTA';
import { ContactForm } from '@/sections/ContactForm';
import { Footer } from '@/sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#0B0B0F]">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Process />
        <Results />
        <CTA />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
