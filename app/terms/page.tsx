import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Service | Prepadi',
  description: 'The terms governing the use of Prepadi CBT exam preparation.',
};

const SECTIONS: Array<{ heading: string; body: string[] }> = [
  {
    heading: '1. What Prepadi provides',
    body: [
      'Prepadi provides timed computer-based test (CBT) practice for Nigerian examinations, including WASSCE, JAMB UTME, and NECO SSCE, for individual learners, schools, and tutorial centres. Practice may be taken online or saved for offline use.',
    ],
  },
  {
    heading: '2. Accounts and eligibility',
    body: [
      'You need an account to practise. You must provide accurate registration details and keep your login private. Learners under 18 should register with the knowledge of a parent, guardian, or school, who accept these terms on the learner\u2019s behalf.',
    ],
  },
  {
    heading: '3. Free and premium plans',
    body: [
      'The free plan covers daily seeded practice papers. Premium subscriptions unlock unlimited practice and additional features as described on the pricing page at the time of purchase. Prices are in Nigerian naira. Subscriptions renew per their billing interval until cancelled; cancelling stops future renewal but does not refund the current period.',
    ],
  },
  {
    heading: '4. Schools and tutorial centres',
    body: [
      'School workspaces allow teachers to assign internal mocks and view class performance (broadsheets). Schools are responsible for enrolling only their own students and for obtaining any parental consents their policies require. Assessment results belong to the learning record shared between the student and the school.',
    ],
  },
  {
    heading: '5. Acceptable use',
    body: [
      'Use Prepadi for genuine study. Do not attempt to extract bulk question banks through automated means, share your login widely, interfere with timed assessments assigned by your school, or misuse another person\u2019s account. We may suspend accounts that abuse the service.',
    ],
  },
  {
    heading: '6. Content and accuracy',
    body: [
      'Practice questions are curated from past papers and AI-assisted review, with explanations provided for study. While we work to keep content accurate, Prepadi does not guarantee that any question will appear in a live examination, nor any particular exam outcome.',
    ],
  },
  {
    heading: '7. Offline use',
    body: [
      'Downloaded papers and locally saved answers live on your device. Progress syncs when you reconnect. If local data is cleared before syncing, unsynced offline work may be lost.',
    ],
  },
  {
    heading: '8. Changes and availability',
    body: [
      'We may update features, content, or these terms as the service grows. Continued use after changes take effect means you accept the updated terms. We aim for reliable availability but do not guarantee uninterrupted access.',
    ],
  },
  {
    heading: '9. Contact',
    body: [
      'Questions about these terms: support@prepadi.online.',
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-900">
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <Link href="/" className="text-sm font-semibold text-[#0000FE] hover:underline">
          ← Back to home
        </Link>
        <p className="mt-6 text-xs font-bold uppercase tracking-wider text-[#0000FE]">
          Prepadi by Caltech Innovations, Lagos Nigeria
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Terms of Service</h1>
        <p className="mt-2 text-sm text-slate-500">Effective: November 2026</p>

        <div className="mt-8 space-y-8">
          {SECTIONS.map((section) => (
            <section key={section.heading} className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6">
              <h2 className="text-lg font-bold">{section.heading}</h2>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-600">
                {section.body.map((paragraph) => (
                  <li key={paragraph.slice(0, 32)}>{paragraph}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <p className="mt-8 text-center text-sm">
          <Link href="/privacy" className="font-semibold text-[#0000FE] hover:underline">
            Read our Privacy Policy →
          </Link>
        </p>
      </div>
    </div>
  );
}
