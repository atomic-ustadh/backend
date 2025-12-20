import jsPDF from 'jspdf';
import { useTranslation } from '@/hooks';

interface LessonPlan {
  id: string;
  title: string;
  subject: string;
  gradeLevel: string;
  duration: number;
  objectives: string[];
  materials: string[];
  activities: Array<{
    title: string;
    description: string;
    duration: number;
    resources: string[];
  }>;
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

interface LessonPlanPDFProps {
  lessonPlan: LessonPlan;
  language: string;
}

const LessonPlanPDF: React.FC<LessonPlanPDFProps> = ({
  lessonPlan,
  language,
}) => {
  const { t } = useTranslation();

  const generatePDF = () => {
    // Create new PDF document
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    // Set up font and language support
    const isRTL = language === 'ar';

    // PDF Dimensions (A4: 210 x 297 mm)
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 20;
    const contentWidth = pageWidth - 2 * margin;
    const lineHeight = 7;

    let yPosition = margin;
    const addText = (
      text: string,
      fontSize: number = 12,
      isBold: boolean = false
    ) => {
      doc.setFontSize(fontSize);
      doc.setFont(isBold ? 'helvetica' : 'helvetica');
      if (isRTL) {
        doc.setR2L(true);
        doc.text(text, pageWidth - margin, yPosition, { align: 'right' });
      } else {
        doc.setR2L(false);
        doc.text(text, margin, yPosition);
      }
      yPosition += lineHeight * (fontSize / 12);
      return yPosition;
    };

    const addSectionTitle = (title: string) => {
      yPosition = addText(title, 16, true);
      yPosition += 5; // Extra spacing after section title
      doc.setDrawColor(200, 200, 200);
      doc.setLineWidth(0.5);
      doc.line(margin, yPosition, pageWidth - margin, yPosition);
      yPosition += 8;
      return yPosition;
    };

    // Header Section
    addText(t('lessonPlans.title').toUpperCase(), 20, true);
    yPosition += 10;

    // Basic Information
    yPosition = addSectionTitle(t('common.basicInformation'));
    yPosition = addText(`${t('lessonPlans.title')}: ${lessonPlan.title}`);
    yPosition = addText(`${t('lessonPlans.subject')}: ${lessonPlan.subject}`);
    yPosition = addText(
      `${t('lessonPlans.gradeLevel')}: ${lessonPlan.gradeLevel}`
    );
    yPosition = addText(
      `${t('lessonPlans.duration')}: ${lessonPlan.duration} ${t('common.minutes')}`
    );
    yPosition = addText(
      `${t('common.date')}: ${new Date(lessonPlan.createdAt).toLocaleDateString()}`
    );
    yPosition += 10;

    // Learning Objectives
    if (lessonPlan.objectives.length > 0) {
      yPosition = addSectionTitle(t('lessonPlans.objectives'));
      lessonPlan.objectives.forEach(objective => {
        const lines = doc.splitTextToSize(objective, contentWidth);
        lines.forEach((line: string) => {
          yPosition = addText(`• ${line}`, 10);
        });
        yPosition += 2;
      });
      yPosition += 8;
    }

    // Materials & Resources
    if (lessonPlan.materials.length > 0) {
      yPosition = addSectionTitle(t('lessonPlans.materials'));
      lessonPlan.materials.forEach(material => {
        const lines = doc.splitTextToSize(material, contentWidth);
        lines.forEach((line: string) => {
          yPosition = addText(`• ${line}`, 10);
        });
        yPosition += 2;
      });
      yPosition += 8;
    }

    // Activities
    if (lessonPlan.activities.length > 0) {
      yPosition = addSectionTitle(t('lessonPlans.activities'));
      lessonPlan.activities.forEach((activity, index) => {
        yPosition = addText(`${index + 1}. ${activity.title}`, 12, true);
        const lines = doc.splitTextToSize(activity.description, contentWidth);
        lines.forEach((line: string) => {
          yPosition = addText(`   ${line}`, 10);
        });
        yPosition = addText(
          `   ${t('lessonPlans.duration')}: ${activity.duration} ${t('common.minutes')}`,
          10
        );
        if (activity.resources.length > 0) {
          yPosition = addText(
            `   ${t('lessonPlans.resources')}: ${activity.resources.join(', ')}`,
            10
          );
        }
        yPosition += 8;
      });
    }

    // Assessment
    yPosition = addSectionTitle(t('lessonPlans.assessment'));
    yPosition = addText(
      `${t('lessonPlans.assessment')} ${t('common.type')}: ${lessonPlan.assessment.type}`
    );
    if (lessonPlan.assessment.description) {
      const lines = doc.splitTextToSize(
        lessonPlan.assessment.description,
        contentWidth
      );
      lines.forEach((line: string) => {
        yPosition = addText(`${t('common.description')}: ${line}`, 10);
      });
    }
    if (lessonPlan.assessment.rubric) {
      yPosition = addText(`${t('lessonPlans.rubric')}:`, 10);
      const lines = doc.splitTextToSize(
        lessonPlan.assessment.rubric,
        contentWidth
      );
      lines.forEach((line: string) => {
        yPosition = addText(`   ${line}`, 10);
      });
    }
    yPosition += 8;

    // Homework
    if (lessonPlan.homework) {
      yPosition = addSectionTitle(t('lessonPlans.homework'));
      const lines = doc.splitTextToSize(lessonPlan.homework, contentWidth);
      lines.forEach((line: string) => {
        yPosition = addText(line, 10);
      });
      yPosition += 8;
    }

    // Notes
    if (lessonPlan.notes) {
      yPosition = addSectionTitle(t('lessonPlans.notes'));
      const lines = doc.splitTextToSize(lessonPlan.notes, contentWidth);
      lines.forEach((line: string) => {
        yPosition = addText(line, 10);
      });
    }

    // Footer
    const footerY = pageHeight - 30;
    doc.setFontSize(8);
    doc.setTextColor(128, 128, 128);
    doc.setR2L(isRTL);
    const footerText = `${t('common.generatedOn')}: ${new Date().toLocaleDateString()} | Lesson Plan ID: ${lessonPlan.id}`;
    doc.text(footerText, isRTL ? pageWidth - margin : margin, footerY, {
      align: isRTL ? 'right' : 'left',
    });

    // Add page numbers if content spans multiple pages
    const totalPages = doc.getNumberOfPages();
    if (totalPages > 1) {
      for (let i = 1; i <= totalPages; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(128, 128, 128);
        const pageText = `${t('common.page')} ${i} ${t('common.of')} ${totalPages}`;
        doc.text(pageText, pageWidth / 2, pageHeight - 15, { align: 'center' });
      }
    }

    // Save the PDF
    const fileName = `${lessonPlan.title.replace(/[^a-z0-9\s]/gi, '_').toLowerCase()}_lesson_plan.pdf`;
    doc.save(fileName);
  };

  return (
    <div className="text-center">
      <button
        onClick={generatePDF}
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition duration-200 ease-in-out transform hover:scale-105"
        title={t('lessonPlans.download')}
      >
        <span className="flex items-center">
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 10v6m0 0l-3-3m3 3l-3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          {t('lessonPlans.download')} PDF
        </span>
      </button>
    </div>
  );
};

export default LessonPlanPDF;
