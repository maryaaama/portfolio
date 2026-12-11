import React, { useState } from "react";
import Image from 'next/image';
import { useTranslation } from 'next-i18next';
import { ArrowUpRightIcon } from '@heroicons/react/24/outline';

// Project card: Material 3 elevated card with a shimmer border on hover
// (see .shimmer-card in styles/globals.css).
const Project = ({ name, href, imageSrc, description, tags = [], priority = false }) => {
  const { t } = useTranslation("common");
  const descriptionKey = typeof description === 'string' ? description : description?.key || '';
  const text = t(descriptionKey);
  const isLong = text.length > 140;
  const [showMore, setShowMore] = useState(false);
  const host = href ? href.replace(/^https?:\/\//, '').replace(/\/$/, '') : '';

  return (
    <article className="shimmer-card group flex h-full flex-col bg-surface-container-low shadow-elev-1 hover:shadow-elev-3">
      <span className="shimmer-sweep" aria-hidden="true" />

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="relative m-2 mb-0 block aspect-[16/10] overflow-hidden rounded-[22px] bg-surface-container-high"
        tabIndex={-1}
        aria-hidden="true"
      >
        <Image
          src={imageSrc}
          alt=""
          fill
          className="object-cover object-top transition-transform duration-700 ease-emphasized group-hover:scale-[1.05]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
          priority={priority}
        />
        <span className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </a>

      <div className="flex flex-1 flex-col p-5 pt-4">
        {tags.length > 0 && (
          <ul className="mb-3 flex flex-wrap gap-1.5" dir="ltr" aria-label="Technologies">
            {tags.map((tag) => (
              <li key={tag} className="rounded-full bg-primary-container/70 px-2.5 py-0.5 text-[11px] font-semibold text-on-primary-container">
                {tag}
              </li>
            ))}
          </ul>
        )}

        <h3 className="text-lg font-bold leading-snug text-on-surface" dir="auto">
          <a href={href} target="_blank" rel="noopener noreferrer" className="hover:text-primary focus:outline-none">
            {name}
          </a>
        </h3>

        <p className={`mt-2 text-sm leading-relaxed text-on-surface-variant ${!showMore && isLong ? 'line-clamp-3' : ''}`}>
          {text}
        </p>
        {isLong && (
          <button
            type="button"
            onClick={() => setShowMore(!showMore)}
            aria-expanded={showMore}
            className="mt-1 self-start rounded-full py-1 text-sm font-semibold text-primary hover:underline"
          >
            {showMore ? t("Show less") : t("Show more")}
          </button>
        )}

        <div className="min-h-5 flex-1" />
        <div className="flex items-center justify-between gap-3 border-t border-outline-variant/60 pt-4">
          <span className="truncate text-xs text-on-surface-variant" dir="ltr">{host}</span>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-tonal h-9 shrink-0 px-4"
          >
            {t("View project")}
            <ArrowUpRightIcon className="h-4 w-4 rtl:-scale-x-100" />
          </a>
        </div>
      </div>
    </article>
  );
};

export default Project;
