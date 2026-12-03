import { prisma } from '@/lib/prisma';
import { ContentStatus } from '@prisma/client';
import { NextResponse } from 'next/server';

/**
 * Public coverage map for the landing page: which exams, subjects, and
 * years actually have published seeded papers, with question counts.
 * Landing-safe: returns an empty map instead of failing if the DB is down.
 */
export async function GET() {
  try {
    const papers = await prisma.examPaper.findMany({
      where: { organizationId: null, status: ContentStatus.PUBLISHED },
      select: {
        year: true,
        exam: { select: { name: true } },
        subject: { select: { name: true } },
        _count: { select: { questions: true } },
      },
    });

    const byExam = new Map<
      string,
      Map<string, { years: Set<number>; questions: number; papers: number }>
    >();

    for (const paper of papers) {
      const examName = paper.exam?.name ?? 'General';
      const subjectName = paper.subject?.name ?? 'General';
      if (!byExam.has(examName)) byExam.set(examName, new Map());
      const subjects = byExam.get(examName)!;
      if (!subjects.has(subjectName)) {
        subjects.set(subjectName, { years: new Set<number>(), questions: 0, papers: 0 });
      }
      const entry = subjects.get(subjectName)!;
      if (typeof paper.year === 'number') entry.years.add(paper.year);
      entry.questions += paper._count.questions;
      entry.papers += 1;
    }

    const exams = Array.from(byExam.entries()).map(([name, subjects]) => {
      const subjectList = Array.from(subjects.entries())
        .map(([subjectName, info]) => ({
          name: subjectName,
          years: Array.from(info.years).sort((a, b) => a - b),
          questions: info.questions,
          papers: info.papers,
        }))
        .sort((a, b) => b.questions - a.questions);
      return {
        name,
        subjects: subjectList,
        questions: subjectList.reduce((sum, s) => sum + s.questions, 0),
        papers: subjectList.reduce((sum, s) => sum + s.papers, 0),
      };
    }).sort((a, b) => b.questions - a.questions);

    const totals = {
      exams: exams.length,
      subjects: exams.reduce((sum, e) => sum + e.subjects.length, 0),
      papers: exams.reduce((sum, e) => sum + e.papers, 0),
      questions: exams.reduce((sum, e) => sum + e.questions, 0),
    };

    return NextResponse.json({ exams, totals });
  } catch (error) {
    console.error('[COVERAGE_API_ERROR]', error);
    return NextResponse.json({
      exams: [],
      totals: { exams: 0, subjects: 0, papers: 0, questions: 0 },
    });
  }
}
