import React, { useRef, useEffect } from "react";

export const TabsBar = ({ sheets, activeId, onSelect }) => {
  const refs = useRef({});

  useEffect(() => {
    const el = refs.current[activeId];
    if (el && el.scrollIntoView) {
      el.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }
  }, [activeId]);

  return (
    <div
      data-testid="tabs-bar"
      className="bg-white border-b border-gray-200 sticky top-[60px] z-20"
    >
      <div className="px-8">
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar -mb-px">
          {sheets.map((s, i) => {
            const active = s.id === activeId;
            return (
              <button
                key={s.id}
                ref={(el) => (refs.current[s.id] = el)}
                onClick={() => onSelect(s.id)}
                data-testid={`tab-${s.id}`}
                className={`group relative whitespace-nowrap px-4 py-3.5 text-[13px] font-medium transition-colors border-b-2 ${
                  active
                    ? "border-[#002FA7] text-gray-900"
                    : "border-transparent text-gray-500 hover:text-gray-900"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <span
                    className={`font-mono text-[10px] tabular-nums ${
                      active ? "text-[#002FA7]" : "text-gray-400 group-hover:text-gray-600"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {s.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
