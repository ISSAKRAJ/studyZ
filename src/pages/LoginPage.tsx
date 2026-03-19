import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, Github, Mail, ArrowRight } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { Button } from '../components/ui/Button';

export function LoginPage() {
  const { login, completeAuth } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState<'login' | 'verify'>('login');
  const [verifyTier, setVerifyTier] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [verifying, setVerifying] = useState(false);

  const handleLogin = () => {
    login();
    setStep('verify');
  };

  const handleVerify = () => {
    setVerifying(true);
    setTimeout(() => {
      setVerifying(false);
      completeAuth();
      navigate('/dashboard');
    }, 1500);
  };

  if (step === 'verify') {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-14 h-14 bg-gradient-to-br from-brand-500 to-brand-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Zap className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-display font-bold text-white mb-2">Verify Your Identity</h1>
            <p className="text-gray-400 text-sm">Choose your verification method to unlock StudZ</p>
          </div>

          <div className="space-y-4">
            {/* Tier 1 */}
            <button
              onClick={() => setVerifyTier('tier1')}
              className={`w-full text-left p-4 rounded-xl border transition-all ${
                verifyTier === 'tier1'
                  ? 'bg-brand-600/10 border-brand-500/50 ring-1 ring-brand-500/30'
                  : 'bg-gray-900/50 border-gray-800 hover:border-gray-700'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                  <Mail className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-white">Tier 1: College Email</h3>
                    <span className="px-2 py-0.5 text-xs bg-green-500/10 text-green-400 rounded-full border border-green-500/20">Instant</span>
                  </div>
                  <p className="text-sm text-gray-400 mt-1">Verify using your .ac.in college email address</p>
                </div>
              </div>
              {verifyTier === 'tier1' && (
                <div className="mt-4 ml-13">
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="your.name@college.ac.in"
                    className="w-full px-4 py-2.5 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500"
                  />
                </div>
              )}
            </button>

            {/* Tier 2 */}
            <button
              onClick={() => setVerifyTier('tier2')}
              className={`w-full text-left p-4 rounded-xl border transition-all ${
                verifyTier === 'tier2'
                  ? 'bg-brand-600/10 border-brand-500/50 ring-1 ring-brand-500/30'
                  : 'bg-gray-900/50 border-gray-800 hover:border-gray-700'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-white">Tier 2: College ID Card</h3>
                    <span className="px-2 py-0.5 text-xs bg-blue-500/10 text-blue-400 rounded-full border border-blue-500/20">&lt; 2 hours</span>
                  </div>
                  <p className="text-sm text-gray-400 mt-1">Upload a photo of your college ID - AI OCR extracts details</p>
                </div>
              </div>
            </button>

            {/* Tier 3 */}
            <button
              onClick={() => setVerifyTier('tier3')}
              className={`w-full text-left p-4 rounded-xl border transition-all ${
                verifyTier === 'tier3'
                  ? 'bg-brand-600/10 border-brand-500/50 ring-1 ring-brand-500/30'
                  : 'bg-gray-900/50 border-gray-800 hover:border-gray-700'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-purple-500/10 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-5 h-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-white">Tier 3: Z-Pioneer Vouching</h3>
                    <span className="px-2 py-0.5 text-xs bg-purple-500/10 text-purple-400 rounded-full border border-purple-500/20">Same day</span>
                  </div>
                  <p className="text-sm text-gray-400 mt-1">Get vouched by a Z-Pioneer from your campus</p>
                </div>
              </div>
            </button>
          </div>

          <Button
            onClick={handleVerify}
            disabled={!verifyTier || verifying}
            className="w-full mt-6"
            size="lg"
          >
            {verifying ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                Verifying...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                Verify & Continue <ArrowRight className="w-4 h-4" />
              </span>
            )}
          </Button>

          <p className="text-center text-xs text-gray-500 mt-4">
            50 Z-Fuel coins will be granted on successful verification
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-gradient-to-br from-brand-500 to-brand-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Zap className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-display font-bold text-white mb-2">Welcome to StudZ</h1>
          <p className="text-gray-400 text-sm">Sign in to start building your verified academic identity</p>
        </div>

        <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 space-y-4">
          <button
            onClick={handleLogin}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-white hover:bg-gray-100 text-gray-900 rounded-xl font-medium transition-colors"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" /><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" /><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" /><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" /></svg>
            Continue with Google
          </button>

          <button
            onClick={handleLogin}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-xl font-medium transition-colors border border-gray-700"
          >
            <Github className="w-5 h-5" />
            Continue with GitHub
          </button>
        </div>

        <p className="text-center text-xs text-gray-500 mt-6">
          By signing in, you agree to StudZ Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
}
