import React, { useState, useEffect } from 'react';
import { useTranslation } from '@/hooks';
import RTLWrapper from '@/components/common/RTLWrapper';
import LessonPlanCard from './LessonPlanCard';

interface LessonPlanListProps {
  onCreateNew: () => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onDownload: (id: string) => void;
}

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

const LessonPlanList: React.FC<LessonPlanListProps> = ({
  onCreateNew,
  onEdit,
  onDelete,
  onDownload,
}) => {
  const { t } = useTranslation();
  const [lessonPlans, setLessonPlans] = useState<LessonPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSubject, setFilterSubject] = useState('');
  const [filterGradeLevel, setFilterGradeLevel] = useState('');
  const [sortBy, setSortBy] = useState<'createdAt' | 'title' | 'subject'>(
    'createdAt'
  );

  // Mock data - this would come from API
  useEffect(() => {
    const mockLessonPlans: LessonPlan[] = [
      {
        id: '1',
        title: 'Introduction to Algebra',
        subject: 'Mathematics',
        gradeLevel: '9th Grade',
        duration: 90,
        objectives: [
          'Understand basic algebraic concepts',
          'Solve linear equations',
          'Graph linear functions',
        ],
        materials: ['Textbook', 'Calculator', 'Graph paper', 'Whiteboard'],
        activities: [
          {
            title: 'Introduction',
            description: 'Present algebraic concepts',
            duration: 15,
          },
          {
            title: 'Practice Problems',
            description: 'Solve sample equations',
            duration: 30,
          },
          {
            title: 'Group Activity',
            description: 'Work on problems in pairs',
            duration: 25,
          },
        ],
        assessment: {
          type: 'Quiz',
          description: '20 question quiz on algebra basics',
          rubric: 'Points: Correctness: 50%, Method: 30%, Completion: 20%',
        },
        homework: 'Complete exercises 1-10 on page 45',
        notes: 'Remember to bring calculators for next class',
        createdAt: '2024-01-15T10:00:00Z',
        updatedAt: '2024-01-20T15:00:00Z',
      },
      {
        id: '2',
        title: 'World War II Overview',
        subject: 'History',
        gradeLevel: '10th Grade',
        duration: 60,
        objectives: [
          'Understand causes of World War II',
          'Identify key events and figures',
          'Analyze global impact',
        ],
        materials: [
          'World map',
          'History textbook',
          'Documentary videos',
          'Primary sources',
        ],
        activities: [
          {
            title: 'Timeline Activity',
            description: 'Create a timeline of major events',
            duration: 20,
          },
          {
            title: 'Group Discussion',
            description: 'Discuss perspectives on war causes',
            duration: 25,
          },
        ],
        assessment: {
          type: 'Essay',
          description: '5-page essay on a specific aspect',
          rubric: 'Thesis: 30%, Evidence: 40%, Analysis: 20%, Structure: 10%',
        },
        homework: 'Read chapters 1-3',
        notes: 'Focus on economic and political factors',
        createdAt: '2024-01-10T10:00:00Z',
        updatedAt: '2024-01-18T15:00:00Z',
      },
    ];

    setTimeout(() => {
      setLessonPlans(mockLessonPlans);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredAndSortedPlans = React.useMemo(() => {
    let filtered = lessonPlans;

    // Apply filters
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        plan =>
          plan.title.toLowerCase().includes(query) ||
          plan.subject.toLowerCase().includes(query) ||
          plan.objectives.some(obj => obj.toLowerCase().includes(query))
      );
    }

    if (filterSubject) {
      filtered = filtered.filter(plan => plan.subject === filterSubject);
    }

    if (filterGradeLevel) {
      filtered = filtered.filter(plan => plan.gradeLevel === filterGradeLevel);
    }

    // Apply sorting
    return [...filtered].sort((a, b) => {
      if (sortBy === 'title') {
        return a.title.localeCompare(b.title);
      } else if (sortBy === 'subject') {
        return a.subject.localeCompare(b.subject);
      } else {
        return (
          new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
        );
      }
    });
  }, [lessonPlans, searchQuery, filterSubject, filterGradeLevel, sortBy]);

  if (loading) {
    return (
      <RTLWrapper className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
      </RTLWrapper>
    );
  }

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  const handleSubjectFilter = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setFilterSubject(event.target.value);
  };

  const handleGradeFilter = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setFilterGradeLevel(event.target.value);
  };

  const handleSort = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSortBy(event.target.value as 'createdAt' | 'title' | 'subject');
  };

  return (
    <RTLWrapper className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-xl font-semibold text-gray-900">
              {t('lessonPlans.title')}
            </h1>
            <button onClick={onCreateNew} className="btn-primary">
              {t('lessonPlans.create')}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters and Search */}
        <div className="bg-white rounded-lg p-6 mb-6 shadow">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label
                htmlFor="search"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                {t('lessonPlans.searchPlaceholder')}
              </label>
              <input
                id="search"
                type="text"
                value={searchQuery}
                onChange={handleSearch}
                className="input-field"
                placeholder={t('lessonPlans.searchPlaceholder')}
              />
            </div>

            <div>
              <label
                htmlFor="subject"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                {t('lessonPlans.filterBy')}
              </label>
              <select
                id="subject"
                value={filterSubject}
                onChange={handleSubjectFilter}
                className="input-field"
              >
                <option value="">{t('lessonPlans.allSubjects')}</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Science">Science</option>
                <option value="English">English</option>
                <option value="History">History</option>
                <option value="Geography">Geography</option>
                <option value="Art">Art</option>
                <option value="Music">Music</option>
                <option value="Physical Education">Physical Education</option>
                <option value="Technology">Technology</option>
                <option value="Foreign Languages">Foreign Languages</option>
                <option value="Social Studies">Social Studies</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="gradeLevel"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                {t('lessonPlans.gradeLevel')}
              </label>
              <select
                id="gradeLevel"
                value={filterGradeLevel}
                onChange={handleGradeFilter}
                className="input-field"
              >
                <option value="">{t('lessonPlans.allGrades')}</option>
                <option value="Kindergarten">Kindergarten</option>
                <option value="1st Grade">1st Grade</option>
                <option value="2nd Grade">2nd Grade</option>
                <option value="3rd Grade">3rd Grade</option>
                <option value="4th Grade">4th Grade</option>
                <option value="5th Grade">5th Grade</option>
                <option value="6th Grade">6th Grade</option>
                <option value="7th Grade">7th Grade</option>
                <option value="8th Grade">8th Grade</option>
                <option value="9th Grade">9th Grade</option>
                <option value="10th Grade">10th Grade</option>
                <option value="11th Grade">11th Grade</option>
                <option value="12th Grade">12th Grade</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="sortBy"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Sort by
              </label>
              <select
                id="sortBy"
                value={sortBy}
                onChange={handleSort}
                className="input-field"
              >
                <option value="createdAt">{t('lessonPlans.recent')}</option>
                <option value="title">{t('common.title')}</option>
                <option value="subject">{t('lessonPlans.subject')}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Lesson Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAndSortedPlans.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-500 text-lg">
                {t('lessonPlans.noLessonPlans')}
              </div>
              <div className="mt-4">
                <button onClick={onCreateNew} className="btn-primary">
                  {t('lessonPlans.createFirst')}
                </button>
              </div>
            </div>
          ) : (
            filteredAndSortedPlans.map(lessonPlan => (
              <LessonPlanCard
                key={lessonPlan.id}
                lessonPlan={lessonPlan}
                onEdit={onEdit}
                onDelete={onDelete}
                onDownload={onDownload}
                onView={() => {
                  /* Navigate to lesson plan view */
                }}
              />
            ))
          )}
        </div>
      </main>
    </RTLWrapper>
  );
};

export default LessonPlanList;
