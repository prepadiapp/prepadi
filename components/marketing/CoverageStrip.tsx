"use client";

import { useEffect, useState } from "react";
import { BookOpenCheck } from "lucide-react";

type SubjectCoverage = {
  name: string;
  years: number[];
  questions: number;
  papers: number;
};

type ExamCoverage = {
  name: string;
  subjects: SubjectCoverage[];
  questions: number;
  papers: number;
};

type CoveragePayload = {
  exams: ExamCoverage[];
  totals: { exams: number; subjects: number; papers: number; questions: number };
};

/**
 * Live question-bank coverage for the landing page: real exams, subjects,
 * and years with published seeded papers — so the "45k questions" claim
 * is backed by specifics. Renders nothing until data arrives.
 */
export function CoverageStrip() {
  const [coverage, setCoverage] = useState<CoveragePayload | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/public/coverage")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data && Array.isArray(data.exams) && data.exams.length > 0) {
          setCoverage(data);
        }
      })
      .catch(() => {
        // Offline / API down: hide the strip rather than show stale data.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!coverage) return null;

  return (
    <section aria-label="Question bank coverage" className="border-y border-slate-200/80 bg-slate-50/70 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0000FE]">
            WHAT&apos;S INSIDE THE BANK
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Real papers, real coverage.
          </h2>
          <p className="text-slate-600 text-base">
            {coverage.totals.questions.toLocaleString()} questions across{' '}
            {coverage.totals.subjects} subjects and {coverage.totals.papers} published papers — and counting.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {coverage.exams.map((exam) => (
            <div
              key={exam.name}
              className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-6"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0000FE]/10 text-[#0000FE]">
                  <BookOpenCheck className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-slate-900">{exam.name}</h3>
                  <p className="text-xs font-medium tabular-nums text-slate-500">
                    {exam.subjects.length} subjects · {exam.questions.toLocaleString()} questions
                  </p>
                </div>
              </div>
              <ul className="mt-4 space-y-2">
                {exam.subjects.slice(0, 6).map((subject) => (
                  <li
                    key={subject.name}
                    className="flex items-baseline justify-between gap-2 text-sm"
                  >
                    <span className="min-w-0 truncate font-semibold text-slate-800">
                      {subject.name}
                    </span>
                    <span className="shrink-0 text-xs font-medium tabular-nums text-slate-500">
                      {subject.years.length > 0 ? subject.years.join(', ') : `${subject.questions} Qs`}
                    </span>
                  </li>
                ))}
              </ul>
              {exam.subjects.length > 6 && (
                <p className="mt-3 text-xs font-semibold text-[#0000FE]">
                  +{exam.subjects.length - 6} more subjects
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
