export interface LessonPlanTemplate {
  id: string;
  name: string;
  subject: string;
  gradeLevel: string;
  duration: number;
  description: string;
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
}

export interface LessonPlanFormData {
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
}

export const lessonPlanTemplates: LessonPlanTemplate[] = [
  {
    id: 'math-introduction',
    name: 'Introduction to Algebra',
    subject: 'Mathematics',
    gradeLevel: '9th Grade',
    duration: 90,
    description:
      'A comprehensive introduction to basic algebraic concepts and equation solving',
    objectives: [
      'Understand basic algebraic concepts and terminology',
      'Solve linear equations with one and two variables',
      'Graph linear functions and interpret their meaning',
      'Apply algebraic principles to real-world problem-solving',
      'Develop mathematical reasoning and critical thinking skills',
    ],
    materials: [
      'Algebra textbook',
      'Calculators',
      'Graph paper',
      'Whiteboard with markers',
      'Rulers and measuring tools',
      'Colored pencils for graphing',
      'Online graphing calculator or software',
    ],
    activities: [
      {
        title: 'Introduction & Warm-up',
        description:
          'Introduce algebraic concepts with real-world examples. Review prerequisite skills.',
        duration: 15,
        resources: ['Presentation slides', 'Whiteboard', 'Practice worksheets'],
      },
      {
        title: 'Guided Practice',
        description:
          'Work through sample problems as a class, focusing on step-by-step solutions.',
        duration: 30,
        resources: [
          'Textbook examples',
          'Calculator practice problems',
          'Whiteboard demonstrations',
        ],
      },
      {
        title: 'Group Activity',
        description:
          'Students work in small groups to solve algebra problems and present solutions.',
        duration: 25,
        resources: [
          'Group worksheets',
          'Chart paper for presentations',
          'Calculators',
        ],
      },
      {
        title: 'Independent Practice',
        description:
          'Students work individually on practice problems with teacher guidance.',
        duration: 20,
        resources: [
          'Practice problems handout',
          'Answer key for self-checking',
        ],
      },
    ],
    assessment: {
      type: 'Quiz',
      description:
        '20-question quiz covering basic algebraic concepts, linear equations, and graphing',
      rubric: 'Correctness: 50%, Method: 30%, Completion: 20%',
    },
    homework:
      'Complete exercises 1-25 on pages 67-69. Read next section for tomorrow.',
    notes:
      'Ensure students bring calculators for next lesson. Consider differentiated instruction for varying skill levels.',
  },
  {
    id: 'science-biology-cells',
    name: 'Cell Structure and Function',
    subject: 'Science',
    gradeLevel: '7th Grade',
    duration: 80,
    description:
      'Explore the basic unit of life - the cell, its structures, and functions.',
    objectives: [
      'Identify and label the major parts of a cell (plant and animal)',
      'Explain the function of each cellular organelle',
      'Compare and contrast plant and animal cells',
      'Understand the process of cell division (mitosis and meiosis)',
      'Relate cell structure to cellular function',
    ],
    materials: [
      'Microscopes and slides',
      'Cell diagrams and charts',
      'Model cells (plant and animal)',
      'Colored pencils/markers',
      'Worksheets for labeling',
      'Digital microscope (if available)',
      'Biological stains for viewing cell structures',
    ],
    activities: [
      {
        title: 'Microscope Exploration',
        description:
          'Students observe actual plant and animal cells under microscopes and sketch what they see.',
        duration: 20,
        resources: [
          'Microscopes',
          'Prepared slides',
          'Observation worksheets',
          'Colored pencils',
        ],
      },
      {
        title: 'Model Building',
        description:
          'Create 3D models of cells using various materials to show organelles.',
        duration: 25,
        resources: [
          'Clay/play-doh',
          'Pipe cleaners',
          'Buttons',
          'String',
          'Model worksheets',
        ],
      },
      {
        title: 'Comparative Analysis',
        description:
          'Compare plant vs animal cells using Venn diagrams and tables.',
        duration: 20,
        resources: [
          'Comparison charts',
          'Colored markers',
          'Large paper',
          'Reference books',
        ],
      },
      {
        title: 'Concept Mapping',
        description:
          'Create concept maps connecting cell structures to their functions.',
        duration: 15,
        resources: [
          'Large paper',
          'Colored markers',
          'Concept map examples',
          'Textbook',
        ],
      },
    ],
    assessment: {
      type: 'Lab Report',
      description:
        'Complete lab report including drawings of observed cells, labeled structures, and functional explanations.',
      rubric:
        'Accuracy of drawings: 30%, Correct labeling: 25%, Functional understanding: 25%, Lab techniques: 20%',
    },
    homework:
      'Read Chapter 3: Cell Structure. Answer review questions 1-10. Study for cell quiz tomorrow.',
    notes:
      'Remind students to bring colored pencils for lab activities. Prepare extension activities for advanced students.',
  },
  {
    id: 'english-essay-writing',
    name: 'Five-Paragraph Essay Writing',
    subject: 'English',
    gradeLevel: '10th Grade',
    duration: 90,
    description:
      'Teach students the structure and process of writing a coherent five-paragraph essay.',
    objectives: [
      'Understand the five-paragraph essay structure',
      'Develop effective thesis statements',
      'Write clear topic sentences and supporting details',
      'Create smooth transitions between paragraphs',
      'Write strong concluding paragraphs',
      'Use evidence and examples to support arguments',
      'Practice peer review and revision techniques',
    ],
    materials: [
      'Essay writing handouts',
      'Thesis statement worksheets',
      'Transition words reference sheet',
      'Peer review checklists',
      'Sample essays for analysis',
      'Highlighters and colored pencils',
      'Writing process posters',
    ],
    activities: [
      {
        title: 'Thesis Development',
        description:
          'Students practice writing strong thesis statements for given topics.',
        duration: 20,
        resources: ['Topic cards', 'Thesis worksheet', 'Sample theses'],
      },
      {
        title: 'Body Paragraph Structure',
        description:
          'Students work on writing well-structured body paragraphs with supporting evidence.',
        duration: 25,
        resources: [
          'Body paragraph organizers',
          'Evidence worksheets',
          'Transition words list',
        ],
      },
      {
        title: 'Introduction and Conclusion',
        description:
          'Practice writing compelling introductions and conclusions.',
        duration: 20,
        resources: [
          'Hook examples',
          'Conclusion strategies handout',
          'Sample intros/conclusions',
        ],
      },
      {
        title: 'Peer Review Session',
        description:
          'Students exchange essays and provide constructive feedback using a rubric.',
        duration: 25,
        resources: [
          'Peer review checklists',
          'Essay rubrics',
          'Highlighters',
          'Comment sheets',
        ],
      },
    ],
    assessment: {
      type: 'Essay',
      description:
        'Write a five-paragraph essay on a chosen topic demonstrating mastery of essay structure, thesis development, and supporting evidence.',
      rubric:
        'Thesis clarity: 20%, Organization: 20%, Evidence: 20%, Transitions: 15%, Conventions: 15%, Voice: 10%',
    },
    homework:
      'Complete the first draft of your personal narrative essay. Bring two copies for peer review tomorrow.',
    notes:
      'Students should keep a writing journal. Consider providing one-on-one conferences for struggling writers.',
  },
  {
    id: 'history-world-war',
    name: 'World War II Overview',
    subject: 'History',
    gradeLevel: '10th Grade',
    duration: 90,
    description:
      'Comprehensive overview of World War II, covering causes, major events, and global impact.',
    objectives: [
      'Identify the main causes of World War II',
      'Trace the major events and turning points of the war',
      'Analyze the global impact of WWII on different regions',
      'Understand the role of key leaders and countries',
      'Evaluate the outcomes and consequences of the war',
      'Connect WWII events to modern international relations',
    ],
    materials: [
      'World maps (political and physical)',
      'Timeline charts',
      'Primary source documents',
      'Photographs and propaganda posters',
      'Textbook chapters',
      'Video documentaries',
      'Internet access for research',
      'Group discussion materials',
    ],
    activities: [
      {
        title: 'Timeline Creation',
        description:
          'Students create a comprehensive timeline of major WWII events.',
        duration: 20,
        resources: [
          'Large paper',
          'Timeline worksheets',
          'Reference books',
          'Colored markers',
        ],
      },
      {
        title: 'Document Analysis',
        description:
          'Analyze primary sources like letters, speeches, and photographs from the era.',
        duration: 25,
        resources: [
          'Primary source packets',
          'Analysis worksheets',
          'Magnifying glasses (digital)',
          'Historical context cards',
        ],
      },
      {
        title: 'Group Debate',
        description:
          'Students debate key WWII decisions and their alternative outcomes.',
        duration: 25,
        resources: [
          'Debate topics',
          'Research materials',
          'Timer',
          'Score sheets',
        ],
      },
      {
        title: 'Mapping Activity',
        description: 'Map the changing territorial control throughout the war.',
        duration: 20,
        resources: [
          'Blank maps',
          'Colored pencils',
          'Atlases',
          'Territorial control data',
        ],
      },
    ],
    assessment: {
      type: 'Project',
      description:
        'Create a multimedia presentation on one aspect of WWII, including timeline, map, and analysis of impact.',
      rubric:
        'Historical accuracy: 25%, Visual appeal: 20%, Research depth: 25%, Organization: 15%, Presentation skills: 15%',
    },
    homework:
      'Read Chapter 5: The Home Front. Write a one-page reflection on how civilians contributed to the war effort.',
    notes:
      'Consider showing WWII documentaries. Prepare discussion questions about moral and ethical aspects of war decisions.',
  },
  {
    id: 'art-color-theory',
    name: 'Introduction to Color Theory',
    subject: 'Art',
    gradeLevel: '8th Grade',
    duration: 60,
    description:
      'Introduce students to basic color theory concepts including the color wheel, color harmony, and emotional impact of colors.',
    objectives: [
      'Identify primary, secondary, and tertiary colors',
      'Understand color harmonies and complementary color schemes',
      'Learn about color temperature (warm vs cool colors)',
      'Explore the psychological and emotional effects of different colors',
      'Practice mixing colors to create new hues',
      'Apply color theory principles to artwork analysis',
    ],
    materials: [
      'Color wheels',
      'Paint sets (primary colors)',
      'Mixing trays or palettes',
      'Paintbrushes of various sizes',
      'Watercolor paper or canvas',
      'Color theory charts',
      'Art reproductions for color analysis',
      'Natural objects in various colors',
    ],
    activities: [
      {
        title: 'Color Wheel Creation',
        description:
          'Students create their own color wheels using primary colors.',
        duration: 15,
        resources: [
          'Paper plates',
          'Paint sets',
          'Brushes',
          'Water cups',
          'Paper towels',
        ],
      },
      {
        title: 'Color Mixing Exploration',
        description:
          'Experiment mixing primary colors to create secondary and tertiary colors.',
        duration: 20,
        resources: [
          'Mixing trays',
          'Paint sets',
          'Color recording sheets',
          'Scrap paper for testing',
        ],
      },
      {
        title: 'Emotional Color Collage',
        description:
          'Create collages using colors that represent different emotions.',
        duration: 15,
        resources: [
          'Magazines',
          'Scissors',
          'Glue',
          'Poster board',
          'Emotion cards',
        ],
      },
      {
        title: 'Color Harmony Practice',
        description:
          'Create small paintings using complementary and analogous color schemes.',
        duration: 10,
        resources: [
          'Small canvases',
          'Paint sets',
          'Color wheel reference',
          'Harmony examples',
        ],
      },
    ],
    assessment: {
      type: 'Project',
      description:
        'Create a final artwork that demonstrates understanding of color theory, including use of color harmony and emotional expression.',
      rubric:
        'Technical skill: 30%, Color theory application: 30%, Creativity: 20%, Effort: 20%',
    },
    homework:
      'Find and bring in 3 examples of color theory in use (advertisements, art, nature). Write a brief explanation for each.',
    notes:
      'Display student color wheel projects. Consider inviting a local artist to speak about using color in professional work.',
  },
];

export const getTemplateById = (id: string): LessonPlanTemplate | undefined => {
  return lessonPlanTemplates.find(template => template.id === id);
};

export const getTemplatesBySubject = (
  subject: string
): LessonPlanTemplate[] => {
  return lessonPlanTemplates.filter(
    template => template.subject.toLowerCase() === subject.toLowerCase()
  );
};

export const getTemplatesByGradeLevel = (
  gradeLevel: string
): LessonPlanTemplate[] => {
  return lessonPlanTemplates.filter(
    template => template.gradeLevel === gradeLevel
  );
};

export const applyTemplate = (
  template: LessonPlanTemplate
): LessonPlanFormData => {
  return {
    title: template.name,
    subject: template.subject,
    gradeLevel: template.gradeLevel,
    duration: template.duration,
    objectives: [...template.objectives],
    materials: [...template.materials],
    activities: template.activities.map(activity => ({ ...activity })),
    assessment: { ...template.assessment },
    homework: template.homework,
    notes: template.notes,
  };
};
