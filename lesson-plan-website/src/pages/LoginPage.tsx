import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation, useAuth } from '@/hooks';
import LoginForm from '@/components/auth/LoginForm';
import SignupForm from '@/components/auth/SignupForm';
import ForgotPasswordForm from '@/components/auth/ForgotPasswordForm';
import RTLWrapper from '@/components/common/RTLWrapper';

const LoginPage: React.FC = () => {
  const { t } = useTranslation();
  const { login, signup, user } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (email: string, password: string) => {
    setLoading(true);
    setError('');

    try {
      await login(email, password);
      // Check if user has basic profile info
      if (!user?.firstName || !user?.lastName) {
        navigate('/profile-setup');
      } else {
        navigate('/dashboard');
      }
    } catch (err: unknown) {
      const error = err instanceof Error ? err.message : 'An error occurred';
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (userData: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    language: string;
  }) => {
    setLoading(true);
    setError('');

    try {
      await signup(userData);
      // New users go to profile setup
      navigate('/profile-setup');
    } catch (err: unknown) {
      const error = err instanceof Error ? err.message : 'An error occurred';
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (emailAddress: string) => {
    setLoading(true);
    setError('');

    try {
      // This would call authService.forgotPassword(emailAddress)
      console.log('Password reset requested for:', emailAddress);
      setMode('forgot');
    } catch (err: unknown) {
      const error = err instanceof Error ? err.message : 'An error occurred';
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <RTLWrapper className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            {t('navigation.home')}
          </h1>
          <p className="mt-2 text-gray-600">
            {mode === 'login' && 'Sign in to your account'}
            {mode === 'signup' && 'Create your account'}
            {mode === 'forgot' && 'Reset your password'}
          </p>
        </div>

        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          {mode === 'login' && (
            <LoginForm onSubmit={handleLogin} loading={loading} error={error} />
          )}

          {mode === 'signup' && (
            <SignupForm
              onSubmit={handleSignup}
              loading={loading}
              error={error}
            />
          )}

          {mode === 'forgot' && (
            <ForgotPasswordForm
              onSubmit={handleForgotPassword}
              loading={loading}
              error={error}
              success={false} // This would be managed based on API response
            />
          )}

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">
                  {mode === 'login' && t('auth.dontHaveAccount')}
                  {mode === 'signup' && t('auth.alreadyHaveAccount')}
                  {mode === 'forgot' && 'Back to login'}
                </span>
              </div>
            </div>

            <div className="mt-6 text-center">
              {mode === 'login' && (
                <>
                  <button
                    onClick={() => setMode('signup')}
                    className="font-medium text-blue-600 hover:text-blue-500"
                  >
                    {t('auth.signup')}
                  </button>
                  <span className="mx-2">·</span>
                  <button
                    onClick={() => setMode('forgot')}
                    className="font-medium text-blue-600 hover:text-blue-500"
                  >
                    {t('auth.forgotPassword')}
                  </button>
                </>
              )}

              {mode === 'signup' && (
                <button
                  onClick={() => setMode('login')}
                  className="font-medium text-blue-600 hover:text-blue-500"
                >
                  {t('auth.login')}
                </button>
              )}

              {mode === 'forgot' && (
                <button
                  onClick={() => setMode('login')}
                  className="font-medium text-blue-600 hover:text-blue-500"
                >
                  Back to Login
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </RTLWrapper>
  );
};

export default LoginPage;
