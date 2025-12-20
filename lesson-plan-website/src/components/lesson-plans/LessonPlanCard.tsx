import React from 'react';
import { useTranslation } from '@/hooks';
import RTLWrapper from '@/components/common/RTLWrapper';

interface LessonPlan {
  id: string;
  title: string;
  subject: string;
  gradeLevel: string;
  duration: number;
  objectives: string[];
  materials: string[];
  activities: any[];
  assessment: {
    type: string;
    description: string;
    rubric: string;
  };
  homework: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

interface LessonPlanCardProps {
  lessonPlan: LessonPlan;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onDownload: (id: string) => void;
  onView: (id: string) => void;
}

const LessonPlanCard: React.FC<LessonPlanCardProps> = ({
  lessonPlan,
  onEdit,
  onDelete,
  onView,
  onDownload,
}) => {
  const { t } = useTranslation();

  const handleEdit = () => {
    onEdit(lessonPlan.id);
  };

  const handleDelete = () => {
    if (window.confirm(t('lessonPlans.confirmDelete'))) {
      onDelete(lessonPlan.id);
    }
  };

  const handleDownload = () => {
    onDownload(lessonPlan.id);
  };

  const handleView = () => {
    onView(lessonPlan.id);
  };

  return (
    <RTLWrapper className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            {lessonPlan.title}
          </h3>
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <span>{lessonPlan.subject}</span>
            <span>•</span>
            <span>{lessonPlan.gradeLevel}</span>
            <span>•</span>
            <span>
              {lessonPlan.duration} {t('common.minutes')}
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-2 ml-4">
          <button
            onClick={handleView}
            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
          >
            {t('lessonPlans.view')}
          </button>

          <button
            onClick={handleEdit}
            className="text-gray-600 hover:text-gray-800 text-sm font-medium"
          >
            {t('lessonPlans.edit')}
          </button>

          <button
            onClick={handleDownload}
            className="text-gray-600 hover:text-gray-800 text-sm font-medium"
          >
            {t('lessonPlans.download')}
          </button>

          <button
            onClick={handleDelete}
            className="text-red-600 hover:text-red-800 text-sm font-medium"
          >
            {t('lessonPlans.delete')}
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-1">
            {t('lessonPlans.objectives')}
          </h4>
          <ul className="list-disc list-inside space-y-1 text-sm text-gray-600 ml-4">
            {lessonPlan.objectives.map((objective, index) => (
              <li key={index}>{objective}</li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-1">
            {t('lessonPlans.materials')}
          </h4>
          <ul className="list-disc list-inside space-y-1 text-sm text-gray-600 ml-4">
            {lessonPlan.materials.map((material, index) => (
              <li key={index}>{material}</li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-1">
            {t('lessonPlans.activities')}
          </h4>
          <ul className="space-y-2">
            {lessonPlan.activities.map((activity, index) => (
              <li key={index} className="text-sm text-gray-600">
                <div className="font-medium">{activity.title}</div>
                {activity.description && (
                  <div className="text-gray-500 mt-1">
                    {activity.description}
                  </div>
                )}
                <div className="text-gray-500 mt-1">
                  {activity.duration} {t('common.minutes')}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-1">
            {t('lessonPlans.assessment')}
          </h4>
          <div className="text-sm text-gray-600">
            <div className="font-medium">{lessonPlan.assessment.type}</div>
            {lessonPlan.assessment.description && (
              <div className="text-gray-500 mt-1">
                {lessonPlan.assessment.description}
              </div>
            )}
            {lessonPlan.assessment.rubric && (
              <div className="text-gray-500 mt-1">
                <strong>Rubric:</strong> {lessonPlan.assessment.rubric}
              </div>
            )}
          </div>
        </div>

        {(lessonPlan.homework || lessonPlan.notes) && (
          <div className="border-t pt-3">
            {lessonPlan.homework && (
              <div className="mb-3">
                <h4 className="text-sm font-medium text-gray-700 mb-1">
                  {t('lessonPlans.homework')}
                </h4>
                <div className="text-sm text-gray-600">
                  {lessonPlan.homework}
                </div>
              </div>
            )}

            {lessonPlan.notes && (
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-1">
                  {t('lessonPlans.notes')}
                </h4>
                <div className="text-sm text-gray-600">{lessonPlan.notes}</div>
              </div>
            )}
          </div>
        )}
      </div>
    </RTLWrapper>
  );
};

export default LessonPlanCard;
