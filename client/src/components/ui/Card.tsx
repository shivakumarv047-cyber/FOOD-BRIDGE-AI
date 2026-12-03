import React from 'react';
import { clsx } from 'clsx';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
}

export const Card: React.FC<CardProps> = ({
  hover = false,
  className,
  children,
  ...props
}) => {
  return (
    <div
      className={clsx(
        'bg-surface-raised rounded-lg border border-charcoal-200/90 shadow-card p-5 transition-all duration-200',
        hover && 'hover:shadow-card-hover hover:border-primary-200 hover:-translate-y-0.5',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
