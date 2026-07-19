import React, { useState } from 'react';

const Signup = ({ onSignup, onBack }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!name || !email || !password) {
      setError('Please fill in all fields.');
      return;
    }
    setError('');
    onSignup({ name, email, password });
  };

  return (
    <section className="relative w-full max-w-3xl mx-auto px-6 md:px-12 lg:px-24 py-16">
      <div className="bg-white shadow-2xl rounded-3xl p-10 border border-gray-100">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-sm text-primary uppercase font-semibold tracking-[0.25em]">Sign Up</p>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900">Create your account</h2>
            <p className="mt-2 text-sm text-slate-500">Fill in the details to get started with your personalized journey.</p>
          </div>
          <button onClick={onBack} className="text-sm text-gray-500 hover:text-slate-900">Back Home</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">Full Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              type="text"
              placeholder="John Doe"
              className="mt-2 w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm text-slate-900 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="you@example.com"
              className="mt-2 w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm text-slate-900 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="Create a password"
              className="mt-2 w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm text-slate-900 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            className="w-full rounded-2xl bg-primary px-5 py-3 text-white text-sm font-semibold transition hover:bg-[#5b21b6]"
          >
            Create Account
          </button>
        </form>
      </div>
    </section>
  );
};

export default Signup;
