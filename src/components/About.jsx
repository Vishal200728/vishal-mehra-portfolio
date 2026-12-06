import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  Check,
  Copy,
  Database,
  ExternalLink,
  FileText,
  Globe,
  Layers,
  Layout,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';

const STATS = [
  { value: '3+', label: 'Years Experience' },
  { value: '20+', label: 'Projects Done' },
  { value: '500+', label: 'Hours Coding' },
  { value: '15+', label: 'Happy Clients' },
];

const WHAT_I_BUILD = [
  { icon: Layout, label: 'Web Development' },
  { icon: Layers, label: 'UI/UX Design' },
  { icon: Globe, label: 'API Integration' },
  { icon: Database, label: 'Database Design' },
];

const MARKSHEET_MODULES = [
  { subject: 'HTML', total: 50, obtained: 40 },
  { subject: 'CSS', total: 50, obtained: 42 },
  { subject: 'JavaScript', total: 50, obtained: 45 },
  { subject: 'React', total: 50, obtained: 39 },
  { subject: 'Node.js', total: 50, obtained: 43 },
  { subject: 'Express.js', total: 50, obtained: 40 },
  { subject: 'GitHub', total: 50, obtained: 41 },
  { subject: 'Assessment & Project', total: 50, obtained: 42 },
];

