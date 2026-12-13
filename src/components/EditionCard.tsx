import React from 'react';
import { FileText, ArrowUpRight } from 'lucide-react';
import type { Bulletin } from '../types';

interface EditionCardProps {
  bulletin: Bulletin;
  /** Exibe o selo de "edição atual". */
  current?: boolean;
  className?: string;
}

const EditionCard: React.FC<EditionCardProps> = ({ bulletin, current = false, className = '' }) => {
  return (
    <article className={`card-interactive group flex flex-col overflow-hidden ${className}`}>
      <div className="flex items-start justify-between gap-4 p-6 pb-0">
        <span className="font-display text-4xl font-semibold leading-none text-brand-600 transition-colors duration-300 group-hover:text-brand-800">
          {bulletin.version}
        </span>
        {current ? (
          <span className="chip border-brand-600 bg-brand-700 !text-white">Atual</span>
        ) : (
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
            <FileText size={18} aria-hidden="true" />
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold leading-snug text-brand-900">{bulletin.title}</h3>
        <p className="mt-1 text-sm text-slate-500">{bulletin.date}</p>

        <div className="mt-6 flex-1" />

        <a
          href={bulletin.pdf}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-secondary w-full"
        >
          Abrir PDF
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
};

export default EditionCard;
