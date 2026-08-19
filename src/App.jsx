import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import ExploreCities from './components/ExploreCities';
import LuxuryProperties from './components/LuxuryProperties';
import Agents from './components/Agents';
import Testimonials from './components/Testimonials';
import ContactAndFooter from './components/ContactAndFooter';
import Login from './components/Login';
import SignUp from './components/SignUp';
import ForgotPassword from './components/ForgotPassword';
import ResetPassword from './components/ResetPassword';

function App() {
  const [view, setView] = useState('home');
  const [user, setUser] = useState(null);

  if (view === 'login') return <Login setView={setView} setUser={setUser} />;
  if (view === 'signup') return <SignUp setView={setView} setUser={setUser} />;
  if (view === 'forgot') return <ForgotPassword setView={setView} />;
  if (view === 'reset') return <ResetPassword setView={setView} />;

  return (
    <div className="min-h-screen bg-white text-slate-800 selection:bg-meneto-gold selection:text-white flex flex-col">
      {/* Navigation Header */}
      <Navbar setView={setView} user={user} setUser={setUser} />

      {/* Hero Section */}
      <Hero />

      {/* Main sections */}
      <main className="flex-grow">
        {/* About Us */}
        <AboutUs />

        {/* Explore Cities */}
        <ExploreCities />

        {/* Explore Luxury Properties */}
        <LuxuryProperties />

        {/* Explore Agents */}
        <Agents />

        {/* Explore Testimonials */}
        <Testimonials />
      </main>

      {/* Contact CTA & Footer */}
      <ContactAndFooter />
    </div>
  );
}

export default App;
