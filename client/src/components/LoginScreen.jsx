import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLogin } from '../hooks/useAuth';
import useAppStore from '../store/store';

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();
  const user = useAppStore((state) => state.user);

  const { mutate: loginUser, isPending, isError, error, isSuccess } = useLogin();

  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  const submitHandler = (e) => {
    e.preventDefault();
    loginUser({ email, password });
  };

  return (
    <div className="flex justify-center items-center">
      <div className="p-8 bg-gray-800 rounded-2xl shadow-2xl w-full max-w-md">
        <h2 className="text-3xl font-bold mb-6 text-center text-white">Sign In</h2>
        {isError && <div className="bg-red-500/20 text-red-300 p-3 rounded-lg mb-4 text-center">{error.message}</div>}
        {isSuccess && <div className="bg-green-500/20 text-green-300 p-3 rounded-lg mb-4 text-center">Login Successful!</div>}
        <form onSubmit={submitHandler}>
          <div className="mb-4">
            <label className="block text-gray-300 text-sm font-bold mb-2" htmlFor="email">
              Email Address
            </label>
            <input
              className="bg-gray-700 border border-gray-600 rounded-lg w-full py-3 px-4 text-white leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-6">
            <label className="block text-gray-300 text-sm font-bold mb-2" htmlFor="password">
              Password
            </label>
            <input
              className="bg-gray-700 border border-gray-600 rounded-lg w-full py-3 px-4 text-white leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="flex items-center justify-between">
            <button
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg focus:outline-none focus:shadow-outline transition-colors duration-300 disabled:bg-gray-600"
              type="submit"
              disabled={isPending}
            >
              {isPending ? 'Logging In...' : 'Sign In'}
            </button>
          </div>
        </form>
        <div className="mt-6 text-center text-gray-400">
          New Customer?{' '}
          <Link to="/register" className="text-blue-400 hover:text-blue-300 font-medium">
            Register
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;