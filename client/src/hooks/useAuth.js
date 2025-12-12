import { useMutation } from '@tanstack/react-query';
import { login, register } from '../api/authApi';
import useAppStore from '../store/store';

export const useLogin = () => {
  const setUser = useAppStore((state) => state.setUser);

  return useMutation({
    mutationFn: ({ email, password }) => login(email, password),
    onSuccess: (data) => {
      setUser(data);
      localStorage.setItem('userInfo', JSON.stringify(data));
    },
    onError: (error) => {
      console.error('Login failed:', error.message);
    },
  });
};

export const useRegister = () => {
  const setUser = useAppStore((state) => state.setUser);

  return useMutation({
    mutationFn: ({ name, email, password }) => register(name, email, password),
    onSuccess: (data) => {
      setUser(data);
      localStorage.setItem('userInfo', JSON.stringify(data));
    },
    onError: (error) => {
      console.error('Registration failed:', error.message);
    },
  });
};