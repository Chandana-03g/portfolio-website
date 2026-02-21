import React from "react";

const Button = ({ 
  children, 
  href, 
  download, 
  onClick, 
  className = "",
  icon 
}) => {
  const baseClasses = `
    w-full sm:w-auto
    px-7 py-3 rounded-full 
    flex items-center justify-center gap-2
    font-medium
    transition-all duration-300
    bg-[var(--btn-bg)]
    text-[var(--btn-text)]
    border border-[var(--btn-border)]
    hover:shadow-[var(--btn-glow)]
    hover:-translate-y-1
  `;

  const content = (
    <>
      {children}
      {icon && <span className="text-xl">{icon}</span>}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        download={download}
        className={`${baseClasses} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${className}`}
    >
      {content}
    </button>
  );
};

export default Button;
