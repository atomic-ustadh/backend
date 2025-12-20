import React, { useState } from 'react';
import { useTranslation } from '@/hooks';
import RTLWrapper from '@/components/common/RTLWrapper';

interface SimpleLessonPlanFormProps {
  onSubmit: (data: any) => Promise<void>;
  loading?: boolean;
  error?: string;
  success?: string;
}

const SimpleLessonPlanForm: React.FC<SimpleLessonPlanFormProps> = ({
  onSubmit,
  loading = false,
  error,
  success,
}) => {
  const { t } = useTranslation();
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !subject.trim()) {
      return;
    }

    try {
      await onSubmit({
        title: title.trim(),
        subject: subject.trim(),
        description: description.trim(),
        objectives: [],
        materials: [],
        activities: [],
        assessment: { type: 'Quiz', description: '', rubric: '' },
        homework: description,
        notes: description,
        duration: 60,
        gradeLevel: 'N/A',
      });
      setTitle('');
      setSubject('');
      setDescription('');
    } catch (err: unknown) {
      // Error handled by parent
    }
  };

  return (
    <RTLWrapper className="w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-6">
        <h2 className="text-2xl font-bold mb-6">
          {t('lessonPlans.title')} - {t('lessonPlans.create')}
        </h2>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('lessonPlans.title')} *
          </label>
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            className="input-field w-full"
            placeholder={t('lessonPlans.title')}
            disabled={loading}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('lessonPlans.subject')} *
          </label>
          <input
            type="text"
            value={subject}
            onChange={e => setSubject(e.target.value)}
            className="input-field w-full"
            placeholder={t('lessonPlans.subject')}
            disabled={loading}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('lessonPlans.description')}
          </label>
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            className="input-field w-full h-24 resize-none"
            placeholder={t('lessonPlans.description')}
            disabled={loading}
          />
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-50 border border-green-200 text-green-600 px-4 py-3 rounded-md">
            {success}
          </div>
        )}

        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? t('common.loading') : t('lessonPlans.save')}
        </button>
      </form>
    </RTLWrapper>
  );
};

export default SimpleLessonPlanForm;
