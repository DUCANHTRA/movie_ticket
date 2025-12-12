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
    <div className="container mx-auto p-4 max-w-md">
      <h2 className="text-2xl font-bold mb-4">Sign In</h2>
      {isError && <div className="text-red-500 mb-4">{error.message}</div>}
      {isSuccess && <div className="text-green-500 mb-4">Login Successful!</div>}
      <form onSubmit={submitHandler} className="bg-gray-700 p-6 rounded-lg shadow-md">
        <div className="mb-4">
          <label className="block text-gray-300 text-sm font-bold mb-2" htmlFor="email">
            Email Address
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="email"
            type="email"
            placeholder="Enter email"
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
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="password"
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <div className="flex items-center justify-between">
          <button
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            type="submit"
            disabled={isPending}
          >
            {isPending ? 'Logging In...' : 'Sign In'}
          </button>
        </div>
      </form>
      <div className="mt-4 text-center">
        New Customer?{' '}
        <Link to="/register" className="text-blue-400 hover:underline">
          Register
        </Link>
      </div>
    </div>
  );
};

export default LoginScreen;