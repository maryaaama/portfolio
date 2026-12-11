import React, { useEffect, useState } from 'react';
import { useRouter } from "next/router";
import Head from "next/head";
import Image from "next/image";
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import {
  ArrowDownTrayIcon,
  ArrowRightIcon,
  BriefcaseIcon,
  AcademicCapIcon,
  CheckBadgeIcon,
  EnvelopeIcon,
  SparklesIcon,
  CodeBracketIcon,
  CommandLineIcon,
  CpuChipIcon,
  WrenchScrewdriverIcon,
  ChatBubbleLeftRightIcon,
} from '@heroicons/react/24/outline';
import db from '/data/db.js';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import Services from '../components/services';
import Project from "../components/project";
import { socialLinks } from '../components/SocialIcons';

export async function getStaticProps({ locale }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ['common'])),
    },
  };
}

const EMAIL = 'maryamalipour1901@gmail.com';
const INITIAL_PROJECTS = 6;

const skillGroups = [
  { key: 'skills_frontend', Icon: CodeBracketIcon, items: ['React', 'Next.js', 'JavaScript (ES6+)', 'TypeScript', 'Tailwind CSS', 'Bootstrap', 'Responsive UI'] },
  { key: 'skills_wordpress', Icon: CommandLineIcon, items: ['Custom plugins', 'PHP themes', 'WooCommerce', 'Elementor', 'Headless WordPress'] },
  { key: 'skills_backend', Icon: CpuChipIcon, items: ['Next.js API routes', 'REST', 'GraphQL', 'SQL', 'MongoDB', 'n8n automation'] },
  { key: 'skills_tools', Icon: WrenchScrewdriverIcon, items: ['Git & GitHub', 'Figma', 'Vercel', 'Docker', 'Trello'] },
];

const experience = [
  { title: 'Front End & WordPress Developer', org: 'FasaGostar Tehran', date: '2025 now', current: true },
  { title: 'zamalaser and ...', org: 'Freelance', date: '2024 2025' },
  { title: 'Front End Developer', org: 'Karjoo.plus', date: '2022 2024' },
  { title: 'WordPress website', org: 'Personal business', date: '2018 2022' },
];

const education = [
  { title: 'Software Engineering, North University' },
  { title: 'Freecodecamp Front End Development', href: 'https://www.freecodecamp.org/certification/fcc7f968b53-fdcb-4867-8250-f6686f422f81/front-end-development-libraries' },
  { title: 'Sabzlearn JavaScript' },
  { title: 'Sabzlearn ReactJS' },
];

