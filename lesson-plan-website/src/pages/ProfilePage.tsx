import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation, useAuth } from '@/hooks';
import ProfileForm from '@/components/profile/ProfileForm';
import ProfileAvatar from '@/components/profile/ProfileAvatar';
import RTLWrapper from '@/components/common/RTLWrapper';
import profileService from '@/services/profileService';

const ProfilePage: React.FC = () => {
  const { t } = useTranslation();
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'edit' | 'preferences' | 'stats'>(
    'edit'
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [profileData, setProfileData] = useState(user || {});

  const handleProfileUpdate = async (profileFormData: any) => {
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const updatedUser = await profileService.updateProfile(profileFormData);
      updateUser(updatedUser);
      setProfileData(updatedUser);
      setSuccess(t('profile.profileUpdated') || 'Profile updated successfully');
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleAvatarUpload = async (file: File) => {
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const { avatar } = await profileService.uploadAvatar(file);
      updateUser({ avatar });
      setProfileData(prev => ({ ...prev, avatar }));
      setSuccess(t('profile.avatarUploaded') || 'Avatar uploaded successfully');
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleAvatarRemove = async () => {
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await profileService.removeAvatar();
      updateUser({ avatar: undefined });
      setProfileData(prev => ({ ...prev, avatar: undefined }));
      setSuccess(t('profile.avatarRemoved') || 'Avatar removed successfully');
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handlePreferenceUpdate = async (preferences: any) => {
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const updatedUser = await profileService.updatePreferences(preferences);
      updateUser(updatedUser);
      setProfileData(updatedUser);
      setSuccess(
        t('profile.preferencesUpdated') || 'Preferences updated successfully'
      );
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const calculateCompletion = () => {
    if (!user) return 0;
    const fields = [
      'firstName',
      'lastName',
      'bio',
      'teachingLevel',
      'experience',
    ];
    const filledFields = fields.filter(
      field => user?.[field] && user[field]?.toString().trim() !== ''
    ).length;
    return Math.round((filledFields.length / fields.length) * 100);
  };

  const completionPercentage = calculateCompletion();

  return (
    <RTLWrapper className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-xl font-semibold text-gray-900">
              {t('profile.title')}
            </h1>
            <button
              onClick={() => navigate('/dashboard')}
              className="text-gray-600 hover:text-gray-900"
            >
              {t('common.back')}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white shadow rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <ProfileAvatar
                avatar={profileData.avatar}
                firstName={profileData.firstName}
                lastName={profileData.lastName}
                onAvatarChange={handleAvatarUpload}
                loading={loading}
              />
              <div>
                <h2 className="text-2xl font-semibold text-gray-900">
                  {profileData.firstName} {profileData.lastName}
                </h2>
                <p className="text-gray-600">{profileData.email}</p>
              </div>
            </div>

            <div className="text-center">
              <div className="mb-2">
                <span className="text-sm text-gray-600">
                  {t('profile.profileCompletion')}
                </span>
                <span className="ml-2 text-lg font-semibold text-blue-600">
                  {completionPercentage}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${completionPercentage}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white shadow rounded-lg">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8 px-6" aria-label="Tabs">
              <button
                onClick={() => setActiveTab('edit')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'edit'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {t('profile.editProfile')}
              </button>
              <button
                onClick={() => setActiveTab('preferences')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'preferences'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {t('profile.preferences')}
              </button>
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'edit' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <ProfileForm
                    user={profileData}
                    onSubmit={handleProfileUpdate}
                    loading={loading}
                  />
                  <div className="text-right">
                    <button
                      onClick={handleAvatarRemove}
                      className="btn-secondary mb-4"
                      disabled={loading}
                    >
                      Remove Avatar
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'preferences' && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">
                  {t('profile.preferences')}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('profile.language')}
                    </label>
                    <select
                      value={profileData.language || 'en'}
                      onChange={e =>
                        handlePreferenceUpdate({ language: e.target.value })
                      }
                      className="input-field"
                      disabled={loading}
                    >
                      <option value="en">English</option>
                      <option value="ar">العربية</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('profile.theme')}
                    </label>
                    <select
                      value={profileData.preferences?.theme || 'light'}
                      onChange={e =>
                        handlePreferenceUpdate({ theme: e.target.value })
                      }
                      className="input-field"
                      disabled={loading}
                    >
                      <option value="light">Light</option>
                      <option value="dark">Dark</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="emailNotifications"
                      checked={
                        profileData.preferences?.notifications?.email || false
                      }
                      onChange={e =>
                        handlePreferenceUpdate({
                          notifications: {
                            ...profileData.preferences?.notifications,
                            email: e.target.checked,
                          },
                        })
                      }
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      disabled={loading}
                    />
                    <label
                      htmlFor="emailNotifications"
                      className="ml-2 block text-sm text-gray-700"
                    >
                      {t('profile.emailNotifications')}
                    </label>
                  </div>

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="pushNotifications"
                      checked={
                        profileData.preferences?.notifications?.push || false
                      }
                      onChange={e =>
                        handlePreferenceUpdate({
                          notifications: {
                            ...profileData.preferences?.notifications,
                            push: e.target.checked,
                          },
                        })
                      }
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      disabled={loading}
                    />
                    <label
                      htmlFor="pushNotifications"
                      className="ml-2 block text-sm text-gray-700"
                    >
                      {t('profile.pushNotifications')}
                    </label>
                  </div>

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="lessonPlanReminders"
                      checked={
                        profileData.preferences?.notifications
                          ?.lessonPlanReminders || false
                      }
                      onChange={e =>
                        handlePreferenceUpdate({
                          notifications: {
                            ...profileData.preferences?.notifications,
                            lessonPlanReminders: e.target.checked,
                          },
                        })
                      }
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      disabled={loading}
                    />
                    <label
                      htmlFor="lessonPlanReminders"
                      className="ml-2 block text-sm text-gray-700"
                    >
                      {t('profile.lessonPlanReminders')}
                    </label>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'stats' && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">
                  {t('dashboard.statistics')}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      Profile Completion
                    </h3>
                    <p className="text-3xl font-bold text-blue-600">
                      {completionPercentage}%
                    </p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      Total Lesson Plans
                    </h3>
                    <p className="text-3xl font-bold text-green-600">0</p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      This Month
                    </h3>
                    <p className="text-3xl font-bold text-orange-600">0</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {error && (
            <div className="mt-6 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md">
              {error}
            </div>
          )}

          {success && (
            <div className="mt-6 bg-green-50 border border-green-200 text-green-600 px-4 py-3 rounded-md">
              {success}
            </div>
          )}
        </div>
      </main>
    </RTLWrapper>
  );
};

export default ProfilePage;
