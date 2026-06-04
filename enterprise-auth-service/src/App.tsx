/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useState } from 'react';
import { Lock, Mail, User, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';

export default function App() {
  const [formData, setFormData] = useState({ fullName: '', email: '', password: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [successData, setSuccessData] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch('/api/v1/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error?.message || 'Registration failed');
      }

      setStatus('success');
      setSuccessData(data.data);
      setFormData({ fullName: '', email: '', password: '' });
    } catch (err: any) {
      setStatus('error');
      setErrorMessage(err.message);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-gray-100 font-sans flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[#111111] border border-white/10 p-8 rounded-2xl shadow-2xl relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[200px] h-[100px] bg-blue-500/20 blur-[80px] pointer-events-none" />

        <div className="relative z-10">
          {status === 'success' ? (
            <div className="text-center py-8 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="mx-auto w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center border border-green-500/20">
                <CheckCircle2 className="w-8 h-8 text-green-500" />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-medium tracking-tight text-white">Registration Complete</h2>
                <p className="text-sm text-gray-400">Your enterprise account has been provisioned.</p>
              </div>
              <div className="bg-black/50 p-4 rounded-lg border border-white/5 text-left space-y-2 font-mono text-xs text-gray-400">
                <p><span className="text-gray-500">USER_ID:</span> {successData?.id}</p>
                <p><span className="text-gray-500">EMAIL:</span> {successData?.email}</p>
                <p><span className="text-gray-500">TIMESTAMP:</span> {successData?.createdAt}</p>
              </div>
              <button
                onClick={() => setStatus('idle')}
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-sm font-medium transition-colors"
              >
                Register Another User
              </button>
            </div>
          ) : (
            <>
              <div className="mb-8 space-y-2">
                <h1 className="text-2xl font-medium tracking-tight text-white">Enterprise Access</h1>
                <p className="text-sm text-gray-400">Provision a new verified identity</p>
              </div>

              {status === 'error' && (
                <div className="mb-6 p-4 rounded-lg border border-red-500/20 bg-red-500/10 flex gap-3 text-sm animate-in fade-in slide-in-from-top-2">
                  <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
                  <p className="text-red-300 leading-relaxed">{errorMessage}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-gray-400 uppercase tracking-wider block">Full Name</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User className="h-4 w-4 text-gray-500" />
                    </div>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className="block w-full pl-10 pr-3 py-2.5 text-sm bg-black/50 border border-white/10 rounded-lg focus:ring-1 focus:ring-white/20 focus:border-white/30 text-white placeholder-gray-600 transition-colors"
                      placeholder="Jane Doe"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-gray-400 uppercase tracking-wider block">Corporate Email</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="h-4 w-4 text-gray-500" />
                    </div>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="block w-full pl-10 pr-3 py-2.5 text-sm bg-black/50 border border-white/10 rounded-lg focus:ring-1 focus:ring-white/20 focus:border-white/30 text-white placeholder-gray-600 transition-colors"
                      placeholder="jane.doe@enterprise.com"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-gray-400 uppercase tracking-wider block">Secure Password</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-4 w-4 text-gray-500" />
                    </div>
                    <input
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      className="block w-full pl-10 pr-3 py-2.5 text-sm bg-black/50 border border-white/10 rounded-lg focus:ring-1 focus:ring-white/20 focus:border-white/30 text-white placeholder-gray-600 transition-colors"
                      placeholder="••••••••"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-white text-black hover:bg-gray-200 border border-transparent rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                >
                  {status === 'loading' ? 'Provisioning Identity...' : 'Register Identity'}
                  {!status && <ArrowRight className="w-4 h-4 text-gray-600" />}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
