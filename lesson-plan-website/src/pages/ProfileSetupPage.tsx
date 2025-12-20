import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation, useAuth } from '@/hooks';
import ProfileSetup from '@/components/profile/ProfileSetup';
import RTLWrapper from '@/components/common/RTLWrapper';

const ProfileSetupPage: React.FC = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');

  // Redirect if user doesn't exist or profile is already complete
  React.useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    // Check if user has basic profile info
    if (user.firstName || user.lastName) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  const handleProfileComplete = async (profileData: any) => {
    setLoading(true);
    setError('');

    try {
      // This would call the profile service
      // For now, just simulate completion
      await new Promise(resolve => setTimeout(resolve, 2000));
      navigate('/dashboard');
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <RTLWrapper className="min-h-screen bg-gray-50 flex items-center justify-center py-12 sm:px-6 lg:px-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          {t('profile.completeProfile')}
        </h1>
        <p className="text-lg text-gray-600 max-w-md mx-auto">
          Let's set up your profile to get the most out of your lesson planning
          experience
        </p>
      </div>

      <ProfileSetup
        onProfileSetup={handleProfileComplete}
        loading={loading}
        error={error}
      />
    </RTLWrapper>
  );
};

export default ProfileSetupPage;
