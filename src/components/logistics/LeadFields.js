"use client";
/* eslint-disable @next/next/no-img-element -- small static SVG icons and decorations (raster images use next/image) */

import { useState } from "react";

// Form fields for the logistics lead form: a label over a 52px warm-grey box. Required fields get
// a red asterisk. FieldSelect is a native <select> (keyboard and screen-reader friendly, no JS
// dropdown) whose text stays placeholder-grey until a value is picked.

const boxClass =
  "h-[52px] w-full rounded-[4px] border border-[#e2dfd8] bg-[#f6f5f2] px-[16px] text-[15px] leading-normal outline-none transition-colors focus:border-[#ff5b1f] focus:bg-white";

function FieldLabel({ htmlFor, label, required }) {
  return (
    <label htmlFor={htmlFor} className="text-[13px] leading-normal font-medium whitespace-nowrap text-[#3a404b]">
      {label}
      {required && <span className="text-[#ff383c]">*</span>}
    </label>
  );
}

export function FieldInput({ id, label, required, className = "", ...inputProps }) {
  return (
    <div className={`flex min-w-0 flex-col gap-[8px] ${className}`}>
      <FieldLabel htmlFor={id} label={label} required={required} />
      <input id={id} required={required} className={`${boxClass} text-[#0a0d12] placeholder:text-[#8a8f98]`} {...inputProps} />
    </div>
  );
}

export function FieldSelect({ id, label, required, placeholder, options, className = "", onChange, ...selectProps }) {
  const [filled, setFilled] = useState(false);

  return (
    <div className={`flex min-w-0 flex-col gap-[8px] ${className}`}>
      <FieldLabel htmlFor={id} label={label} required={required} />
      <div className="relative">
        <select
          id={id}
          required={required}
          defaultValue=""
          onChange={(e) => {
            setFilled(e.target.value !== "");
            onChange?.(e);
          }}
          className={`${boxClass} cursor-pointer appearance-none truncate pr-[40px] ${filled ? "text-[#0a0d12]" : "text-[#8a8f98]"}`}
          {...selectProps}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option} value={option} className="text-[#0a0d12]">
              {option}
            </option>
          ))}
        </select>
        <img
          src="/logistics/chevron-down.svg"
          alt=""
          aria-hidden="true"
          width="16"
          height="16"
          className="pointer-events-none absolute top-1/2 right-[16px] -translate-y-1/2"
        />
      </div>
    </div>
  );
}
