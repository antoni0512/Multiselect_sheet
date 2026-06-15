import React from "react";

export const PageHeader = ({ eyebrow, title, description, actions }) => {
  return (
    <div className="flex items-end justify-between mb-8 pb-6 border-b border-gray-200">
      <div>
        {eyebrow && (
          <div className="text-[10.5px] uppercase tracking-[0.24em] text-[#002FA7] font-semibold mb-2">
            {eyebrow}
          </div>
        )}
        <h1 className="font-heading font-bold text-[34px] leading-tight tracking-tight text-gray-900">
          {title}
        </h1>
        {description && (
          <p className="text-sm text-gray-600 mt-2 max-w-2xl">{description}</p>
        )}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
};
