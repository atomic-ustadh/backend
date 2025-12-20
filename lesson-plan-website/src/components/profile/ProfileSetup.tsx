import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '@/hooks';
import ProfileForm from '../../components/profile/ProfileForm';
import ProfileAvatar from '../../components/profile/ProfileAvatar';
import RTLWrapper from '../common/RTLWrapper';

interface ProfileSetupProps {
  onProfileSetup: (profileData: any) => Promise<void>;
  loading?: boolean;
  error?: string;
}

const ProfileSetup: React.FC<ProfileSetupProps> = ({
  onProfileSetup,
  loading = false,
  error,
}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = React.useState(1);
  const [profileData, setProfileData] = React.useState({
    firstName: '',
    lastName: '',
    bio: '',
    avatar: '',
    teachingLevel: '',
    experience: '',
    institution: '',
  });

  const totalSteps = 3;

  const handleProfileComplete = (data: any) => {
    setProfileData(prev => ({ ...prev, ...data }));
  };

  const handleSubmit = async () => {
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
      return;
    }

    try {
      await onProfileSetup(profileData);
      navigate('/dashboard');
    } catch (err: unknown) {
      const error = err instanceof Error ? err.message : 'An error occurred';
      // Error handled by parent component
    }
  };

  const skipSetup = async () => {
    try {
      await onProfileSetup({});
      navigate('/dashboard');
    } catch (err: unknown) {
      const error = err instanceof Error ? err.message : 'An error occurred';
      // Error handled by parent component
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">
              {t('profile.completeProfile')}
            </h2>
            <ProfileAvatar
              avatar={profileData.avatar}
              firstName={profileData.firstName}
              lastName={profileData.lastName}
              onAvatarChange={file => {
                const reader = new FileReader();
                reader.onloadend = () => {
                  handleProfileComplete({ avatar: reader.result as string });
                };
                reader.readAsDataURL(file);
              }}
              loading={loading}
              size="large"
            />
            <div className="mt-4">
              <button
                onClick={() => setCurrentStep(2)}
                className="btn-primary"
                disabled={loading}
              >
                {t('common.next')}
              </button>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Tell us about yourself</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  First Name
                </label>
                <input
                  type="text"
                  value={profileData.firstName}
                  onChange={e =>
                    handleProfileComplete({ firstName: e.target.value })
                  }
                  className="input-field"
                  placeholder="Enter your first name"
                  disabled={loading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Last Name
                </label>
                <input
                  type="text"
                  value={profileData.lastName}
                  onChange={e =>
                    handleProfileComplete({ lastName: e.target.value })
                  }
                  className="input-field"
                  placeholder="Enter your last name"
                  disabled={loading}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Biography
              </label>
              <textarea
                value={profileData.bio}
                onChange={e => handleProfileComplete({ bio: e.target.value })}
                className="input-field h-32"
                placeholder="Tell us about yourself"
                disabled={loading}
              />
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Professional Information</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('profile.teachingLevel')}
                </label>
                <select
                  value={profileData.teachingLevel}
                  onChange={e =>
                    handleProfileComplete({ teachingLevel: e.target.value })
                  }
                  className="input-field"
                  disabled={loading}
                >
                  <option value="">Select your teaching level</option>
                  <option value="elementary">Elementary School</option>
                  <option value="middle">Middle School</option>
                  <option value="high">High School</option>
                  <option value="university">University</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('profile.institution')}
                </label>
                <input
                  type="text"
                  value={profileData.institution}
                  onChange={e =>
                    handleProfileComplete({ institution: e.target.value })
                  }
                  className="input-field"
                  placeholder="School or Institution"
                  disabled={loading}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Years of Experience
              </label>
              <input
                type="text"
                value={profileData.experience}
                onChange={e =>
                  handleProfileComplete({ experience: e.target.value })
                }
                className="input-field"
                placeholder="Years of teaching experience"
                disabled={loading}
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <RTLWrapper className="min-h-screen bg-gray-50 flex items-center justify-center py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {t('profile.completeProfile')}
          </h1>
          <p className="text-lg text-gray-600">
            Step {currentStep} of {totalSteps}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2 mb-8">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(currentStep / totalSteps) * 100}%` }}
          />
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md mb-6">
            {error}
          </div>
        )}

        {/* Step Content */}
        <div className="bg-white py-8 px-6 shadow sm:rounded-lg sm:px-10">
          {renderStep()}
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-6">
          <button
            onClick={skipSetup}
            className="text-gray-600 hover:text-gray-900"
            disabled={loading}
          >
            Skip for now
          </button>

          <div className="flex space-x-4">
            {currentStep > 1 && (
              <button
                onClick={() => setCurrentStep(prev => prev - 1)}
                className="btn-secondary"
                disabled={loading}
              >
                {t('common.previous')}
              </button>
            )}

            {currentStep < totalSteps ? (
              <button
                onClick={() => setCurrentStep(prev => prev + 1)}
                className="btn-primary"
                disabled={loading}
              >
                {t('common.next')}
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="btn-primary"
                disabled={loading}
              >
                {loading ? t('common.loading') : t('common.finish')}
              </button>
            )}
          </div>
        </div>
      </div>
    </RTLWrapper>
  );
};

export default ProfileSetup;