export default function About({ onCopy, copiedField }) {
  const [activeModal, setActiveModal] = useState(null);

  return (
    <section id="about" className="scroll-mt-20 border-t border-[#C7E6F5] py-14">
      <div className="mb-8 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#008F85]">About Me</p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#0A1F44] sm:text-3xl">
          Crafting Scalable & Vibrant Web Experiences
        </h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-[#C7E6F5] bg-white p-6 shadow-sm lg:col-span-5">
          <div className="flex items-center gap-3.5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#1579E6] to-[#00B3A6] text-lg font-bold text-white shadow-sm">
              VM
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="text-lg font-bold text-[#0A1F44]">Vishal Mehra</h3>
                <ShieldCheck className="h-4 w-4 text-[#00B3A6]" />
              </div>
              <p className="text-xs font-semibold text-[#1579E6]">Full Stack Web Developer</p>
              <p className="mt-0.5 text-xs text-[#334E68]">
                India · Mon–Fri 9:00 AM – 6:00 PM IST
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#334E68]">
            Passionate about turning complex ideas into responsive, high-performing web
            applications using the MERN stack with clean UI architecture and reliable APIs.
          </p>

          <div className="mt-4 rounded-lg border border-[#C7E6F5] bg-[#F4FAFF] p-3">
            <p className="flex items-center gap-1.5 text-xs font-bold text-[#0A1F44]">
              <Award className="h-4 w-4 text-[#00B3A6]" />
              Certified Full Stack Developer
            </p>
            <p className="mt-0.5 text-xs text-[#0D3E7C]">React · Node.js · Express · MongoDB</p>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onCopy('godedit178@gmail.com', 'Email')}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#C7E6F5] bg-[#F4FAFF] px-3 py-2 text-xs font-semibold text-[#0D3E7C] transition-colors hover:border-[#1579E6] hover:bg-[#EAF6FF]"
            >
              {copiedField === 'Email' ? (
                <Check className="h-3.5 w-3.5 text-[#00B3A6]" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              Copy Email
            </button>
            <button
              type="button"
              onClick={() => onCopy('+91 8219376871', 'Phone')}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#C7E6F5] bg-[#F4FAFF] px-3 py-2 text-xs font-semibold text-[#0D3E7C] transition-colors hover:border-[#00B3A6] hover:bg-[#E6F9F7]"
            >
              {copiedField === 'Phone' ? (
                <Check className="h-3.5 w-3.5 text-[#00B3A6]" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              Copy Phone
            </button>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-5 lg:col-span-7">
          <div className="grid grid-cols-2 gap-4">
            {STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className="rounded-xl border border-[#C7E6F5] bg-white p-5 shadow-sm transition-colors hover:border-[#00B3A6]"
              >
                <p
                  className={`text-3xl font-extrabold tracking-tight ${
                    idx % 2 === 0 ? 'text-[#1579E6]' : 'text-[#00B3A6]'
                  }`}
                >
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-semibold text-[#334E68] sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-[#C7E6F5] bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-bold text-[#0A1F44]">What I Build</h3>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#E6F9F7] px-3 py-1 text-xs font-semibold text-[#007E7A]">
                <Sparkles className="h-3.5 w-3.5" />
                100% Client Satisfaction
              </span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {WHAT_I_BUILD.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-2 rounded-lg border border-[#D6ECFF] bg-[#F4FAFF] px-3 py-2.5 text-xs font-semibold text-[#0D3E7C]"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-[#00B3A6]" />
                    <span>{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Certifications & Credentials */}
      <div className="mt-12">
        <div className="mb-6 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#008F85]">
            Verified Training
          </p>
          <h3 className="mt-1 text-xl font-bold tracking-tight text-[#0A1F44] sm:text-2xl">
            Certifications & Credentials
          </h3>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-xl border border-[#C7E6F5] bg-white p-6 shadow-sm transition-colors hover:border-[#00B3A6]">
            <div>
              <div className="mb-5 rounded-lg border border-[#C7E6F5] bg-[#F4FAFF] p-5 text-center">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#0D3E7C]">
                  Nobel Convention for IT Training & Studies (NCITS)
                </p>
                <p className="mt-0.5 text-[10px] text-[#334E68]">
                  ISO 9001:2015 Certified · NASSCOM / IT-ITeS SSC & Skill India Partner
                </p>
                <div className="my-3 border-y border-[#C7E6F5] py-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#1579E6]">
                    Certificate of Merit
                  </p>
                  <p className="mt-1 text-lg font-bold text-[#0A1F44]">Vishal Mehra</p>
                  <p className="mt-0.5 text-xs text-[#334E68]">
                    Full Stack Development · 1 Year Program
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-semibold text-[#0D3E7C]">
                  <span className="rounded border border-[#C7E6F5] bg-white px-2 py-0.5">Grade A</span>
                  <span className="rounded border border-[#C7E6F5] bg-white px-2 py-0.5">
                    ID: CERT1782800501
                  </span>
                  <span className="rounded border border-[#C7E6F5] bg-white px-2 py-0.5">
                    Issued: 15/06/2026
                  </span>
                </div>
              </div>

              <h4 className="text-lg font-bold text-[#0A1F44]">
                Certificate of Merit — Full Stack Development
              </h4>
              <p className="mt-1 text-sm text-[#0D3E7C]">
                NCITS · Global Sai Education (GSE) · 1 Year
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-[#E6F9F7] px-2.5 py-1 text-xs font-semibold text-[#007E7A]">
                  Grade A · Issued Jun 2026
                </span>
                <span className="rounded-md border border-[#C7E6F5] bg-white px-2.5 py-1 text-xs font-medium text-[#334E68]">
                  CERT1782800501
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#EAF6FF] pt-4">
              <button
                type="button"
                onClick={() => setActiveModal('certificate')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1579E6] hover:text-[#0D3E7C]"
              >
                <FileText className="h-4 w-4" />
                Inspect Certificate
              </button>
              <a
                href="https://www.ncits.co.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D3E7C] hover:text-[#1579E6]"
              >
                Verify on ncits.co.in
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-[#C7E6F5] bg-white p-6 shadow-sm transition-colors hover:border-[#00B3A6]">
            <div>
              <div className="mb-5 rounded-lg border border-[#C7E6F5] bg-[#F4FAFF] p-5">
                <div className="mb-3 flex items-center justify-between border-b border-[#C7E6F5] pb-2">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0A1F44]">
                      Statement of Marks
                    </p>
                    <p className="text-[11px] text-[#334E68]">01/06/2025 – 31/05/2026</p>
                  </div>
                  <span className="rounded-lg bg-[#00B3A6] px-2.5 py-1 text-xs font-bold text-white">
                    332 / 400 · 83%
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
                  {MARKSHEET_MODULES.slice(0, 6).map((m) => (
                    <div key={m.subject} className="flex items-center justify-between">
                      <span className="text-[#334E68]">{m.subject}</span>
                      <span className="font-semibold text-[#0A1F44]">
                        {m.obtained}/{m.total}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="mt-2.5 text-[11px] font-medium text-[#1579E6]">
                  + GitHub (41/50) & Assessment & Project (42/50)
                </p>
              </div>

              <h4 className="text-lg font-bold text-[#0A1F44]">
                Statement of Marks — Full Stack Development
              </h4>
              <p className="mt-1 text-sm text-[#0D3E7C]">NCITS · Jun 2025 – May 2026 · Grade A</p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Express.js', 'GitHub'].map(
                  (mod) => (
                    <span
                      key={mod}
                      className="rounded-md bg-[#EAF6FF] px-2 py-0.5 text-xs font-medium text-[#0D3E7C]"
                    >
                      {mod}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#EAF6FF] pt-4">
              <button
                type="button"
                onClick={() => setActiveModal('marksheet')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1579E6] hover:text-[#0D3E7C]"
              >
                <BookOpen className="h-4 w-4" />
                View Full Marks Breakdown
              </button>
              <span className="text-xs font-semibold text-[#007E7A]">Grade A (83%)</span>
            </div>
          </div>
        </div>
      </div>

      {activeModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1F44]/50 p-4 backdrop-blur-sm"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#C7E6F5] bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#EAF6FF] pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#008F85]">
                  Nobel Convention for IT Training & Studies (NCITS)
                </p>
                <h3 className="mt-1 text-xl font-bold text-[#0A1F44]">
                  {activeModal === 'certificate' ? 'Certificate of Merit' : 'Statement of Marks'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="rounded-lg border border-[#C7E6F5] p-1.5 text-[#0D3E7C] hover:bg-[#EAF6FF]"
                aria-label="Close credential modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {activeModal === 'certificate' ? (
              <div className="mt-5 space-y-4">
                <div className="rounded-xl border-2 border-[#C7E6F5] bg-[#F4FAFF] p-6 text-center">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#0D3E7C]">
                    Certificate of Merit
                  </p>
                  <p className="mt-2 text-xs text-[#334E68]">Awarded to</p>
                  <p className="mt-1 text-2xl font-extrabold text-[#0A1F44]">Vishal Mehra</p>
                  <p className="mt-2 text-sm text-[#334E68]">
                    on successful completion of{' '}
                    <strong className="text-[#0A1F44]">Full Stack Development</strong> (1 Year
                    Program) by securing{' '}
                    <strong className="text-[#008F85]">Grade 'A'</strong> at{' '}
                    <strong className="text-[#0A1F44]">Global Sai Education (GSE)</strong>.
                  </p>
                  <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[#C7E6F5] pt-4 text-left text-xs">
                    <div>
                      <span className="block text-[#334E68]">Student ID</span>
                      <span className="font-bold text-[#0A1F44]">CERT1782800501</span>
                    </div>
                    <div>
                      <span className="block text-[#334E68]">Date of Issue</span>
                      <span className="font-bold text-[#0A1F44]">15/06/2026</span>
                    </div>
                    <div>
                      <span className="block text-[#334E68]">Affiliation</span>
                      <span className="font-bold text-[#0A1F44]">
                        NASSCOM / IT-ITeS SSC · Skill India
                      </span>
                    </div>
                    <div>
                      <span className="block text-[#334E68]">Quality Standard</span>
                      <span className="font-bold text-[#0A1F44]">ISO 9001:2015 Certified</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <a
                    href="https://www.ncits.co.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#1579E6] to-[#00B3A6] px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
                  >
                    Verify on ncits.co.in
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveModal('marksheet')}
                    className="text-xs font-semibold text-[#0D3E7C] hover:text-[#1579E6]"
                  >
                    Switch to Statement of Marks →
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                <div className="grid grid-cols-2 gap-3 rounded-xl border border-[#C7E6F5] bg-[#F4FAFF] p-4 text-xs sm:grid-cols-3">
                  <div>
                    <span className="block text-[#334E68]">Course</span>
                    <span className="font-bold text-[#0A1F44]">Full Stack Development</span>
                  </div>
                  <div>
                    <span className="block text-[#334E68]">Period</span>
                    <span className="font-bold text-[#0A1F44]">01/06/2025 – 31/05/2026</span>
                  </div>
                  <div>
                    <span className="block text-[#334E68]">Enrollment No</span>
                    <span className="font-bold text-[#0A1F44]">CERT1782800501</span>
                  </div>
                </div>

                <div className="overflow-hidden rounded-xl border border-[#C7E6F5]">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#EAF6FF] text-xs font-semibold uppercase text-[#0D3E7C]">
                      <tr>
                        <th className="px-4 py-2.5">Module</th>
                        <th className="px-4 py-2.5 text-right">Total</th>
                        <th className="px-4 py-2.5 text-right">Obtained</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EAF6FF] bg-white">
                      {MARKSHEET_MODULES.map((row) => (
                        <tr key={row.subject}>
                          <td className="px-4 py-2 font-medium text-[#0A1F44]">{row.subject}</td>
                          <td className="px-4 py-2 text-right text-[#334E68]">{row.total}</td>
                          <td className="px-4 py-2 text-right font-semibold text-[#0D3E7C]">
                            {row.obtained}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot className="border-t border-[#C7E6F5] bg-[#F4FAFF] font-bold text-[#0A1F44]">
                      <tr>
                        <td className="px-4 py-2.5">Grand Total (Grade A · 83%)</td>
                        <td className="px-4 py-2.5 text-right">400</td>
                        <td className="px-4 py-2.5 text-right text-[#008F85]">332</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>

                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setActiveModal('certificate')}
                    className="text-xs font-semibold text-[#0D3E7C] hover:text-[#1579E6]"
                  >
                    ← Switch to Certificate of Merit
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="rounded-lg bg-[#1579E6] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0D3E7C]"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}