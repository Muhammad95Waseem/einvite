"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Upload } from "lucide-react";
import { processImageFile } from "@/lib/image-utils";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-ui text-[11px] font-medium uppercase tracking-wide text-chrome-500">
        {label}
      </span>
      {children}
    </label>
  );
}

const inputClasses =
  "w-full rounded-lg border border-chrome-200 bg-white px-3 py-2 font-body text-sm text-ink placeholder:text-chrome-300 focus:border-rosewood focus:outline-none focus:ring-1 focus:ring-rosewood";

export function TextField({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <Field label={label}>
      <input
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={inputClasses}
      />
    </Field>
  );
}

export function TextAreaField({
  label,
  value,
  onChange,
  placeholder,
  rows = 4,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <Field label={label}>
      <textarea
        value={value}
        placeholder={placeholder}
        rows={rows}
        onChange={(e) => onChange(e.target.value)}
        className={`${inputClasses} resize-none`}
      />
    </Field>
  );
}

export function SelectField<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: Array<{ value: T; label: string }>;
  onChange: (value: T) => void;
}) {
  return (
    <Field label={label}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className={`${inputClasses} appearance-none bg-white`}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </Field>
  );
}

export function ImageUploadField({
  label,
  value,
  onChange,
  maxDimension = 320,
  quality = 0.5,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  maxDimension?: number;
  quality?: number;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const tempUrlRef = useRef<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Revoke any in-flight temporary preview URL if the field unmounts mid-upload.
  useEffect(() => {
    return () => {
      if (tempUrlRef.current) URL.revokeObjectURL(tempUrlRef.current);
    };
  }, []);

  const handleFile = async (file: File | undefined | null) => {
    if (!file) return;
    setError(null);

    if (tempUrlRef.current) URL.revokeObjectURL(tempUrlRef.current);
    const tempUrl = URL.createObjectURL(file);
    tempUrlRef.current = tempUrl;
    onChange(tempUrl); // instant preview while compression runs
    setIsProcessing(true);

    try {
      const { dataUrl } = await processImageFile(file, maxDimension, quality);
      onChange(dataUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't process that image.");
      onChange("");
    } finally {
      if (tempUrlRef.current) {
        URL.revokeObjectURL(tempUrlRef.current);
        tempUrlRef.current = null;
      }
      setIsProcessing(false);
    }
  };

  return (
    <Field label={label}>
      {value ? (
        <div className="relative overflow-hidden rounded-lg border border-chrome-200 bg-chrome-100">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={value} alt="" className="h-32 w-full object-cover" />
          {isProcessing ? (
            <div className="absolute inset-0 flex items-center justify-center bg-ink/40">
              <span className="font-ui text-[11px] uppercase tracking-widest text-white">
                Processing…
              </span>
            </div>
          ) : null}
          <div className="flex gap-2 border-t border-chrome-200 bg-white p-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="flex-1 rounded-md border border-chrome-200 py-1.5 font-ui text-[11px] font-medium uppercase tracking-wide text-ink transition-colors hover:border-rosewood hover:text-rosewood"
            >
              Replace
            </button>
            <button
              type="button"
              onClick={() => {
                onChange("");
                setError(null);
              }}
              className="flex-1 rounded-md border border-chrome-200 py-1.5 font-ui text-[11px] font-medium uppercase tracking-wide text-chrome-700 transition-colors hover:border-rosewood hover:text-rosewood"
            >
              Remove
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            handleFile(e.dataTransfer.files?.[0]);
          }}
          className={`flex w-full flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed py-6 text-center transition-colors ${
            isDragging ? "border-rosewood bg-rosewood-50" : "border-chrome-300 hover:border-rosewood"
          }`}
        >
          <Upload className="h-5 w-5 text-chrome-500" strokeWidth={1.5} />
          <span className="font-ui text-xs font-medium text-ink">Upload Photo</span>
          <span className="font-body text-[11px] text-chrome-500">Drag &amp; drop or browse</span>
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />

      {error ? <p className="mt-1.5 font-body text-[11px] text-rosewood">{error}</p> : null}
    </Field>
  );
}

export function DateTimeLocalField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  // <input type="datetime-local"> wants "YYYY-MM-DDTHH:mm" with no seconds/zone.
  const normalized = value.length >= 16 ? value.slice(0, 16) : value;

  return (
    <Field label={label}>
      <input
        type="datetime-local"
        value={normalized}
        onChange={(e) => onChange(e.target.value)}
        className={inputClasses}
      />
    </Field>
  );
}

export function ToggleField({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex items-center justify-between gap-3 rounded-lg border border-chrome-200 px-3 py-2.5">
      <span className="font-ui text-[11px] font-medium uppercase tracking-wide text-chrome-500">
        {label}
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-5 w-9 flex-shrink-0 rounded-full transition-colors ${
          checked ? "bg-rosewood" : "bg-chrome-300"
        }`}
      >
        <span
          className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-transform ${
            checked ? "translate-x-4" : "translate-x-0.5"
          }`}
        />
      </button>
    </label>
  );
}
