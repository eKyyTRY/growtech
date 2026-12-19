import type { ReactNode } from "react";

type FieldProps = {
  label: string;
  name: string;
  defaultValue?: string | number;
  type?: string;
  required?: boolean;
  placeholder?: string;
  hint?: string;
  step?: string;
};

export function Field({
  label,
  name,
  defaultValue,
  type = "text",
  required,
  placeholder,
  hint,
  step,
}: FieldProps) {
  return (
    <div>
      <label className="admin-label" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        defaultValue={defaultValue}
        required={required}
        placeholder={placeholder}
        step={step}
        className="admin-input"
      />
      {hint && <p className="admin-help">{hint}</p>}
    </div>
  );
}

type TextareaProps = {
  label: string;
  name: string;
  defaultValue?: string;
  rows?: number;
  required?: boolean;
  placeholder?: string;
  hint?: string;
};

export function TextareaField({
  label,
  name,
  defaultValue,
  rows = 4,
  required,
  placeholder,
  hint,
}: TextareaProps) {
  return (
    <div>
      <label className="admin-label" htmlFor={name}>
        {label}
      </label>
      <textarea
        id={name}
        name={name}
        rows={rows}
        defaultValue={defaultValue}
        required={required}
        placeholder={placeholder}
        className="admin-input admin-textarea"
      />
      {hint && <p className="admin-help">{hint}</p>}
    </div>
  );
}

type SelectOption = { value: string; label: string };

type SelectProps = {
  label: string;
  name: string;
  defaultValue?: string;
  options: readonly SelectOption[] | readonly string[];
  hint?: string;
};

export function SelectField({ label, name, defaultValue, options, hint }: SelectProps) {
  const normalized = options.map((o) =>
    typeof o === "string" ? { value: o, label: o } : o
  );
  return (
    <div>
      <label className="admin-label" htmlFor={name}>
        {label}
      </label>
      <select id={name} name={name} defaultValue={defaultValue} className="admin-input">
        {normalized.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {hint && <p className="admin-help">{hint}</p>}
    </div>
  );
}

type CheckboxProps = {
  label: string;
  name: string;
  defaultChecked?: boolean;
  hint?: string;
};

export function CheckboxField({ label, name, defaultChecked, hint }: CheckboxProps) {
  return (
    <label
      htmlFor={name}
      className="flex min-h-11 cursor-pointer items-start gap-3 rounded-xl border border-line bg-soft px-4 py-3"
    >
      <input
        id={name}
        name={name}
        type="checkbox"
        defaultChecked={defaultChecked}
        className="mt-1 size-4 flex-none accent-[var(--accent)]"
      />
      <span>
        <span className="block text-[13px] font-semibold">{label}</span>
        {hint && <span className="admin-help mt-0.5 block">{hint}</span>}
      </span>
    </label>
  );
}

export function FormGrid({ children }: { children: ReactNode }) {
  return <div className="grid gap-5 md:grid-cols-2">{children}</div>;
}
