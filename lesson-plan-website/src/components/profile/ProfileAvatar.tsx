import React from 'react';
import { useTranslation } from '@/hooks';
import RTLWrapper from '../common/RTLWrapper';

interface ProfileAvatarProps {
  avatar?: string;
  firstName?: string;
  lastName?: string;
  onAvatarChange: (file: File) => void;
  loading?: boolean;
  size?: 'small' | 'medium' | 'large';
}

const ProfileAvatar: React.FC<ProfileAvatarProps> = ({
  avatar,
  firstName,
  lastName,
  onAvatarChange,
  loading = false,
  size = 'large',
}) => {
  const { t } = useTranslation();
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const sizeClasses = {
    small: 'w-16 h-16',
    medium: 'w-24 h-24',
    large: 'w-32 h-32',
  };

  const getInitials = () => {
    if (firstName && lastName) {
      return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
    }
    return '?';
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      onAvatarChange(file);
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <RTLWrapper className="flex flex-col items-center">
      <div className="relative">
        <div
          className={`${sizeClasses[size]} rounded-full overflow-hidden bg-gray-200 flex items-center justify-center border-4 border-white shadow-md cursor-pointer hover:shadow-lg transition-shadow`}
          onClick={handleButtonClick}
        >
          {avatar ? (
            <img
              src={avatar}
              alt={`${firstName} ${lastName}`}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="text-3xl font-bold text-gray-500">
              {getInitials()}
            </div>
          )}

          {loading && (
            <div className="absolute inset-0 bg-black bg-opacity-50 rounded-full flex items-center justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
            </div>
          )}
        </div>

        <button
          onClick={handleButtonClick}
          className="absolute bottom-0 right-0 bg-blue-600 text-white rounded-full p-2 shadow-md hover:bg-blue-700 transition-colors"
          aria-label={t('profile.avatar')}
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 6v6m0 0v6m0-6h6m-6 0H6"
            />
          </svg>
        </button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
        aria-label={t('profile.avatar')}
      />

      <div className="mt-2 text-sm text-gray-600">{t('profile.avatar')}</div>
    </RTLWrapper>
  );
};

export default ProfileAvatar;
