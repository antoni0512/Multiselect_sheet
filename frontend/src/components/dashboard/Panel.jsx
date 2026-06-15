import React from "react";

export const Panel = ({ title, subtitle, actions, children, className = "", testid }) => {
  return (
    <div
      data-testid={testid}
      className={`bg-white border border-gray-200 rounded-sm ${className}`}
    >
      {(title || actions) && (
        <div className="flex items-start justify-between px-6 py-4 border-b border-gray-100">
          <div>
            {title && (
              <h3 className="font-heading font-bold text-[15px] tracking-tight text-gray-900">
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>
            )}
          </div>
          {actions && <div>{actions}</div>}
        </div>
      )}
      <div className="p-6">{children}</div>
    </div>
  );
};
