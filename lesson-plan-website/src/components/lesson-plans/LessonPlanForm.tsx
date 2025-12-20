import React, { useState, useEffect } from 'react';
import { useTranslation } from '@/hooks';
import RTLWrapper from '@/components/common/RTLWrapper';
import TemplateSelector from './TemplateSelector';
import { applyTemplate } from '@/data/lessonPlanTemplates';

interface LessonPlanFormData {
  title: string;
  subject: string;
  gradeLevel: string;
  duration: number;
  objectives: string[];
  materials: string[];
  activities: Activity[];
  assessment: {
    type: string;
    description: string;
    rubric: string;
  };
  homework: string;
  notes: string;
}

interface Activity {
  title: string;
  description: string;
  duration: number;
  resources: string[];
}

interface LessonPlanFormProps {
  onSubmit: (data: LessonPlanFormData) => Promise<void>;
  loading?: boolean;
  error?: string;
  success?: string;
  initialData?: Partial<LessonPlanFormData>;
}

const LessonPlanForm: React.FC<LessonPlanFormProps> = ({
  onSubmit,
  loading = false,
  error,
  success,
  initialData = {},
}) => {
  const { t } = useTranslation();
  const [currentStep, setCurrentStep] = useState(0); // Start with template selection

  const [formData, setFormData] = useState<LessonPlanFormData>(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      return {
        title: initialData.title || '',
        subject: initialData.subject || '',
        gradeLevel: initialData.gradeLevel || '',
        duration: initialData.duration || 60,
        objectives: initialData.objectives || [''],
        materials: initialData.materials || [''],
        activities: initialData.activities || [
          { title: '', description: '', duration: 15, resources: [''] },
        ],
        assessment: {
          type: initialData.assessment?.type || '',
          description: initialData.assessment?.description || '',
          rubric: initialData.assessment?.rubric || '',
        },
        homework: initialData.homework || '',
        notes: initialData.notes || '',
      };
    }
    return {
      title: '',
      subject: '',
      gradeLevel: '',
      duration: 60,
      objectives: [''],
      materials: [''],
      activities: [
        { title: '', description: '', duration: 15, resources: [''] },
      ],
      assessment: { type: '', description: '', rubric: '' },
      homework: '',
      notes: '',
    };
  });

  // Auto-save functionality
  const [isAutoSaving, setIsAutoSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  // Auto-save to localStorage with debouncing
  useEffect(() => {
    const saveToLocalStorage = () => {
      try {
        localStorage.setItem(
          'lesson_plan_draft',
          JSON.stringify({
            formData,
            currentStep,
            timestamp: new Date().toISOString(),
          })
        );
        setLastSaved(new Date());
        setIsAutoSaving(false);
      } catch (error) {
        console.error('Auto-save failed:', error);
      }
    };

    // Only auto-save if there's actual content
    const hasContent =
      formData.title.trim() ||
      formData.subject ||
      formData.gradeLevel ||
      formData.objectives.some(obj => obj.trim()) ||
      formData.materials.some(mat => mat.trim());

    if (hasContent) {
      setIsAutoSaving(true);
      const timeoutId = setTimeout(saveToLocalStorage, 2000); // 2 second debounce
      return () => clearTimeout(timeoutId);
    }
  }, [formData, currentStep]);

  const subjects = [
    'Mathematics',
    'Science',
    'English',
    'History',
    'Geography',
    'Art',
    'Music',
    'Physical Education',
    'Technology',
    'Foreign Languages',
    'Social Studies',
  ];

  const gradeLevels = [
    'Kindergarten',
    '1st Grade',
    '2nd Grade',
    '3rd Grade',
    '4th Grade',
    '5th Grade',
    '6th Grade',
    '7th Grade',
    '8th Grade',
    '9th Grade',
    '10th Grade',
    '11th Grade',
    '12th Grade',
  ];

  const assessmentTypes = [
    'Quiz',
    'Test',
    'Project',
    'Presentation',
    'Essay',
    'Portfolio',
    'Demonstration',
    'Lab Report',
  ];

  const totalSteps = 7; // Adding template selection as Step 0

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const addObjective = () => {
    updateFormData('objectives', [...formData.objectives, '']);
  };

  const removeObjective = (index: number) => {
    updateFormData(
      'objectives',
      formData.objectives.filter((_, i) => i !== index)
    );
  };

  const updateObjective = (index: number, value: string) => {
    const newObjectives = [...formData.objectives];
    newObjectives[index] = value;
    updateFormData('objectives', newObjectives);
  };

  const addMaterial = () => {
    updateFormData('materials', [...formData.materials, '']);
  };

  const removeMaterial = (index: number) => {
    updateFormData(
      'materials',
      formData.materials.filter((_, i) => i !== index)
    );
  };

  const updateMaterial = (index: number, value: string) => {
    const newMaterials = [...formData.materials];
    newMaterials[index] = value;
    updateFormData('materials', newMaterials);
  };

  const addActivity = () => {
    updateFormData('activities', [
      ...formData.activities,
      {
        title: '',
        description: '',
        duration: 15,
        resources: [''],
      },
    ]);
  };

  const removeActivity = (index: number) => {
    updateFormData(
      'activities',
      formData.activities.filter((_, i) => i !== index)
    );
  };

  const updateActivity = (
    index: number,
    field: string,
    value: string | number
  ) => {
    const newActivities = [...formData.activities];
    newActivities[index] = { ...newActivities[index], [field]: value };
    updateFormData('activities', newActivities);
  };

  const addActivityResource = (activityIndex: number) => {
    const newActivities = [...formData.activities];
    newActivities[activityIndex] = {
      ...newActivities[activityIndex],
      resources: [...newActivities[activityIndex].resources, ''],
    };
    updateFormData('activities', newActivities);
  };

  const removeActivityResource = (
    activityIndex: number,
    resourceIndex: number
  ) => {
    const newActivities = [...formData.activities];
    newActivities[activityIndex] = {
      ...newActivities[activityIndex],
      resources: newActivities[activityIndex].resources.filter(
        (_, i) => i !== resourceIndex
      ),
    };
    updateFormData('activities', newActivities);
  };

  const updateActivityResource = (
    activityIndex: number,
    resourceIndex: number,
    value: string
  ) => {
    const newActivities = [...formData.activities];
    newActivities[activityIndex] = {
      ...newActivities[activityIndex],
      resources: newActivities[activityIndex].resources.map((resource, i) =>
        i === resourceIndex ? value : resource
      ),
    };
    updateFormData('activities', newActivities);
  };

  const handleSelectTemplate = (template: any) => {
    const templateData = applyTemplate(template);
    setFormData(templateData);
    setCurrentStep(1); // Move to Step 1 after template selection
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.subject || !formData.gradeLevel) {
      return;
    }

    try {
      localStorage.removeItem('lesson_plan_draft');
      await onSubmit(formData);
    } catch (err: unknown) {
      // Error handled by parent
    }
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const previousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const goToStep = (step: number) => {
    setCurrentStep(step);
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <TemplateSelector
            onSelectTemplate={handleSelectTemplate}
            onSkipTemplate={() => setCurrentStep(1)}
            subject={initialData.subject}
            gradeLevel={initialData.gradeLevel}
          />
        );

      case 1:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold mb-4">
              {t('lessonPlans.title')} & {t('lessonPlans.subject')}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('lessonPlans.title')} *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={e => updateFormData('title', e.target.value)}
                  className="input-field w-full"
                  placeholder="Enter lesson plan title"
                  disabled={loading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('lessonPlans.subject')} *
                </label>
                <select
                  value={formData.subject}
                  onChange={e => updateFormData('subject', e.target.value)}
                  className="input-field w-full"
                  disabled={loading}
                >
                  <option value="">{t('common.select')}</option>
                  {subjects.map(subject => (
                    <option key={subject} value={subject}>
                      {subject}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('lessonPlans.gradeLevel')} *
                </label>
                <select
                  value={formData.gradeLevel}
                  onChange={e => updateFormData('gradeLevel', e.target.value)}
                  className="input-field w-full"
                  disabled={loading}
                >
                  <option value="">{t('common.select')}</option>
                  {gradeLevels.map(level => (
                    <option key={level} value={level}>
                      {level}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('lessonPlans.duration')} ({t('common.minutes')})
                </label>
                <input
                  type="number"
                  value={formData.duration}
                  onChange={e =>
                    updateFormData('duration', Number(e.target.value))
                  }
                  className="input-field w-full"
                  placeholder="60"
                  disabled={loading}
                  min="15"
                />
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold mb-4">
              {t('lessonPlans.objectives')}
            </h3>

            <div className="space-y-3">
              {formData.objectives.map((objective, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={objective}
                    onChange={e => updateObjective(index, e.target.value)}
                    className="input-field flex-1"
                    placeholder={
                      t('common.add') + ' ' + t('lessonPlans.objectives')
                    }
                    disabled={loading}
                  />
                  <button
                    type="button"
                    onClick={() => removeObjective(index)}
                    className="btn-secondary p-2"
                    disabled={loading}
                  >
                    {t('common.delete')}
                  </button>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={addObjective}
              className="btn-secondary mt-4"
              disabled={loading}
            >
              {t('common.add')} {t('lessonPlans.objectives')}
            </button>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold mb-4">
              {t('lessonPlans.materials')}
            </h3>

            <div className="space-y-3">
              {formData.materials.map((material, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={material}
                    onChange={e => updateMaterial(index, e.target.value)}
                    className="input-field flex-1"
                    placeholder={
                      t('common.add') + ' ' + t('lessonPlans.materials')
                    }
                    disabled={loading}
                  />
                  <button
                    type="button"
                    onClick={() => removeMaterial(index)}
                    className="btn-secondary p-2"
                    disabled={loading}
                  >
                    {t('common.delete')}
                  </button>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={addMaterial}
              className="btn-secondary mt-4"
              disabled={loading}
            >
              {t('common.add')} {t('lessonPlans.materials')}
            </button>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold mb-4">
              {t('lessonPlans.activities')}
            </h3>

            <div className="space-y-6">
              {formData.activities.map((activity, activityIndex) => (
                <div key={activityIndex} className="card p-4">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="text-md font-semibold">
                      {t('lessonPlans.activities')} {activityIndex + 1}
                    </h4>
                    <button
                      type="button"
                      onClick={() => removeActivity(activityIndex)}
                      className="btn-secondary text-sm"
                      disabled={loading}
                    >
                      {t('common.delete')}
                    </button>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('lessonPlans.title')}
                      </label>
                      <input
                        type="text"
                        value={activity.title}
                        onChange={e =>
                          updateActivity(activityIndex, 'title', e.target.value)
                        }
                        className="input-field w-full"
                        placeholder={t('lessonPlans.title')}
                        disabled={loading}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('lessonPlans.description')}
                      </label>
                      <textarea
                        value={activity.description}
                        onChange={e =>
                          updateActivity(
                            activityIndex,
                            'description',
                            e.target.value
                          )
                        }
                        className="input-field w-full h-24 resize-none"
                        placeholder={t('lessonPlans.description')}
                        disabled={loading}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          {t('lessonPlans.duration')} ({t('common.minutes')})
                        </label>
                        <input
                          type="number"
                          value={activity.duration}
                          onChange={e =>
                            updateActivity(
                              activityIndex,
                              'duration',
                              Number(e.target.value)
                            )
                          }
                          className="input-field w-full"
                          placeholder="15"
                          disabled={loading}
                          min="5"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Resources
                        </label>
                        <div className="space-y-2">
                          {activity.resources.map((resource, resourceIndex) => (
                            <div
                              key={resourceIndex}
                              className="flex items-center space-x-2"
                            >
                              <input
                                type="text"
                                value={resource}
                                onChange={e =>
                                  updateActivityResource(
                                    activityIndex,
                                    resourceIndex,
                                    e.target.value
                                  )
                                }
                                className="input-field flex-1"
                                placeholder="Resource name or URL"
                                disabled={loading}
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  removeActivityResource(
                                    activityIndex,
                                    resourceIndex
                                  )
                                }
                                className="btn-secondary p-2 text-sm"
                                disabled={loading}
                              >
                                {t('common.delete')}
                              </button>
                            </div>
                          ))}

                          <button
                            type="button"
                            onClick={() => addActivityResource(activityIndex)}
                            className="btn-secondary w-full"
                            disabled={loading}
                          >
                            {t('common.add')} Resource
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={addActivity}
              className="btn-secondary mt-4"
              disabled={loading}
            >
              {t('lessonPlans.addActivity')}
            </button>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('lessonPlans.assessment')} {t('lessonPlans.type')}
                </label>
                <select
                  value={formData.assessment.type}
                  onChange={e =>
                    updateFormData('assessment', {
                      ...formData.assessment,
                      type: e.target.value,
                    })
                  }
                  className="input-field w-full"
                  disabled={loading}
                >
                  <option value="">{t('common.select')}</option>
                  {assessmentTypes.map(type => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('lessonPlans.assessment')} {t('lessonPlans.description')}
                </label>
                <textarea
                  value={formData.assessment.description}
                  onChange={e =>
                    updateFormData('assessment', {
                      ...formData.assessment,
                      description: e.target.value,
                    })
                  }
                  className="input-field w-full h-24 resize-none"
                  placeholder={t('lessonPlans.description')}
                  disabled={loading}
                />
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rubric
              </label>
              <textarea
                value={formData.assessment.rubric}
                onChange={e =>
                  updateFormData('assessment', {
                    ...formData.assessment,
                    rubric: e.target.value,
                  })
                }
                className="input-field w-full h-24 resize-none"
                placeholder="Assessment rubric criteria"
                disabled={loading}
              />
            </div>
          </div>
        );

      case 6:
        return (
          <div className="space-y-6">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('lessonPlans.homework')}
                </label>
                <textarea
                  value={formData.homework}
                  onChange={e => updateFormData('homework', e.target.value)}
                  className="input-field w-full h-24 resize-none"
                  placeholder={t('lessonPlans.homework')}
                  disabled={loading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('lessonPlans.notes')}
                </label>
                <textarea
                  value={formData.notes}
                  onChange={e => updateFormData('notes', e.target.value)}
                  className="input-field w-full h-24 resize-none"
                  placeholder={t('lessonPlans.notes')}
                  disabled={loading}
                />
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const validateStep = (): boolean => {
    switch (currentStep) {
      case 0:
        return true; // Always allow skipping template selection
      case 1:
        return (
          formData.title.trim() !== '' &&
          formData.subject !== '' &&
          formData.gradeLevel !== ''
        );
      case 2:
        return formData.objectives.some(obj => obj.trim() !== '');
      case 3:
        return formData.materials.some(mat => mat.trim() !== '');
      case 4:
        return formData.activities.some(
          act => act.title.trim() !== '' && act.description.trim() !== ''
        );
      case 5:
        return formData.assessment.type.trim() !== '';
      case 6:
        return true;
      default:
        return false;
    }
  };

  return (
    <RTLWrapper className="w-full max-w-4xl mx-auto">
      {/* Auto-save indicator */}
      {isAutoSaving && (
        <div className="fixed top-4 right-4 bg-green-100 border border-green-400 text-green-700 px-3 py-2 rounded-md text-sm z-50">
          {t('common.saving')}...
        </div>
      )}

      {/* Last saved indicator */}
      {lastSaved && (
        <div className="fixed top-4 left-4 bg-blue-100 border border-blue-400 text-blue-700 px-3 py-2 rounded-md text-sm z-50">
          {t('common.lastSaved')}: {lastSaved.toLocaleTimeString()}
        </div>
      )}

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-semibold">
            {currentStep === 0
              ? t('lessonPlans.templateSelection')
              : t('lessonPlans.title')}{' '}
            {t('lessonPlans.title')} {t('lessonPlans.title')}
          </h2>
          <span className="text-sm text-gray-600">
            Step {currentStep + 1} of {totalSteps}
          </span>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-blue-600 h-3 rounded-full transition-all duration-300"
            style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
          />
        </div>

        {/* Step Navigation */}
        <div className="flex justify-between items-center mt-6">
          {currentStep > 1 && (
            <button
              onClick={previousStep}
              className="btn-secondary"
              disabled={loading}
            >
              {t('common.previous')}
            </button>
          )}

          <div className="flex space-x-2">
            {Array.from({ length: totalSteps }, (_, index) => (
              <button
                key={index + 1}
                onClick={() => goToStep(index)}
                className={`w-3 h-3 rounded-full mx-1 ${
                  currentStep === index + 1
                    ? 'bg-blue-600'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to step ${index + 1}`}
                disabled={loading}
              />
            ))}
          </div>

          {currentStep < totalSteps && (
            <button
              onClick={nextStep}
              className="btn-primary"
              disabled={!validateStep() || loading}
            >
              {currentStep === 0 ? t('common.next') : t('common.finish')}
            </button>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Error and Success Messages */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md mb-6">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-50 border border-green-200 text-green-600 px-4 py-3 rounded-md mb-6">
            {success}
          </div>
        )}

        {/* Step Content */}
        <div className="bg-white p-6 rounded-lg shadow">{renderStep()}</div>
      </form>
    </RTLWrapper>
  );
};

export default LessonPlanForm;
