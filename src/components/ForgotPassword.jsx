import React, { useState } from 'react';
import { Mail } from 'lucide-react';
import authForgotImg from '../assets/auth-forgot.png';
import logoImg from '../assets/Group 1077.png';

export default function ForgotPassword({ setView }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!email) {
      setError('Please enter your email address.');
      return;
    }

    setSuccess('Reset link sent! Redirecting to Reset Password page...');
    setTimeout(() => {
      setView('reset');
    }, 2000);
  };

  return (
    <div className="min-h-screen w-full bg-[#F5EFE6] flex items-center justify-center p-0 md:p-6 lg:p-12 font-sans text-slate-800">
      {/* Main card container */}
      <div className="w-full max-w-6xl min-h-screen md:min-h-[550px] md:h-[80vh] bg-white rounded-none md:rounded-[2rem] shadow-2xl overflow-hidden flex flex-col md:flex-row">
        
        {/* Left Side: Image Panel */}
        <div className="w-full md:w-1/2 relative bg-meneto-blue-dark flex flex-col justify-between p-8 md:p-12 text-white min-h-[320px] md:min-h-0">
          {/* Background Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-60"
            style={{ backgroundImage: `url(${authForgotImg})` }}
          />
          {/* Dark Overlay gradient for contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-meneto-blue-dark via-meneto-blue-dark/20 to-transparent z-0" />

          {/* Top: Logo & Back */}
          <div className="relative z-10 flex justify-between items-center w-full">
            <img 
              src={logoImg} 
              alt="MENETO Logo" 
              onClick={() => setView('home')} 
              className="h-5 md:h-6 w-auto hover:opacity-80 transition-opacity cursor-pointer object-contain" 
            />
            <button 
              onClick={() => setView('login')} 
              className="flex items-center space-x-1.5 text-[10px] text-white/80 hover:text-white transition-colors uppercase tracking-[0.15em] font-medium font-sans border border-white/20 rounded-full px-4 py-1.5 bg-black/10 hover:bg-black/20"
            >
              <span>← Back to login</span>
            </button>
          </div>

          {/* Middle: Brand Slogan */}
          <div className="relative z-10 my-auto py-12 md:py-0">
            <span className="font-serif italic text-meneto-gold text-lg md:text-xl block mb-2 font-light">No worries</span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light leading-tight tracking-wide text-white">
              We'll help you<br />
              find your way<br />
              back home.
            </h2>
          </div>

          {/* Bottom: Step & Circle Stamp */}
          <div className="relative z-10 flex justify-between items-end w-full">
            <div className="flex items-center space-x-4 text-[10px] tracking-[0.15em] uppercase text-white/60">
              <span>Step 1</span>
              <span className="h-[1px] w-8 bg-white/20" />
              <span className="text-white">Verify email</span>
            </div>
            
            {/* Rotating SVG Stamp */}
            <div className="relative w-16 h-16 animate-[spin_20s_linear_infinite] opacity-60 hidden sm:block">
              <svg className="w-full h-full" viewBox="0 0 100 100">
                <path id="stampPath" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="none" />
                <text className="fill-white text-[7px] uppercase tracking-[0.25em] font-semibold">
                  <textPath href="#stampPath" startOffset="0%">
                    • ACCESS • SECURE • ACCESS
                  </textPath>
                </text>
              </svg>
            </div>
          </div>
        </div>

        {/* Right Side: Form Panel */}
        <div className="w-full md:w-1/2 bg-white p-8 md:p-12 lg:p-16 flex flex-col justify-center relative">
          <div className="max-w-md w-full mx-auto">
            {/* Envelope Icon Circle */}
            <div className="w-12 h-12 rounded-full bg-meneto-gold-light flex items-center justify-center mb-6">
              <Mail className="w-5 h-5 text-meneto-gold-dark" />
            </div>

            {/* Header */}
            <div className="mb-8">
              <span className="font-serif italic text-meneto-gold text-xl md:text-2xl block mb-1">Trouble signing in?</span>
              <h1 className="font-serif text-3xl md:text-4xl font-semibold text-meneto-blue-dark tracking-wide">Forgot Password?</h1>
              <p className="text-sm text-slate-500 mt-3 font-sans leading-relaxed">
                Enter the email address linked to your account and we'll send you a secure link to reset your password.
              </p>
            </div>

            {/* Error / Success message */}
            {error && (
              <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-xs font-semibold font-sans border border-red-100 animate-pulse">
                {error}
              </div>
            )}
            {success && (
              <div className="mb-4 p-3 bg-green-50 text-green-600 rounded-lg text-xs font-semibold font-sans border border-green-100">
                {success}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Address */}
              <div>
                <label className="text-[10px] tracking-[0.15em] font-bold text-meneto-blue-dark/70 uppercase mb-2 block font-sans">
                  Email Address
                </label>
                <div className="relative flex items-center">
                  <Mail className="absolute left-4 w-4 h-4 text-meneto-blue-dark/30" />
                  <input 
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter the Email" 
                    className="w-full pl-12 pr-4 py-3.5 bg-meneto-gold-light border border-transparent rounded-xl focus:border-meneto-gold focus:bg-white text-sm outline-none transition-all font-sans text-meneto-blue-dark placeholder-slate-400"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button 
                type="submit" 
                className="w-full py-4 bg-meneto-gold hover:bg-meneto-gold-dark text-white rounded-xl font-sans font-semibold text-xs uppercase tracking-[0.2em] transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center space-x-2 group"
              >
                <span>Send Reset Link</span>
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </button>
            </form>

            {/* Footer */}
            <div className="mt-8 text-center text-xs text-slate-500 font-sans">
              Remember your password now?{' '}
              <button 
                type="button" 
                onClick={() => setView('login')} 
                className="text-meneto-blue-dark font-bold hover:underline"
              >
                Log in
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
