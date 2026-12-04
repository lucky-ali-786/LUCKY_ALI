import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PROJECTS,
  OTHER_EXPERIMENTS,
  ENGINEERING_NOTES,
  RESUME_URL,
  RESUME_FILENAME,
} from '../data/portfolio';
import {
  filterProjects,
  filterCommandItems,
  buildHeatmapFromLeetCodeCalendar,
  getSubmissionIntensityLevel,
  formatISTTime,
  getActiveSectionId,
  isPortfolioHomeRoute,
} from './portfolioUtils';

test('filterProjects returns all 4 projects for All and accurate subsets per category', () => {
  assert.equal(filterProjects(PROJECTS, 'All').length, 4);

  const aiProjects = filterProjects(PROJECTS, 'Agentic & Gen AI');
  assert.deepEqual(
    aiProjects.map((p) => p.slug),
    ['nexus', 'graph-cv', 'apex-builder']
  );

  // Verify live demo flags match CipherDrop & Apex Builder having no live preview
  const liveDemoSlugs = PROJECTS.filter((p) => p.hasPublicLiveDemo).map((p) => p.slug);
  assert.deepEqual(liveDemoSlugs, ['nexus', 'graph-cv']);

  // Verify every flagship project has 3 engineering trade-offs
  for (const project of PROJECTS) {
    assert.equal(project.engineeringTradeoffs.length, 3);
  }
});

test('secondary experiments, engineering notes, and resume metadata are properly configured', () => {
  assert.equal(OTHER_EXPERIMENTS.length, 4);
  assert.equal(ENGINEERING_NOTES.length, 2);
  assert.equal(RESUME_URL, '/Lucky_Ali_Resume.pdf');
  assert.equal(RESUME_FILENAME, 'Lucky_Ali_Resume.pdf');
});

test('isPortfolioHomeRoute allows root and rejects unknown subpaths', () => {
  assert.equal(isPortfolioHomeRoute('/'), true);
  assert.equal(isPortfolioHomeRoute(''), true);
  assert.equal(isPortfolioHomeRoute('/index.html'), true);
  assert.equal(isPortfolioHomeRoute('/unknown-page'), false);
  assert.equal(isPortfolioHomeRoute('/projects/404'), false);
});

test('filterCommandItems performs multi-token case-insensitive matching', () => {
  const sample = [
    {
      id: 'proj-graph-arch',
      label: 'Graph CV — System Architecture',
      subtitle: 'LangGraph + BullMQ pipeline',
      group: 'Projects' as const,
      keywords: ['resume', 'ats', 'monaco'],
    },
    {
      id: 'nav-contact',
      label: 'Go to Contact',
      subtitle: 'Email, phone & availability',
      group: 'Navigation' as const,
      keywords: ['email', 'hire'],
    },
  ];

  assert.equal(filterCommandItems(sample, '').length, 2);
  assert.equal(filterCommandItems(sample, 'graph monaco').length, 1);
  assert.equal(filterCommandItems(sample, 'GRAPH')[0].id, 'proj-graph-arch');
  assert.equal(filterCommandItems(sample, 'hire')[0].id, 'nav-contact');
  assert.equal(filterCommandItems(sample, 'nonexistent-xyz').length, 0);
});

test('buildHeatmapFromLeetCodeCalendar parses JSON string & object calendars accurately', () => {
  const refDate = new Date('2026-12-04T12:00:00.000Z');
  const day1 = Math.floor(Date.UTC(2026, 11, 2) / 1000); // Dec 2, 2026
  const day2 = Math.floor(Date.UTC(2026, 11, 3) / 1000); // Dec 3, 2026
  const day3 = Math.floor(Date.UTC(2026, 11, 4) / 1000); // Dec 4, 2026

  const jsonInput = JSON.stringify({
    [day1]: 2,
    [day2]: 6,
    [day3]: 12,
  });

  const parsed = buildHeatmapFromLeetCodeCalendar(jsonInput, refDate, 52);
  assert.equal(parsed.columns.length, 52);
  assert.equal(parsed.columns[0].length, 7);
  assert.equal(parsed.totalSubmissions, 20);
  assert.equal(parsed.activeDays, 3);
  assert.equal(parsed.maxStreak, 3);

  const flat = parsed.columns.flat();
  const dec4Cell = flat.find((c) => c.dateKey === '2026-12-04');
  assert.ok(dec4Cell);
  assert.equal(dec4Cell.count, 12);
  assert.equal(dec4Cell.level, 4);
  assert.equal(dec4Cell.isFuture, false);

  // Dec 5, 2026 (Saturday) should be marked future relative to Dec 4, 2026 (Friday)
  const dec5Cell = flat.find((c) => c.dateKey === '2026-12-05');
  assert.ok(dec5Cell);
  assert.equal(dec5Cell.isFuture, true);
  assert.equal(dec5Cell.count, 0);

  assert.equal(getSubmissionIntensityLevel(0), 0);
  assert.equal(getSubmissionIntensityLevel(1), 1);
  assert.equal(getSubmissionIntensityLevel(4), 2);
  assert.equal(getSubmissionIntensityLevel(8), 3);
  assert.equal(getSubmissionIntensityLevel(15), 4);
});

test('formatISTTime converts UTC timestamp accurately to UTC+05:30', () => {
  const utcMidnight = new Date('2026-06-15T00:00:00.000Z');
  assert.equal(formatISTTime(utcMidnight), '05:30 IST');

  const utcEvening = new Date('2026-06-15T18:45:00.000Z');
  assert.equal(formatISTTime(utcEvening), '00:15 IST');
});

test('getActiveSectionId resolves the section at or above scroll offset', () => {
  const sections = [
    { id: 'projects', top: 700 },
    { id: 'coding', top: 1600 },
    { id: 'skills', top: 2400 },
    { id: 'timeline', top: 3100 },
    { id: 'contact', top: 3900 },
  ];

  assert.equal(getActiveSectionId(0, sections, 160), 'projects');
  assert.equal(getActiveSectionId(1500, sections, 160), 'coding');
  assert.equal(getActiveSectionId(3000, sections, 160), 'timeline');
  assert.equal(getActiveSectionId(4200, sections, 160), 'contact');
});
