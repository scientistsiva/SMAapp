import React, { useState, useEffect } from 'react';
import { Mail, Smartphone, ArrowRight, ShieldCheck, Lock, UserPlus, User, Briefcase, Building2, CheckSquare, Camera, X, AlertTriangle } from 'lucide-react';
import { loginWithName } from '../services/authService';
import { User as AppUser } from '../types';

interface LoginScreenProps {
  onLoginSuccess: (user: AppUser) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess }) => {
  const [loginName, setLoginName] = useState(''); 
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSimpleLogin = () => {
    if (!loginName.trim()) {
      setError('Please enter your name');
      return;
    }
    setLoading(true);
    try {
      const user = loginWithName(loginName);
      onLoginSuccess(user);
    } catch (e: any) {
      setError('Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-600 to-brand-800 flex flex-col items-center justify-center p-6 text-white overflow-y-auto">
      
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden text-gray-800 animate-scale-in my-8 relative">
        
        {/* Header */}
        <div className="p-8 text-center border-b bg-brand-50 border-brand-100">
          <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm bg-brand-100 text-brand-600">
            <User size={32} />
          </div>
          <h1 className="text-2xl font-bold text-brand-900">
            Welcome to SMA
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Secure Mobile Accounts
          </p>
        </div>

        <div className="p-8 flex flex-col justify-center">
          <div className="space-y-6 animate-fade-in">
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">Your Name</label>
              <div className="relative">
                <input 
                  type="text" 
                  value={loginName}
                  onChange={(e) => setLoginName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSimpleLogin()}
                  className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-brand-500 outline-none font-bold text-lg transition-all"
                  placeholder="Enter your name to start"
                  autoFocus
                />
              </div>
            </div>

            <button 
              onClick={handleSimpleLogin}
              disabled={loading}
              className="w-full bg-brand-600 text-white py-4 rounded-2xl font-bold hover:bg-brand-700 shadow-lg flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-70"
            >
              {loading ? 'Entering...' : <>Enter Application <ArrowRight size={18} /></>}
            </button>
          </div>
        </div>

        {/* Global Error Display */}
        {error && (
          <div className="mx-8 mb-6 p-3 bg-red-50 text-red-500 text-sm rounded-lg text-center border border-red-100">
            {error}
          </div>
        )}

        <div className="bg-gray-50 p-4 border-t border-gray-100 text-center">
           <p className="text-xs text-gray-400">
             No password required for this version.
           </p>
        </div>
      </div>
      
      <div className="text-white/50 text-xs mt-4">
         SMES Olagadam Main Branch • Official App
      </div>
    </div>
  );
};
