import React from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  onDark?: boolean;
  className?: string;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  align = 'left',
  onDark = false,
  className = '',
}) => {
  const isCenter = align === 'center';

  return (
    <div
      className={`${isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}
    >
      {eyebrow && (
        <span className={onDark ? 'eyebrow-on-dark' : 'eyebrow'}>
          <span
            aria-hidden="true"
            className={`h-px w-6 ${onDark ? 'bg-brand-300/70' : 'bg-brand-300'}`}
          />
          {eyebrow}
        </span>
      )}
      <h2
        className={`title-lg mt-4 ${onDark ? '!text-white' : ''} ${isCenter ? 'mx-auto' : ''}`}
      >
        {title}
      </h2>
      {description && (
        <p className={`lead mt-4 ${onDark ? '!text-brand-100/85' : ''}`}>{description}</p>
      )}
    </div>
  );
};

export default SectionHeading;
