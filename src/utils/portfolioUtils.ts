import type { ProjectCategory, ProjectItem } from '../data/portfolio';

export interface CommandActionItem {
  id: string;
  label: string;
  subtitle: string;
  group: 'Navigation' | 'Projects' | 'Quick Actions';
  keywords: string[];
}

export interface HeatmapCell {
  dateKey: string;
  dateLabel: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
  isFuture?: boolean;
}

export interface LeetCodeHeatmapResult {
  columns: HeatmapCell[][];
  totalSubmissions: number;
  activeDays: number;
  maxStreak: number;
  monthLabels: { weekIndex: number; label: string }[];
}

/**
 * Filter projects by selected category tab.
 */
export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.categories.includes(category));
}

/**
 * Filter command palette actions by case-insensitive token matching.
 */
export function filterCommandItems<T extends CommandActionItem>(
  items: T[],
  rawQuery: string
): T[] {
  const normalized = rawQuery.trim().toLowerCase();
  if (!normalized) {
    return items;
  }
  const tokens = normalized.split(/\s+/);
  return items.filter((item) => {
    const haystack = [item.label, item.subtitle, item.group, ...item.keywords]
      .join(' ')
      .toLowerCase();
    return tokens.every((token) => haystack.includes(token));
  });
}

function toUtcDateKey(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getSubmissionIntensityLevel(count: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 10) return 3;
  return 4;
}

/**
 * Parse a live LeetCode `submissionCalendar` map (Unix timestamp in seconds -> submissions)
 * into a 52-week Sunday-to-Saturday grid ending on `referenceDate`.
 */
export function buildHeatmapFromLeetCodeCalendar(
  rawCalendar: Record<string, number> | string | null | undefined,
  referenceDate: Date = new Date(),
  weeks = 52
): LeetCodeHeatmapResult {
  const monthNames = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];

  let parsed: Record<string, number> = {};
  if (typeof rawCalendar === 'string') {
    try {
      const obj = JSON.parse(rawCalendar);
      if (obj && typeof obj === 'object') {
        parsed = obj as Record<string, number>;
      }
    } catch {
      parsed = {};
    }
  } else if (rawCalendar && typeof rawCalendar === 'object') {
    parsed = rawCalendar;
  }

  // Normalize timestamps to UTC YYYY-MM-DD counts
  const countsByDate = new Map<string, number>();
  for (const [epochStr, rawCount] of Object.entries(parsed)) {
    const epochSec = Number(epochStr);
    const count = Number(rawCount);
    if (!Number.isFinite(epochSec) || !Number.isFinite(count) || count <= 0) {
      continue;
    }
    const d = new Date(epochSec * 1000);
    const key = toUtcDateKey(d);
    countsByDate.set(key, (countsByDate.get(key) ?? 0) + count);
  }

  // Anchor to UTC midnight of referenceDate
  const endUtc = new Date(
    Date.UTC(
      referenceDate.getUTCFullYear(),
      referenceDate.getUTCMonth(),
      referenceDate.getUTCDate()
    )
  );
  // Find Saturday ending the current week so columns stay aligned Sun..Sat
  const endDayOfWeek = endUtc.getUTCDay(); // 0=Sun..6=Sat
  const saturdayUtc = new Date(endUtc.getTime() + (6 - endDayOfWeek) * 86400000);
  const totalDays = weeks * 7;
  const startUtc = new Date(saturdayUtc.getTime() - (totalDays - 1) * 86400000);

  const columns: HeatmapCell[][] = [];
  const monthLabels: { weekIndex: number; label: string }[] = [];
  let lastMonth = -1;
  let totalSubmissions = 0;
  let activeDays = 0;
  let maxStreak = 0;
  let runningStreak = 0;

  for (let w = 0; w < weeks; w++) {
    const col: HeatmapCell[] = [];
    for (let d = 0; d < 7; d++) {
      const cellDate = new Date(startUtc.getTime() + (w * 7 + d) * 86400000);
      const isFuture = cellDate.getTime() > endUtc.getTime();
      const dateKey = toUtcDateKey(cellDate);
      const count = isFuture ? 0 : countsByDate.get(dateKey) ?? 0;
      const dateLabel = `${monthNames[cellDate.getUTCMonth()]} ${cellDate.getUTCDate()}, ${cellDate.getUTCFullYear()}`;

      if (!isFuture) {
        totalSubmissions += count;
        if (count > 0) {
          activeDays += 1;
          runningStreak += 1;
          if (runningStreak > maxStreak) {
            maxStreak = runningStreak;
          }
        } else {
          runningStreak = 0;
        }
      }

      if (d === 0) {
        const month = cellDate.getUTCMonth();
        if (month !== lastMonth) {
          monthLabels.push({ weekIndex: w, label: monthNames[month] });
          lastMonth = month;
        }
      }

      col.push({
        dateKey,
        dateLabel,
        count,
        level: getSubmissionIntensityLevel(count),
        isFuture,
      });
    }
    columns.push(col);
  }

  return {
    columns,
    totalSubmissions,
    activeDays,
    maxStreak,
    monthLabels,
  };
}

/**
 * Format a Date instance into Indian Standard Time (Asia/Kolkata, UTC+05:30).
 */
export function formatISTTime(date: Date): string {
  const utcMs = date.getTime() + date.getTimezoneOffset() * 60000;
  const istDate = new Date(utcMs + 330 * 60000);
  const hh = String(istDate.getHours()).padStart(2, '0');
  const mm = String(istDate.getMinutes()).padStart(2, '0');
  return `${hh}:${mm} IST`;
}

/**
 * Compute currently active section ID based on scroll offset.
 */
export function getActiveSectionId(
  scrollY: number,
  sections: { id: string; top: number }[],
  offset = 160
): string {
  if (sections.length === 0) return '';
  let active = sections[0].id;
  for (const section of sections) {
    if (scrollY + offset >= section.top) {
      active = section.id;
    }
  }
  return active;
}

/**
 * Programmatically trigger a reliable PDF download via Blob URL so it works
 * cleanly across desktop, mobile, and embedded iframe contexts.
 */
export async function downloadPdfFile(
  url: string,
  filename: string
): Promise<boolean> {
  try {
    const response = await fetch(url, { cache: 'no-store' });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const rawBlob = await response.blob();
    const pdfBlob = new Blob([rawBlob], { type: 'application/pdf' });
    const objectUrl = URL.createObjectURL(pdfBlob);

    const anchor = document.createElement('a');
    anchor.href = objectUrl;
    anchor.download = filename;
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);

    window.setTimeout(() => {
      URL.revokeObjectURL(objectUrl);
    }, 4000);
    return true;
  } catch {
    const fallback = document.createElement('a');
    fallback.href = url;
    fallback.download = filename;
    fallback.target = '_blank';
    fallback.rel = 'noopener noreferrer';
    document.body.appendChild(fallback);
    fallback.click();
    document.body.removeChild(fallback);
    return false;
  }
}

/**
 * Return true if the current browser pathname resolves to the portfolio home route.
 * Hash anchors (e.g. /#projects) keep pathname === "/" so they stay on the home route.
 */
export function isPortfolioHomeRoute(pathname: string): boolean {
  const normalized = pathname.trim();
  return normalized === '' || normalized === '/' || normalized === '/index.html';
}

