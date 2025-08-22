import React from 'react';
import './App.css';
import { useTranslation } from 'react-i18next';

// Import tất cả các component
import Header from './components/Header';
import Hero from './components/Hero';
import TructIndicators from './components/TructIndicators';
import Services from './components/Services';
import FeatureProperties from './components/FeatureProperties';
import NewAndReports from './components/NewAndReports';
import Testimonials from './components/Testimonials';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import Experts from './components/Experts';
import RedefineEvent from './components/RedefineEvent';
import CursorSpotlight from './components/cusron/CursorSpotlight'

function App() {

  return (
    <div className="App">
      <CursorSpotlight />
      <Header />
      <main>
        <Hero />
        <TructIndicators />
        <RedefineEvent />
        <Services />

        <FeatureProperties />
        <NewAndReports />
        <Testimonials />
        <Experts />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;