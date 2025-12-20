import React from 'react';
import { useTranslation } from '@/hooks';
import RTLWrapper from '@/components/common/RTLWrapper';
import {
  LessonPlanTemplate,
  lessonPlanTemplates,
  applyTemplate,
} from '@/data/lessonPlanTemplates';

interface TemplateSelectorProps {
  onSelectTemplate: (template: LessonPlanTemplate) => void;
  onSkipTemplate: () => void;
  subject?: string;
  gradeLevel?: string;
}

const TemplateSelector: React.FC<TemplateSelectorProps> = ({
  onSelectTemplate,
  onSkipTemplate,
  subject,
  gradeLevel,
}) => {
  const { t } = useTranslation();

  // Get all templates
  const allTemplates = lessonPlanTemplates;

  // Filter templates if subject or grade is specified
  const filteredTemplates = allTemplates.filter(template => {
    if (subject && template.subject.toLowerCase() !== subject.toLowerCase()) {
      return false;
    }
    if (gradeLevel && template.gradeLevel !== gradeLevel) {
      return false;
    }
    return true;
  });

  const handleSelectTemplate = (template: LessonPlanTemplate) => {
    onSelectTemplate(template);
  };

  const renderTemplateCard = (template: LessonPlanTemplate) => (
    <div
      key={template.id}
      onClick={() => handleSelectTemplate(template)}
      className="bg-white rounded-lg shadow-md p-6 border-2 border-transparent hover:border-blue-300 hover:shadow-lg transition-all duration-200 cursor-pointer"
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            {template.name}
          </h3>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
              {template.subject}
            </span>
            <span>•</span>
            <span>{template.gradeLevel}</span>
            <span>•</span>
            <span>
              {template.duration} {t('common.minutes')}
            </span>
          </div>
        </div>

        <button
          onClick={() => handleSelectTemplate(template)}
          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
        >
          {t('common.use')} {t('common.template')}
        </button>
      </div>

      <p className="text-sm text-gray-600 mb-3">{template.description}</p>

      <div className="space-y-2">
        <div>
          <span className="text-sm font-medium text-gray-700">
            {t('lessonPlans.objectives')}:
          </span>
          <span className="text-sm text-gray-600 ml-2">
            {template.objectives.length} {t('lessonPlans.objectives')}
          </span>
        </div>

        <div>
          <span className="text-sm font-medium text-gray-700">
            {t('lessonPlans.activities')}:
          </span>
          <span className="text-sm text-gray-600 ml-2">
            {template.activities.length} {t('lessonPlans.activities')}
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <RTLWrapper className="w-full max-w-4xl mx-auto">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          {t('lessonPlans.template').toUpperCase()}{' '}
          {t('lessonPlans.template').toUpperCase()}{' '}
          {t('common.selection').toUpperCase()}
        </h2>
        <p className="text-gray-600 mb-6">
          {t('lessonPlans.templateSelection')}
        </p>
      </div>

      <div className="mb-6">
        <button
          onClick={onSkipTemplate}
          className="text-gray-600 hover:text-gray-800 text-sm font-medium"
        >
          {t('common.skip')} {t('lessonPlans.template')} {t('common.selection')}
        </button>
      </div>

      {filteredTemplates.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-500 text-lg">
            {t('lessonPlans.noTemplates')}
          </div>
          <p className="text-gray-400 mt-2">
            {subject && gradeLevel
              ? `${t('lessonPlans.noTemplatesFor')} ${subject} ${t('lessonPlans.at')} ${gradeLevel}`
              : t('lessonPlans.tryDifferentFilters')}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemplates.map(template => renderTemplateCard(template))}
        </div>
      )}

      <div className="text-center mt-8">
        <button onClick={onSkipTemplate} className="btn-secondary">
          {t('common.skip')} {t('lessonPlans.template')} {t('common.selection')}
        </button>
      </div>
    </RTLWrapper>
  );
};

export default TemplateSelector;
