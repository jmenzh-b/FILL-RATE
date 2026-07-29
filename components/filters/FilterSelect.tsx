"use client";

interface FilterSelectProps {
  label: string;

  value: string | null;

  options: string[];

  placeholder: string;

  onChange: (
    value: string | null
  ) => void;
}


export default function FilterSelect({
  label,
  value,
  options,
  placeholder,
  onChange,
}: FilterSelectProps) {

  return (
    <div className="flex flex-col gap-2">

      <label className="text-sm text-neutral-400">
        {label}
      </label>


      <select
        value={value ?? ""}
        onChange={(e) =>
          onChange(
            e.target.value || null
          )
        }
        className="
          rounded-xl
          border
          border-neutral-700
          bg-neutral-950
          px-3
          py-2
          text-white
          outline-none
          transition
          focus:border-blue-500
        "
      >

        <option value="">
          {placeholder}
        </option>


        {options.map((option) => (
          <option
            key={option}
            value={option}
          >
            {option}
          </option>
        ))}


      </select>

    </div>
  );
}