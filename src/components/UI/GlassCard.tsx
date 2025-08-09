import React from 'react';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  className?: string;
  children: React.ReactNode;
}

const GlassCard: React.FC<GlassCardProps> = ({ hover, className = '', children, ...rest }) => {
  return (
    <div
      className={`glass-card bg-white/10 backdrop-blur-md rounded-lg p-4 ${
        hover ? 'hover:shadow-lg hover:scale-[1.02] transition-transform duration-300' : ''
      } ${className}`}
      {...rest} // pass onClick, style, id, etc.
    >
      {children}
    </div>
  );
};

export default GlassCard;
