import React, { useState } from 'react';
import { useTranslation } from '@/hooks';
import LanguageSelector from '../common/LanguageSelector';
import RTLWrapper from '../common/RTLWrapper';
import DirectionalText from '../common/DirectionalText';

const I18nDemo: React.FC = () => {
  const { t, language } = useTranslation();
  const [name, setName] = useState('Teacher');

  return (
    <RTLWrapper className="p-6 max-w-2xl mx-auto">
      <div className="card mb-6">
        <DirectionalText align="center" className="text-2xl font-bold mb-4">
          {t('dashboard.welcome')}
        </DirectionalText>

        <div className="flex items-center justify-between mb-4">
          <DirectionalText>{t('profile.language')}</DirectionalText>
          <LanguageSelector />
        </div>

        <DirectionalText className="mb-4">
          Current language: {language}
        </DirectionalText>
      </div>

      <div className="card mb-6">
        <DirectionalText align="center" className="text-xl font-semibold mb-4">
          {t('navigation.profile')}
        </DirectionalText>

        <div className="space-y-4">
          <div>
            <DirectionalText className="block text-sm font-medium mb-2">
              {t('profile.firstName')}
            </DirectionalText>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              className="input-field w-full"
              placeholder={t('profile.firstName')}
            />
          </div>

          <div>
            <DirectionalText className="block text-sm font-medium mb-2">
              {t('profile.bio')}
            </DirectionalText>
            <textarea
              className="input-field w-full h-24"
              placeholder={t('profile.bio')}
            />
          </div>

          <div className="flex justify-end space-x-2">
            <button className="btn-secondary">{t('common.cancel')}</button>
            <button className="btn-primary">{t('profile.save')}</button>
          </div>
        </div>
      </div>

      <div className="card">
        <DirectionalText align="center" className="text-xl font-semibold mb-4">
          {t('lessonPlans.title')}
        </DirectionalText>

        <div className="space-y-2">
          <DirectionalText>
            • {t('lessonPlans.subject')} - {t('lessonPlans.title')}
          </DirectionalText>
          <DirectionalText>
            • {t('lessonPlans.gradeLevel')} - {t('lessonPlans.duration')}
          </DirectionalText>
          <DirectionalText>
            • {t('lessonPlans.objectives')} - {t('lessonPlans.activities')}
          </DirectionalText>
          <DirectionalText>
            • {t('lessonPlans.materials')} - {t('lessonPlans.assessment')}
          </DirectionalText>
        </div>

        <div className="mt-4 text-center">
          <button className="btn-primary">{t('lessonPlans.create')}</button>
        </div>
      </div>

      <div className="mt-6 text-center text-sm text-gray-600">
        <DirectionalText>
          Demo of internationalization system with RTL support
        </DirectionalText>
        <DirectionalText>
          Try switching between English and Arabic to see the changes
        </DirectionalText>
      </div>
    </RTLWrapper>
  );
};

export default I18nDemo;
