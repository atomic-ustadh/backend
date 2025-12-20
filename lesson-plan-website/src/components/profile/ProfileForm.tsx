import React, { useState } from 'react';
import { useTranslation } from '@/hooks';
import RTLWrapper from '../common/RTLWrapper';

interface ProfileUpdateData {
  firstName?: string;
  lastName?: string;
  displayName?: string;
  bio?: string;
  location?: string;
  teachingLevel?: string;
  experience?: number;
  institution?: string;
  linkedin?: string;
  twitter?: string;
  website?: string;
}

interface ProfileFormProps {
  user?: any;
  onSubmit: (profileData: ProfileUpdateData) => Promise<void>;
  loading?: boolean;
}

const ProfileForm: React.FC<ProfileFormProps> = ({
  user,
  onSubmit,
  loading = false,
}) => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState<ProfileUpdateData>({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    displayName: user?.displayName || '',
    bio: user?.bio || '',
    location: user?.location || '',
    teachingLevel: user?.teachingLevel || '',
    experience: user?.experience ? user.experience : undefined,
    institution: user?.institution || '',
    linkedin: user?.socialLinks?.linkedin || '',
    twitter: user?.socialLinks?.twitter || '',
    website: user?.socialLinks?.website || '',
  });

  const teachingLevels = [
    'elementary',
    'middle-school',
    'high-school',
    'university',
    'adult-education',
  ];

  const handleInputChange = (field: string, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const profileData = {
      ...formData,
      socialLinks: {
        linkedin: formData.linkedin,
        twitter: formData.twitter,
        website: formData.website,
      },
    };

    try {
      await onSubmit(profileData);
    } catch (err: unknown) {
      const error = err instanceof Error ? err.message : 'An error occurred';
      // Error handled by parent component
    }
  };

  return (
    <RTLWrapper className="w-full max-w-4xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Personal Information */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-6">
            {t('profile.editProfile')}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="firstName"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                {t('profile.firstName')}
              </label>
              <input
                id="firstName"
                type="text"
                value={formData.firstName}
                onChange={e => handleInputChange('firstName', e.target.value)}
                className="input-field w-full"
                placeholder={t('profile.firstName')}
                disabled={loading}
              />
            </div>

            <div>
              <label
                htmlFor="lastName"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                {t('profile.lastName')}
              </label>
              <input
                id="lastName"
                type="text"
                value={formData.lastName}
                onChange={e => handleInputChange('lastName', e.target.value)}
                className="input-field w-full"
                placeholder={t('profile.lastName')}
                disabled={loading}
              />
            </div>

            <div>
              <label
                htmlFor="displayName"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                {t('profile.displayName')}
              </label>
              <input
                id="displayName"
                type="text"
                value={formData.displayName}
                onChange={e => handleInputChange('displayName', e.target.value)}
                className="input-field w-full"
                placeholder={t('profile.displayName')}
                disabled={loading}
              />
            </div>

            <div>
              <label
                htmlFor="bio"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                {t('profile.bio')}
              </label>
              <textarea
                id="bio"
                value={formData.bio}
                onChange={e => handleInputChange('bio', e.target.value)}
                className="input-field w-full h-24 resize-none"
                placeholder={t('profile.bio')}
                disabled={loading}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div>
              <label
                htmlFor="location"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                {t('profile.location')}
              </label>
              <input
                id="location"
                type="text"
                value={formData.location}
                onChange={e => handleInputChange('location', e.target.value)}
                className="input-field w-full"
                placeholder={t('profile.location')}
                disabled={loading}
              />
            </div>

            <div>
              <label
                htmlFor="teachingLevel"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                {t('profile.teachingLevel')}
              </label>
              <select
                id="teachingLevel"
                value={formData.teachingLevel}
                onChange={e =>
                  handleInputChange('teachingLevel', e.target.value)
                }
                className="input-field w-full"
                disabled={loading}
              >
                <option value="">{t('common.select')}</option>
                {teachingLevels.map(level => (
                  <option key={level} value={level}>
                    {level.charAt(0).toUpperCase() + level.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="experience"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                {t('profile.experience')}
              </label>
              <input
                id="experience"
                type="number"
                value={formData.experience}
                onChange={e =>
                  handleInputChange('experience', Number(e.target.value))
                }
                className="input-field w-full"
                placeholder={t('profile.experience')}
                disabled={loading}
              />
            </div>

            <div>
              <label
                htmlFor="institution"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                {t('profile.institution')}
              </label>
              <input
                id="institution"
                type="text"
                value={formData.institution}
                onChange={e => handleInputChange('institution', e.target.value)}
                className="input-field w-full"
                placeholder={t('profile.institution')}
                disabled={loading}
              />
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">
            {t('profile.socialLinks')}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="linkedin"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                {t('profile.linkedin')}
              </label>
              <input
                id="linkedin"
                type="url"
                value={formData.linkedin}
                onChange={e => handleInputChange('linkedin', e.target.value)}
                className="input-field w-full"
                placeholder={t('profile.linkedin')}
                disabled={loading}
              />
            </div>

            <div>
              <label
                htmlFor="twitter"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                {t('profile.twitter')}
              </label>
              <input
                id="twitter"
                type="url"
                value={formData.twitter}
                onChange={e => handleInputChange('twitter', e.target.value)}
                className="input-field w-full"
                placeholder={t('profile.twitter')}
                disabled={loading}
              />
            </div>

            <div className="md:col-span-2">
              <label
                htmlFor="website"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                {t('profile.website')}
              </label>
              <input
                id="website"
                type="url"
                value={formData.website}
                onChange={e => handleInputChange('website', e.target.value)}
                className="input-field w-full"
                placeholder={t('profile.website')}
                disabled={loading}
              />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="btn-primary px-8 py-3 text-base font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? t('common.loading') : t('profile.save')}
          </button>
        </div>
      </form>
    </RTLWrapper>
  );
};

export default ProfileForm;
