export interface PortfolioProject {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  format: string;
  duration: string;
  durationSeconds: number;
  image: string;
  aspect: 'wide' | 'standard';
  summary: string;
  processNote: string;
  deliverables: { label: string; value: string }[];
  tools: string[];
}

export interface DataPoint {
  label: string;
  value: number;
  note: string;
}

export interface SampleDataset {
  id: string;
  name: string;
  unit: string;
  description: string;
  sourceLabel: string;
  points: DataPoint[];
}

export const HERO_TECH_IMAGE =
  '/src/assets/images/hero_data_burgundy_1798630494816.jpg';

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'exploratory-data-analysis',
    index: '01',
    title: 'Exploratory Data Analysis & Trends',
    category: 'Data Analysis',
    year: '2026',
    format: 'Analytical Study',
    duration: '03:15',
    durationSeconds: 195,
    image: '/src/assets/images/proj_sales_analytics_1798630495072.jpg',
    aspect: 'wide',
    summary:
      'Transforming raw multi-column CSV records into descriptive statistics, smoothed trend lines, and clear decision briefs.',
    processNote:
      'Checked missing fields, standardized numeric units, and separated outliers before computing mean, median, and period-over-period growth rates across the cleaned sample.',
    deliverables: [
      { label: 'Focus', value: 'Trend & Distribution' },
      { label: 'Method', value: 'Descriptive Statistics' },
      { label: 'Output', value: 'Interactive Chart Brief' },
      { label: 'Course', value: 'QHT9 · 2026' },
    ],
    tools: ['Spreadsheets', 'CSV Normalization', 'SVG Charting', 'Summary Stats'],
  },
  {
    id: 'data-pipeline-cleaning',
    index: '02',
    title: 'Structured Data Pipeline Lab',
    category: 'Digital Technology',
    year: '2026',
    format: 'Schema & ETL',
    duration: '02:40',
    durationSeconds: 160,
    image: '/src/assets/images/proj_data_pipeline_1798630495180.jpg',
    aspect: 'standard',
    summary:
      'Deduplicating tables, validating data types, and organizing quantitative series so downstream comparisons stay accurate.',
    processNote:
      'Applied consistent column schemas and sortable record views so anomalies surface quickly before numbers are cited in coursework reports or visual dashboards.',
    deliverables: [
      { label: 'Focus', value: 'Schema Validation' },
      { label: 'Method', value: 'Cleaning & Deduplication' },
      { label: 'Output', value: 'Exportable CSV Tables' },
    ],
    tools: ['Tabular Modeling', 'Validation Rules', 'TypeScript', 'CSV Export'],
  },
  {
    id: 'survey-insights-report',
    index: '03',
    title: 'Survey Measurement & Insights',
    category: 'Applied AI & Research',
    year: '2026',
    format: 'Digital Brief',
    duration: '02:10',
    durationSeconds: 130,
    image: '/src/assets/images/proj_survey_insights_1798630496057.jpg',
    aspect: 'standard',
    summary:
      'Evaluating student digital-tool adoption and study efficiency by pairing structured survey tables with concise analytical synthesis.',
    processNote:
      'Grouped categorical responses into comparable percentage cohorts and verified every AI-assisted summary statement directly against the underlying numeric table.',
    deliverables: [
      { label: 'Focus', value: 'Cohort Comparison' },
      { label: 'Method', value: 'Cross-Tabulation' },
      { label: 'Output', value: 'Verified Summary Report' },
    ],
    tools: ['Survey Analysis', 'Prompt Verification', 'Markdown', 'Data Literacy'],
  },
];

export const SAMPLE_DATASETS: SampleDataset[] = [
  {
    id: 'study-output',
    name: 'Weekly Study Hours',
    unit: 'hrs',
    description:
      'Sample weekly hours dedicated to digital literacy, data labs, and applied AI coursework over an 8-week module.',
    sourceLabel: 'Illustrative coursework log · QHT9',
    points: [
      { label: 'W1', value: 4.5, note: 'Digital tools setup & orientation' },
      { label: 'W2', value: 5.2, note: 'Spreadsheet formatting & formulas' },
      { label: 'W3', value: 6.0, note: 'Data cleaning exercises' },
      { label: 'W4', value: 5.8, note: 'Mid-module review & chart drafts' },
      { label: 'W5', value: 7.4, note: 'Applied AI prompting workshop' },
      { label: 'W6', value: 8.1, note: 'Statistical analysis lab' },
      { label: 'W7', value: 8.6, note: 'Interactive portfolio prototyping' },
      { label: 'W8', value: 9.2, note: 'Final report & data verification' },
    ],
  },
  {
    id: 'ai-adoption',
    name: 'AI Tool Adoption',
    unit: '%',
    description:
      'Illustrative adoption rate of structured AI tools across six common academic and digital-technology workflows.',
    sourceLabel: 'Illustrative cohort sample · QHT9',
    points: [
      { label: 'Notes', value: 82, note: 'Summarizing lecture readings' },
      { label: 'Search', value: 76, note: 'Initial literature discovery' },
      { label: 'Sheets', value: 64, note: 'Formula lookup & debugging' },
      { label: 'Slides', value: 71, note: 'Structuring visual outlines' },
      { label: 'Code', value: 58, note: 'Checking syntax & snippets' },
      { label: 'Verify', value: 49, note: 'Manual citation cross-checking' },
    ],
  },
  {
    id: 'data-quality',
    name: 'Dataset Completeness',
    unit: '%',
    description:
      'Illustrative field completeness measured before and after cleaning stages in a multi-table academic dataset.',
    sourceLabel: 'Illustrative pipeline log · 2026',
    points: [
      { label: 'Raw', value: 68, note: 'Initial imported CSV files' },
      { label: 'Dedup', value: 76, note: 'After removing duplicate rows' },
      { label: 'Types', value: 84, note: 'After numeric & date parsing' },
      { label: 'Units', value: 90, note: 'After standardizing measurement units' },
      { label: 'Impute', value: 96, note: 'After validated missing-value checks' },
      { label: 'Final', value: 99, note: 'Ready for charting & summary stats' },
    ],
  },
];

export const SKILL_AREAS = [
  {
    number: '01',
    title: 'Data Preparation & Cleaning',
    description:
      'Structuring messy CSV and spreadsheet records, enforcing consistent types and units, and documenting assumptions before analysis.',
  },
  {
    number: '02',
    title: 'Statistical Exploration & Visualization',
    description:
      'Computing descriptive metrics, comparing cohort distributions, and presenting findings through restrained, readable charts and tables.',
  },
  {
    number: '03',
    title: 'Digital Workflows & Applied AI',
    description:
      'Using modern web tools and structured AI workflows responsibly to accelerate analysis while verifying every figure against primary data.',
  },
];
