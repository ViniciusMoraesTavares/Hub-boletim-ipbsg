import React from 'react';

interface PastoralReaderProps {
  title: string;
  author: string;
  paragraphs: string[];
  /** Oculta o cabeçalho quando o título já é apresentado pela página. */
  hideHeader?: boolean;
  className?: string;
}

/**
 * Bloco de leitura editorial da pastoral.
 * Preserva integralmente o texto original — apenas melhora a tipografia.
 */
const PastoralReader: React.FC<PastoralReaderProps> = ({
  title,
  author,
  paragraphs,
  hideHeader = false,
  className = '',
}) => {
  return (
    <div className={className}>
      {!hideHeader && (
        <header className="text-center">
          <h2 className="title-lg">{title}</h2>
          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.22em] text-brand-500">
            {author}
          </p>
        </header>
      )}

      <div className={`prose-pastoral ${hideHeader ? '' : 'mt-10'}`}>
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      {!hideHeader && (
        <p className="mt-10 text-center text-sm font-medium uppercase tracking-[0.2em] text-slate-400">
          {author}
        </p>
      )}
    </div>
  );
};

export default PastoralReader;
