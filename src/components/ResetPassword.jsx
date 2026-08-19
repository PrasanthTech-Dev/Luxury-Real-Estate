import React, { useState } from 'react';
import { Lock, Eye, EyeOff } from 'lucide-react';
import authResetImg from '../assets/auth-reset.png';
import logoImg from '../assets/Group 1077.png';

export default function ResetPassword({ setView }) {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Password strength calculation
  const getPasswordStrength = (pass) => {
    let score = 0;
    if (!pass) return score;
    if (pass.length >= 8) score += 1;
    if (/[A-Z]/.test(pass)) score += 1;
    if (/[0-9]/.test(pass)) score += 1;
    if (/[^A-Za-z0-9]/.test(pass)) score += 1;
    return score;
  };

  const strength = getPasswordStrength(password);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!password || !confirmPassword) {
      setError('Please fill in all fields.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }

    setSuccess('Password reset successfully! Redirecting to Login page...');
    setTimeout(() => {
      setView('login');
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
            style={{ backgroundImage: `url(${authResetImg})` }}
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
            <span className="font-serif italic text-meneto-gold text-lg md:text-xl block mb-2 font-light">Almost there</span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light leading-tight tracking-wide text-white">
              One new key<br />
              for the home<br />
              you've built.
            </h2>
          </div>

          {/* Bottom: Step & Circle Stamp */}
          <div className="relative z-10 flex justify-between items-end w-full">
            <div className="flex items-center space-x-4 text-[10px] tracking-[0.15em] uppercase text-white/60">
              <span>Step 2</span>
              <span className="h-[1px] w-8 bg-white/20" />
              <span className="text-white">Set new password</span>
            </div>
            
            {/* Rotating SVG Stamp */}
            <div className="relative w-16 h-16 animate-[spin_20s_linear_infinite] opacity-60 hidden sm:block">
              <svg className="w-full h-full" viewBox="0 0 100 100">
                <path id="stampPath" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="none" />
                <text className="fill-white text-[7px] uppercase tracking-[0.25em] font-semibold">
                  <textPath href="#stampPath" startOffset="0%">
                    • PASSWORD • NEW • GEOMETRY
                  </textPath>
                </text>
              </svg>
            </div>
          </div>
        </div>

        {/* Right Side: Form Panel */}
        <div className="w-full md:w-1/2 bg-white p-8 md:p-12 lg:p-16 flex flex-col justify-center relative">
          <div className="max-w-md w-full mx-auto">
            {/* Lock Icon Circle */}
            <div className="w-12 h-12 rounded-full bg-meneto-gold-light flex items-center justify-center mb-6">
              <Lock className="w-5 h-5 text-meneto-gold-dark" />
            </div>

            {/* Header */}
            <div className="mb-8">
              <span className="font-serif italic text-meneto-gold text-xl md:text-2xl block mb-1">Reset password</span>
              <h1 className="font-serif text-3xl md:text-4xl font-semibold text-meneto-blue-dark tracking-wide">Create New Password</h1>
              <p className="text-sm text-slate-500 mt-3 font-sans leading-relaxed">
                Your new password must be different from previously used passwords, and at least 8 characters long.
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
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* New Password */}
              <div>
                <label className="text-[10px] tracking-[0.15em] font-bold text-meneto-blue-dark/70 uppercase mb-2 block font-sans">
                  New Password
                </label>
                <div className="relative flex items-center">
                  <Lock className="absolute left-4 w-4 h-4 text-meneto-blue-dark/30" />
                  <input 
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter new password" 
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

                {/* Password Strength Indicator */}
                <div className="mt-2.5 space-y-1.5">
                  <div className="grid grid-cols-4 gap-1.5 h-1">
                    <div className={`rounded-full h-full transition-all duration-300 ${strength >= 1 ? 'bg-red-400' : 'bg-slate-200'}`} />
                    <div className={`rounded-full h-full transition-all duration-300 ${strength >= 2 ? 'bg-orange-400' : 'bg-slate-200'}`} />
                    <div className={`rounded-full h-full transition-all duration-300 ${strength >= 3 ? 'bg-yellow-400' : 'bg-slate-200'}`} />
                    <div className={`rounded-full h-full transition-all duration-300 ${strength >= 4 ? 'bg-meneto-gold' : 'bg-slate-200'}`} />
                  </div>
                  <span className="text-[10px] text-slate-400 font-sans block leading-none">
                    Use 8+ characters with a mix of letters, numbers & symbols
                  </span>
                </div>
              </div>

              {/* Confirm New Password */}
              <div>
                <label className="text-[10px] tracking-[0.15em] font-bold text-meneto-blue-dark/70 uppercase mb-2 block font-sans">
                  Confirm New Password
                </label>
                <div className="relative flex items-center">
                  <Lock className="absolute left-4 w-4 h-4 text-meneto-blue-dark/30" />
                  <input 
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Repeat new password" 
                    className="w-full pl-12 pr-4 py-3.5 bg-meneto-gold-light border border-transparent rounded-xl focus:border-meneto-gold focus:bg-white text-sm outline-none transition-all font-sans text-meneto-blue-dark placeholder-slate-400"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button 
                type="submit" 
                className="w-full py-4 bg-meneto-gold hover:bg-meneto-gold-dark text-white rounded-xl font-sans font-semibold text-xs uppercase tracking-[0.2em] transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center space-x-2 group"
              >
                <span>Reset Password</span>
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </button>
            </form>

            {/* Footer */}
            <div className="mt-8 text-center text-xs text-slate-500 font-sans">
              Back to{' '}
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