// Adds .is-visible to .reveal elements when they scroll into view.
function useReveal(deps = []) {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.is-visible)');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export default function Home() {
  const { locale } = useRouter();
  const { t } = useTranslation("common");
  const [activeTab, setActiveTab] = useState("experience");
  const [showAll, setShowAll] = useState(false);
  const visibleProjects = showAll ? db.projects : db.projects.slice(0, INITIAL_PROJECTS);
  const cvHref = locale === 'fa' ? '/Maryam-Alipour-Resume-FA.pdf' : '/Maryam-Alipour-CV.pdf';

  useReveal([showAll, activeTab, locale]);

  const stats = [
    { value: '7+', label: t('stat_years_wp') },
    { value: '3+', label: t('stat_years_react') },
    { value: `${db.projects.length}+`, label: t('stat_projects') },
    { value: '1', label: t('stat_plugin') },
  ];

  return (
    <>
      <Head>
        <title>Maryam Alipour | Front-End & WordPress Developer</title>
        <meta
          name="description"
          content="Maryam Alipour – Front-End & WordPress developer building fast, modern websites and web apps with Next.js, React and WordPress. Available for freelance and remote projects."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Maryam Alipour | Front-End & WordPress Developer" />
        <meta property="og:description" content="Fast, modern websites and web apps with Next.js, React and WordPress." />
        <meta property="og:image" content="/img/freeback.png" />
      </Head>

      <SiteHeader />

      <main id="top">
        {/* ============================ HERO ============================ */}
        <section className="relative overflow-hidden pt-[72px]">
          <div className="bg-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
          <div className="pointer-events-none absolute -top-40 end-[-10%] h-[520px] w-[520px] rounded-full bg-primary/20 blur-[120px]" />
          <div className="pointer-events-none absolute bottom-[12%] start-[-12%] h-[380px] w-[380px] rounded-full bg-tertiary/15 blur-[110px]" />

          <div className="container-page relative grid items-center gap-14 py-16 lg:grid-cols-[1.15fr_.85fr] lg:py-24">
            <div className="reveal">
              <span className="inline-flex items-center gap-2 rounded-full border border-outline-variant bg-surface-container-low px-4 py-1.5 text-xs font-semibold text-on-surface-variant">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </span>
                {t('hero_badge')}
              </span>

              <p className="mt-6 text-lg font-medium text-on-surface-variant">{t('hero_hello')}</p>
              <h1 className="mt-1 text-5xl font-extrabold leading-[1.05] tracking-tight text-on-surface sm:text-6xl lg:text-7xl">
                {t('Maryam Alipour')}
              </h1>
              <p className="mt-4 bg-gradient-to-r from-primary via-primary to-[#ee9324] bg-clip-text text-2xl font-bold text-transparent sm:text-3xl rtl:bg-gradient-to-l">
                {t('Front End & WordPress Developer')}
              </p>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-on-surface-variant sm:text-lg">
                {t('hero_tagline')}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#Projects" className="btn btn-filled h-12 px-7 text-[15px]">
                  {t('cta_projects')}
                  <ArrowRightIcon className="h-4 w-4 rtl:-scale-x-100" />
                </a>
                <a href={cvHref} target="_blank" rel="noopener noreferrer" className="btn btn-outlined h-12 px-7 text-[15px]">
                  <ArrowDownTrayIcon className="h-4 w-4" />
                  {t('Download CV')}
                </a>
              </div>

              <ul className="mt-8 flex items-center gap-2">
                {socialLinks.map(({ name, href, Icon }) => (
                  <li key={name}>
                    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={name} title={name} className="icon-btn h-11 w-11">
                      <Icon className="h-5 w-5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* portrait */}
            <div className="reveal relative mx-auto w-full max-w-[420px]">
              <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[40px] bg-gradient-to-br from-primary to-tertiary opacity-90 rtl:-translate-x-4" />
              <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-b from-primary-container to-surface-container-high shadow-elev-3">
                <Image
                  src="/img/freeback.png"
                  alt={t('Maryam Alipour')}
                  width={548}
                  height={600}
                  priority
                  sizes="(max-width: 1024px) 90vw, 420px"
                  className="h-auto w-full"
                />
              </div>

              <div className="absolute -start-4 bottom-10 flex items-center gap-3 rounded-lg bg-surface-container-lowest/95 px-4 py-3 shadow-elev-3 backdrop-blur sm:-start-10">
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-tertiary-container text-on-tertiary-container">
                  <CheckBadgeIcon className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-sm font-bold text-on-surface">ReserveYar</p>
                  <p className="text-xs text-on-surface-variant">{t('badge_plugin')}</p>
                </div>
              </div>

              <div className="absolute -end-3 top-10 flex items-center gap-2 rounded-full bg-surface-container-lowest/95 px-4 py-2 text-xs font-bold text-on-surface shadow-elev-3 backdrop-blur sm:-end-8" dir="ltr">
                <SparklesIcon className="h-4 w-4 text-primary" />
                Next.js · WordPress
              </div>
            </div>
          </div>

          {/* stats */}
          <div className="container-page relative pb-16">
            <dl className="reveal grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-outline-variant bg-outline-variant sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse bg-surface-container-low px-3 py-6 text-center sm:py-7">
                  <dt className="mt-1 text-xs text-on-surface-variant sm:text-sm">{s.label}</dt>
                  <dd className="text-3xl font-extrabold text-primary sm:text-4xl" dir="ltr">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ============================ ABOUT ============================ */}
        <section id="about" className="section">
          <div className="container-page grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
            <div className="reveal">
              <span className="section-eyebrow">{t('about_eyebrow')}</span>
              <h2 className="section-title">{t('about_title')}</h2>
              <ul className="mt-8 space-y-4">
                {['about_point_1', 'about_point_2', 'about_point_3'].map((k) => (
                  <li key={k} className="flex gap-3">
                    <CheckBadgeIcon className="mt-0.5 h-6 w-6 shrink-0 text-tertiary" />
                    <span className="text-on-surface-variant">{t(k)}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="reveal rounded-xl bg-surface-container-low p-7 shadow-elev-1 sm:p-10">
              <p className="text-base leading-8 text-on-surface sm:text-lg sm:leading-9">{t('Intro_Long')}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#contact" className="btn btn-tonal">
                  <ChatBubbleLeftRightIcon className="h-5 w-5" />
                  {t('cta_contact')}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ============================ SERVICES ============================ */}
        <Services />

        {/* ======================= SKILLS & EXPERIENCE ======================= */}
        <section id="experience" className="section">
          <div className="container-page">
            <div className="reveal max-w-2xl">
              <span className="section-eyebrow">{t('skills_eyebrow')}</span>
              <h2 className="section-title">{t('Skills & Experience')}</h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
              {/* skills */}
              <div id="Skills" className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {skillGroups.map(({ key, Icon, items }) => (
                  <div key={key} className="reveal rounded-xl border border-outline-variant bg-surface p-5">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary-container text-on-primary-container">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="font-bold text-on-surface">{t(key)}</h3>
                    </div>
                    <ul className="mt-4 flex flex-wrap gap-1.5" dir="ltr">
                      {items.map((s) => (
                        <li key={s} className="chip chip-tonal h-7 px-2.5">{s}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* experience / education */}
              <div className="reveal rounded-xl bg-surface-container-low p-6 shadow-elev-1 sm:p-8">
                <div role="tablist" className="grid grid-cols-2 rounded-full border border-outline p-1">
                  {[
                    { id: 'experience', label: t('Experience'), Icon: BriefcaseIcon },
                    { id: 'education', label: t('Education'), Icon: AcademicCapIcon },
                  ].map(({ id, label, Icon }) => (
                    <button
                      key={id}
                      role="tab"
                      aria-selected={activeTab === id}
                      onClick={() => setActiveTab(id)}
                      className={`flex h-10 items-center justify-center gap-2 rounded-full text-sm font-semibold transition-colors duration-200 ${
                        activeTab === id
                          ? 'bg-primary text-on-primary shadow-elev-1'
                          : 'text-on-surface-variant hover:bg-on-surface/[.08]'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {label.trim()}
                    </button>
                  ))}
                </div>

                {activeTab === 'experience' ? (
                  <ol className="relative mt-8 space-y-7 border-s-2 border-outline-variant ps-7">
                    {experience.map((job) => (
                      <li key={job.date} className="relative">
                        <span className={`absolute -start-[37px] top-1 flex h-4 w-4 items-center justify-center rounded-full ring-4 ring-surface-container-low ${job.current ? 'bg-tertiary' : 'bg-primary'}`} />
                        <p className="text-xs font-semibold text-primary">{t(job.date)}</p>
                        <h3 className="mt-1 text-base font-bold text-on-surface sm:text-lg">{t(job.title)}</h3>
                        <p className="mt-0.5 text-sm text-on-surface-variant">{t(job.org)}</p>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <ul className="mt-8 space-y-3">
                    {education.map((e) => (
                      <li key={e.title} className="flex items-center gap-3 rounded-lg bg-surface p-4">
                        <AcademicCapIcon className="h-5 w-5 shrink-0 text-primary" />
                        {e.href ? (
                          <a href={e.href} target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:underline">{t(e.title)}</a>
                        ) : (
                          <span className="font-medium text-on-surface">{t(e.title)}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ============================ PROJECTS ============================ */}
        <section id="Projects" className="section bg-surface-container-low">
          <div className="container-page">
            <div className="reveal flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <span className="section-eyebrow">{t('projects_eyebrow')}</span>
                <h2 className="section-title">{t('My Projects')}</h2>
                <p className="section-subtitle">{t('projects_subtitle')}</p>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {visibleProjects.map((project, i) => (
                <div key={project.id} className="reveal min-w-0">
                  <Project {...project} priority={i < 3} />
                </div>
              ))}
            </div>

            {db.projects.length > INITIAL_PROJECTS && (
              <div className="mt-12 flex justify-center">
                <button
                  onClick={() => {
                    if (showAll) document.getElementById('Projects')?.scrollIntoView({ behavior: 'smooth' });
                    setShowAll(!showAll);
                  }}
                  aria-expanded={showAll}
                  className="btn btn-outlined h-12 px-8"
                >
                  {showAll ? t('Show less') : `${t('Show more')} (${db.projects.length - INITIAL_PROJECTS})`}
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ============================ CONTACT ============================ */}
        <section id="contact" className="section">
          <div className="container-page">
            <div className="reveal relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#0f2a47] via-[#1f67a8] to-[#2b86c9] px-7 py-14 text-white shadow-elev-3 sm:px-14 sm:py-16">
              <div className="pointer-events-none absolute -end-24 -top-24 h-72 w-72 rounded-full bg-white/10" />
              <div className="pointer-events-none absolute -bottom-32 end-32 h-72 w-72 rounded-full bg-[#ee9324]/25 blur-2xl" />
              <div className="relative grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[.16em] text-[#ffcf8f] rtl:text-sm rtl:tracking-normal">{t('contact_eyebrow')}</span>
                  <h2 className="mt-3 text-3xl font-bold sm:text-4xl">{t("Let's Work Together")}</h2>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">{t('contact_subtitle')}</p>
                </div>
                <div className="flex flex-col gap-3">
                  <a href={`mailto:${EMAIL}`} className="group flex items-center gap-4 rounded-xl bg-white/10 p-4 ring-1 ring-white/20 backdrop-blur transition-colors hover:bg-white/20">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#1f67a8]">
                      <EnvelopeIcon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs text-white/70">{t('Mail me:')}</span>
                      <span className="block truncate font-semibold">{EMAIL}</span>
                    </span>
                  </a>
                  <div className="grid grid-cols-2 gap-2">
                    {socialLinks.map(({ name, href, Icon }) => (
                      <a
                        key={name}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white/10 px-4 text-sm font-semibold ring-1 ring-white/20 transition-colors hover:bg-white hover:text-[#1f67a8]"
                      >
                        <Icon className="h-4 w-4" />
                        {name}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
