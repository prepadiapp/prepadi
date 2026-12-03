import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy | Prepadi',
  description: 'How Prepadi collects, uses, and protects your personal data.',
};

const SECTIONS: Array<{ heading: string; body: string[] }> = [
  {
    heading: '1. Information we collect',
    body: [
      'Account information: your name, email address, and password (stored in encrypted form) when you create an account.',
      'Learning activity: quiz answers, scores, time taken, and progress analytics that power your performance dashboard.',
      'School information: if you join through a school or tutorial centre, your membership and assigned assessments.',
      'Device information: limited technical data (such as device type and offline sync status) needed to make offline mode work reliably.',
    ],
  },
  {
    heading: '2. How we use your information',
    body: [
      'To provide timed CBT practice, mark your answers, and show your scores and progress over time.',
      'To give schools and tutorial centres aggregated class performance (broadsheets) for assessments they assign.',
      'To process payments for premium plans through our payment provider.',
      'To keep the service secure, fix problems, and improve practice content.',
    ],
  },
  {
    heading: '3. Offline data on your device',
    body: [
      'Prepadi can save practice papers and your answers on your own device so you can study without internet. This locally stored data stays on your device until it syncs, and you can clear it through your browser or app storage settings.',
    ],
  },
  {
    heading: '4. Children and students under 18',
    body: [
      'Most Prepadi learners are secondary school students, many under 18. We collect only what is needed for learning and assessment. Accounts for younger students should be created with the knowledge of a parent, guardian, or school. Parents, guardians, and schools may contact us at any time to review or request deletion of a learner\u2019s data.',
    ],
  },
  {
    heading: '5. Sharing of information',
    body: [
      'We do not sell personal data. We share limited data only where necessary: with schools for their own students\u2019 assessment results, with payment providers to process subscriptions, and where required by Nigerian law.',
    ],
  },
  {
    heading: '6. Data retention and your rights',
    body: [
      'Your quiz history is kept so you can track progress over time. You may request a copy of your data, correction of inaccurate data, or deletion of your account and associated personal data at any time by contacting us. Deletion removes your account, attempts, and performance history.',
    ],
  },
  {
    heading: '7. Security',
    body: [
      'Passwords are encrypted, sessions are protected, and administrative access is restricted. No method of transmission or storage is completely secure, but we apply reasonable safeguards appropriate to an education service.',
    ],
  },
  {
    heading: '8. Changes to this policy',
    body: [
      'If we change this policy in a meaningful way, we will highlight the change here and update the effective date below.',
    ],
  },
  {
    heading: '9. Contact us',
    body: [
      'For privacy questions, data requests, or deletion requests, contact support@prepadi.online.',
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-900">
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <Link href="/" className="text-sm font-semibold text-[#0000FE] hover:underline">
          ← Back to home
        </Link>
        <p className="mt-6 text-xs font-bold uppercase tracking-wider text-[#0000FE]">
          Prepadi by Caltech Innovations, Lagos Nigeria
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Privacy Policy</h1>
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
          <Link href="/terms" className="font-semibold text-[#0000FE] hover:underline">
            Read our Terms of Service →
          </Link>
        </p>
      </div>
    </div>
  );
}
