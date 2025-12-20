import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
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

interface LessonPlanViewProps {
  lessonPlanId: string;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onDownload: (id: string) => void;
  onClose: () => void;
}

const LessonPlanView: React.FC<LessonPlanViewProps> = ({
  lessonPlanId,
  onEdit,
  onDelete,
  onDownload,
  onClose,
}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [lessonPlan, setLessonPlan] = useState<LessonPlan | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Mock data - this would come from API
  React.useEffect(() => {
    const mockLessonPlan: LessonPlan = {
      id: lessonPlanId,
      title: 'Introduction to Algebra',
      subject: 'Mathematics',
      gradeLevel: '9th Grade',
      duration: 90,
      objectives: [
        'Understand basic algebraic concepts',
        'Solve linear equations',
        'Graph linear functions',
      ],
      materials: [
        'Algebra textbook',
        'Calculators',
        'Graph paper',
        'Whiteboard with markers',
      ],
      activities: [
        {
          title: 'Introduction & Examples',
          description: 'Introduce algebraic concepts with real-world examples',
          duration: 15,
          resources: ['Presentation slides', 'Whiteboard'],
        },
        {
          title: 'Guided Practice',
          description: 'Solve sample equations as a class',
          duration: 30,
          resources: ['Worksheet handouts', 'Calculators'],
        },
        {
          title: 'Group Activity',
          description: 'Work through sample problems in pairs',
          duration: 25,
          resources: ['Whiteboard', 'Chart paper'],
        },
      ],
      assessment: {
        type: 'Quiz',
        description: 'Comprehensive quiz covering all algebra basics',
        rubric: 'Points: Correctness (50%), Method (30%), Completion (20%)',
      },
      homework: 'Complete exercises 1-10 on page 45',
      notes: 'Review chapters 1-2 before next class',
      createdAt: '2024-01-15T10:00:00Z',
      updatedAt: '2024-01-20T14:30:00Z',
    };

    setTimeout(() => {
      setLessonPlan(mockLessonPlan);
      setLoading(false);
    }, 1000);
  }, [lessonPlanId]);

  const handleEdit = () => {
    onEdit(lessonPlanId);
  };

  const handleDelete = () => {
    if (window.confirm(t('lessonPlans.confirmDelete'))) {
      onDelete(lessonPlanId);
      onClose();
    }
  };

  const handleDownload = () => {
    setLoading(true);

    // Simulate PDF generation
    setTimeout(() => {
      const fileName = `${lessonPlan?.title || 'lesson-plan'}.pdf`;
      const content = `
        LESSON PLAN
        
        Title: ${lessonPlan?.title || 'Untitled'}
        Subject: ${lessonPlan?.subject || 'N/A'}
        Grade Level: ${lessonPlan?.gradeLevel || 'N/A'}
        Duration: ${lessonPlan?.duration || 0} minutes
        
        Objectives:
        ${lessonPlan?.objectives?.map(obj => `- ${obj}`).join('\n') || 'N/A'}
        
        Materials:
        ${lessonPlan?.materials?.map(mat => `- ${mat}`).join('\n') || 'N/A'}
        
        Activities:
        ${lessonPlan?.activities?.map(act => `- ${act.title}: ${act.description} (${act.duration} min)`).join('\n') || 'N/A'}
        
        Assessment:
        Type: ${lessonPlan?.assessment?.type || 'N/A'}
        Description: ${lessonPlan?.assessment?.description || 'N/A'}
        Rubric: ${lessonPlan?.assessment?.rubric || 'N/A'}
        
        Homework:
        ${lessonPlan?.homework || 'N/A'}
        
        Notes:
        ${lessonPlan?.notes || 'N/A'}
      `;

      const element = document.createElement('a');
      element.setAttribute(
        'href',
        'data:text/plain;charset=utf-8,' + encodeURIComponent(content)
      );
      element.setAttribute('download', fileName);
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
      setLoading(false);
    }, 1000);
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading && !lessonPlan) {
    return (
      <RTLWrapper className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">{t('common.loading')}</p>
        </div>
      </RTLWrapper>
    );
  }

  if (!lessonPlan) {
    return (
      <RTLWrapper className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">{t('lessonPlans.notFound')}</p>
        </div>
      </RTLWrapper>
    );
  }

  return (
    <RTLWrapper className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-8">
        <div className="flex justify-between items-start mb-4">
          <h1 className="text-2xl font-bold text-gray-900">
            {lessonPlan?.title || 'Lesson Plan'}
          </h1>
          <div className="flex space-x-4">
            <button
              onClick={handlePrint}
              className="text-gray-600 hover:text-gray-900"
              title={t('lessonPlans.print')}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M17 17h2l-4 4v2a2 2 0 01-2 1h12a2 2 0 01-2.009 0l-4a1 1 0 11.5 0l4a2 2 0 009 0l4a3a2 2 0 01 2.009 0l4a4a2 2 0 01 2.009 0l4a5a2 2 0 01 2.009 0l4-4 1 1.01 2.009 0l4a1 1 0 11.5 0l4a2 2 0 01 2.009 0z"
                />
              </svg>
            </button>

            <button
              onClick={onEdit}
              className="text-gray-600 hover:text-gray-800 text-sm font-medium"
              title={t('lessonPlans.edit')}
            >
              {t('lessonPlans.edit')}
            </button>

            <button
              onClick={handleDownload}
              disabled={loading}
              className="text-gray-600 hover:text-gray-800 text-sm font-medium"
              title={t('lessonPlans.download')}
            >
              {loading ? t('common.loading') : t('lessonPlans.download')}
            </button>

            <button
              onClick={handleDelete}
              className="text-red-600 hover:text-red-800 text-sm font-medium"
              title={t('lessonPlans.delete')}
            >
              {t('lessonPlans.delete')}
            </button>

            <button
              onClick={onClose}
              className="text-gray-600 hover:text-gray-900"
            >
              {t('common.close')}
            </button>
          </div>
        </div>

        {/* Content Sections */}
        <div className="bg-white rounded-lg shadow-md p-6 space-y-8">
          {/* Objectives */}
          <section>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              {t('lessonPlans.objectives')}
            </h3>
            <ul className="list-disc list-inside space-y-1 text-sm text-gray-600 ml-4">
              {lessonPlan.objectives.map((objective, index) => (
                <li key={index}>{objective}</li>
              ))}
            </ul>
          </section>

          {/* Materials */}
          <section>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              {t('lessonPlans.materials')}
            </h3>
            <ul className="list-disc list-inside space-y-1 text-sm text-gray-600 ml-4">
              {lessonPlan.materials.map((material, index) => (
                <li key={index}>{material}</li>
              ))}
            </ul>
          </section>

          {/* Activities */}
          <section>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              {t('lessonPlans.activities')}
            </h3>
            <div className="space-y-4">
              {lessonPlan.activities.map((activity, index) => (
                <div key={index} className="border-l-4 border-gray-200 p-4">
                  <h4 className="font-medium text-gray-900 mb-2">
                    {activity.title}
                  </h4>
                  <p className="text-sm text-gray-600 mb-2">
                    {activity.description}
                  </p>
                  <div className="flex items-center text-xs text-gray-500">
                    <span className="font-medium">
                      {activity.duration} {t('common.minutes')}
                    </span>
                    <span>•</span>
                    <span>
                      {t('lessonPlans.resources')}:{' '}
                      {activity.resources.join(', ')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Assessment */}
          <section>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              {t('lessonPlans.assessment')}
            </h3>
            <div className="space-y-3">
              <div>
                <span className="text-sm font-medium text-gray-700">Type:</span>
                <span className="ml-2 text-sm text-gray-600">
                  {lessonPlan?.assessment?.type || 'N/A'}
                </span>
              </div>
              <div>
                <span className="text-sm font-medium text-gray-700">
                  Description:
                </span>
                <span className="ml-2 text-sm text-gray-600">
                  {lessonPlan?.assessment?.description || 'N/A'}
                </span>
              </div>
              {lessonPlan.assessment.rubric && (
                <div>
                  <span className="text-sm font-medium text-gray-700">
                    Rubric:
                  </span>
                  <pre className="ml-2 text-sm text-gray-600 whitespace-pre-wrap">
                    {lessonPlan?.assessment?.rubric || 'N/A'}
                  </pre>
                </div>
              )}
            </div>
          </section>

          {/* Homework */}
          {lessonPlan.homework && (
            <section>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                {t('lessonPlans.homework')}
              </h3>
              <p className="text-sm text-gray-600">{lessonPlan.homework}</p>
            </section>
          )}

          {/* Notes */}
          {lessonPlan.notes && (
            <section>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                {t('lessonPlans.notes')}
              </h3>
              <p className="text-sm text-gray-600">{lessonPlan.notes}</p>
            </section>
          )}
        </div>
      </div>
    </RTLWrapper>
  );
};

export default LessonPlanView;
