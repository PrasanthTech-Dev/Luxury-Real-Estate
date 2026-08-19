import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import authLoginImg from '../assets/auth-login.png';
import logoImg from '../assets/Group 1077.png';

export default function Login({ setView, setUser }) {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }

    let displayName = 'Prasanth';
    if (email) {
      const part = email.split('@')[0];
      displayName = part.charAt(0).toUpperCase() + part.slice(1);
    }

    setSuccess('Signed in successfully! Redirecting...');
    setTimeout(() => {
      setUser({ name: displayName, email: email });
      setView('home');
    }, 1500);
  };

  return (
    <div className="min-h-screen w-full bg-[#F5EFE6] flex items-center justify-center p-0 md:p-6 lg:p-12 font-sans text-slate-800">
      {/* Main card container */}
      <div className="w-full max-w-6xl min-h-screen md:min-h-[600px] md:h-[85vh] bg-white rounded-none md:rounded-[2rem] shadow-2xl overflow-hidden flex flex-col md:flex-row">
        
        {/* Left Side: Image Panel */}
        <div className="w-full md:w-1/2 relative bg-meneto-blue-dark flex flex-col justify-between p-8 md:p-12 text-white min-h-[320px] md:min-h-0">
          {/* Background Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-60"
            style={{ backgroundImage: `url(${authLoginImg})` }}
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
              onClick={() => setView('home')} 
              className="flex items-center space-x-1.5 text-[10px] text-white/80 hover:text-white transition-colors uppercase tracking-[0.15em] font-medium font-sans border border-white/20 rounded-full px-4 py-1.5 bg-black/10 hover:bg-black/20"
            >
              <span>← Back to home</span>
            </button>
          </div>

          {/* Middle: Brand Slogan */}
          <div className="relative z-10 my-auto py-12 md:py-0">
            <span className="font-serif italic text-meneto-gold text-lg md:text-xl block mb-2 font-light">Welcome back</span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light leading-tight tracking-wide text-white">
              Every key you hold<br />
              opens a life you're<br />
              building.
            </h2>
          </div>

          {/* Bottom: Step & Circle Stamp */}
          <div className="relative z-10 flex justify-between items-end w-full">
            <div className="flex items-center space-x-4 text-[10px] tracking-[0.15em] uppercase text-white/60">
              <span>Step 1</span>
              <span className="h-[1px] w-8 bg-white/20" />
              <span className="text-white">Sign in</span>
            </div>
            
            {/* Rotating SVG Stamp */}
            <div className="relative w-16 h-16 animate-[spin_20s_linear_infinite] opacity-60 hidden sm:block">
              <svg className="w-full h-full" viewBox="0 0 100 100">
                <path id="stampPath" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="none" />
                <text className="fill-white text-[7px] uppercase tracking-[0.25em] font-semibold">
                  <textPath href="#stampPath" startOffset="0%">
                    • the explore • the city
                  </textPath>
                </text>
              </svg>
            </div>
          </div>
        </div>

        {/* Right Side: Form Panel */}
        <div className="w-full md:w-1/2 bg-white p-8 md:p-12 lg:p-16 flex flex-col justify-center relative">
          <div className="max-w-md w-full mx-auto">
            {/* Header */}
            <div className="mb-8">
              <span className="font-serif italic text-meneto-gold text-xl md:text-2xl block mb-1">Sign in</span>
              <h1 className="font-serif text-3xl md:text-4xl font-semibold text-meneto-blue-dark tracking-wide">Welcome Back</h1>
              <p className="text-sm text-slate-500 mt-2 font-sans leading-relaxed">
                Log in to manage your saved listings, agent messages, and viewing schedule.
              </p>
            </div>

            {/* Error / Success Toast */}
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
            <form onSubmit={handleSubmit} className="space-y-5">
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

              {/* Password */}
              <div>
                <label className="text-[10px] tracking-[0.15em] font-bold text-meneto-blue-dark/70 uppercase mb-2 block font-sans">
                  Password
                </label>
                <div className="relative flex items-center">
                  <Lock className="absolute left-4 w-4 h-4 text-meneto-blue-dark/30" />
                  <input 
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••" 
                    className="w-full pl-12 pr-12 py-3.5 bg-meneto-gold-light border border-transparent rounded-xl focus:border-meneto-gold focus:bg-white text-sm outline-none transition-all font-sans text-meneto-blue-dark placeholder-slate-400"
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 text-meneto-blue-dark/30 hover:text-meneto-blue-dark transition-colors focus:outline-none"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between text-xs pt-1">
                <label className="flex items-center space-x-2 text-slate-600 font-sans cursor-pointer select-none">
                  <input 
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-meneto-gold focus:ring-meneto-gold accent-meneto-gold cursor-pointer"
                  />
                  <span className="font-sans font-medium text-slate-500">Remember me</span>
                </label>
                <button 
                  type="button" 
                  onClick={() => setView('forgot')} 
                  className="text-meneto-gold-dark hover:text-meneto-gold hover:underline font-sans font-semibold transition-colors"
                >
                  Forgot Password?
                </button>
              </div>

              {/* Submit Button */}
              <button 
                type="submit" 
                className="w-full py-4 bg-meneto-gold hover:bg-meneto-gold-dark text-white rounded-xl font-sans font-semibold text-xs uppercase tracking-[0.2em] transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center space-x-2 group"
              >
                <span>Log In</span>
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </button>
            </form>

            {/* Divider */}
            <div className="relative flex items-center my-6">
              <div className="flex-grow border-t border-slate-200" />
              <span className="flex-shrink mx-4 text-[9px] tracking-[0.2em] font-bold text-slate-400 uppercase font-sans">
                Or continue with
              </span>
              <div className="flex-grow border-t border-slate-200" />
            </div>

            {/* Social Logins */}
            <div className="grid grid-cols-2 gap-4">
              <button 
                type="button" 
                onClick={() => {
                  setSuccess('Signing in with Google...');
                  setTimeout(() => {
                    setUser({ name: 'Prasanth', email: 'prasanth@gmail.com' });
                    setView('home');
                  }, 1500);
                }}
                className="flex items-center justify-center space-x-2.5 py-3 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 rounded-xl text-xs font-semibold text-slate-700 font-sans transition-all active:scale-[0.98]"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#EA4335" d="M12 5.04c1.62 0 3.08.56 4.22 1.64l3.15-3.15C17.45 1.71 14.94 1 12 1 7.35 1 3.39 3.67 1.48 7.56l3.78 2.93c.89-2.67 3.39-4.45 6.74-4.45z"/>
                  <path fill="#4285F4" d="M23.49 12.27c0-.81-.07-1.59-.2-2.36H12v4.51h6.46c-.29 1.48-1.14 2.73-2.42 3.58v2.96h3.89c2.28-2.1 3.56-5.19 3.56-8.69z"/>
                  <path fill="#34A853" d="M12 23c3.24 0 5.97-1.07 7.96-2.91l-3.89-2.96c-1.1.74-2.51 1.18-4.07 1.18-3.35 0-5.85-1.78-6.74-4.45H1.38v3.05C3.39 20.33 7.35 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.26 13.86c-.23-.67-.36-1.39-.36-2.13s.13-1.46.36-2.13V6.55H1.38c-.89 1.78-1.38 3.77-1.38 5.72s.49 3.94 1.38 5.72l3.88-3.13z"/>
                </svg>
                <span>Google</span>
              </button>
              <button 
                type="button" 
                onClick={() => {
                  setSuccess('Signing in with Facebook...');
                  setTimeout(() => {
                    setUser({ name: 'Prasanth', email: 'prasanth@gmail.com' });
                    setView('home');
                  }, 1500);
                }}
                className="flex items-center justify-center space-x-2.5 py-3 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 rounded-xl text-xs font-semibold text-slate-700 font-sans transition-all active:scale-[0.98]"
              >
                <svg className="w-4 h-4 fill-[#1877F2]" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                <span>Facebook</span>
              </button>
            </div>

            {/* Footer */}
            <div className="mt-8 text-center text-xs text-slate-500 font-sans">
              Don't have an account?{' '}
              <button 
                type="button" 
                onClick={() => setView('signup')} 
                className="text-meneto-blue-dark font-bold hover:underline"
              >
                Sign up
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
