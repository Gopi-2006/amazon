import React, { useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const SignInModal: React.FC = () => {
  const { isSignInModalOpen, setSignInModalOpen, signIn, toastMessage } = useStore();
  const [name, setName] = useState('Alex Mercer');
  const [email, setEmail] = useState('alex.mercer@example.com');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    signIn(name, email);
  };

  return (
    <>
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#131921] text-white px-4 py-3 rounded-md shadow-xl border border-[#3a4553] flex items-center gap-2.5 text-sm animate-fade-in">
          <CheckCircle2 size={18} className="text-[#ff9900] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {isSignInModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55">
          <div className="bg-white rounded-lg shadow-2xl w-full max-w-sm overflow-hidden relative">
            <button
              type="button"
              onClick={() => setSignInModalOpen(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-700 cursor-pointer"
              aria-label="Close sign in"
            >
              <X size={20} />
            </button>

            <div className="p-6">
              <div className="text-center mb-4">
                <span className="text-2xl font-extrabold tracking-tight text-[#0f1111]">
                  amazon
                </span>
                <span className="text-xs font-semibold text-[#ff9900]">.com</span>
              </div>

              <h2 className="text-xl font-medium text-[#0f1111] mb-4">Sign in</h2>

              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold text-[#0f1111] mb-1">
                    Your name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-400 rounded-xs text-sm focus:ring-2 focus:ring-[#ff9900] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0f1111] mb-1">
                    Email or mobile phone number
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-400 rounded-xs text-sm focus:ring-2 focus:ring-[#ff9900] outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2 text-sm amz-btn-primary cursor-pointer"
                >
                  Continue
                </button>
              </form>

              <p className="text-[11px] text-[#565959] mt-4 leading-relaxed">
                By continuing, you agree to Amazon&apos;s{' '}
                <span className="amz-link cursor-pointer">Conditions of Use</span> and{' '}
                <span className="amz-link cursor-pointer">Privacy Notice</span>.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
