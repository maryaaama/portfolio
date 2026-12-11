import React from 'react';
import { useTranslation } from 'next-i18next';
import {
  GlobeAltIcon,
  PaintBrushIcon,
  CodeBracketSquareIcon,
  RocketLaunchIcon,
} from '@heroicons/react/24/outline';

const services = [
  { title: "WordPress_Site_Installation", description: "Install_WordPress_Description", Icon: GlobeAltIcon },
  { title: "Professional_WordPress_Design", description: "Custom_WordPress_Description", Icon: PaintBrushIcon },
  { title: "UI_Implementation", description: "UI_Coding_Description", Icon: CodeBracketSquareIcon },
  { title: "Frontend_Development", description: "Frontend_Development_Description", Icon: RocketLaunchIcon },
];

function Services() {
  const { t } = useTranslation("common");

  return (
    <section id="services" className="section bg-surface-container-low">
      <div className="container-page">
        <div className="reveal max-w-2xl">
          <span className="section-eyebrow">{t("services_eyebrow")}</span>
          <h2 className="section-title">{t("My Servises")}</h2>
          <p className="section-subtitle">{t("services_subtitle")}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {services.map(({ title, description, Icon }) => (
            <div
              key={title}
              className="reveal group relative overflow-hidden rounded-xl bg-surface p-7 shadow-elev-1 transition-all duration-300 ease-emphasized hover:-translate-y-1 hover:shadow-elev-3"
            >
              <span className="pointer-events-none absolute -end-10 -top-10 h-32 w-32 rounded-full bg-primary-container/60 transition-transform duration-500 group-hover:scale-125" />
              <div className="relative flex h-14 w-14 items-center justify-center rounded-lg bg-tertiary-container text-on-tertiary-container">
                <Icon className="h-7 w-7" />
              </div>
              <h3 className="relative mt-5 text-lg font-bold text-on-surface">{t(title)}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-on-surface-variant">{t(description)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
