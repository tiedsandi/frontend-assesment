import { IoChevronDown } from "react-icons/io5";
import type { IconType } from "react-icons";

interface FilterSelectProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: Array<{ id: number; name: string }>;
  icon: IconType;
  disabled?: boolean;
  placeholder?: string;
}

export function FilterSelect({
  label,
  name,
  value,
  onChange,
  options,
  icon: Icon,
  disabled = false,
  placeholder,
}: FilterSelectProps) {
  return (
    <div>
      <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
        {label}
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
          <Icon className="w-4 h-4 text-gray-400" />
        </div>
        <select
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
          className="w-full pl-10 pr-10 py-2.5 bg-white border border-gray-300 rounded-lg text-sm text-gray-900 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 disabled:bg-gray-50 disabled:text-gray-400"
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((option) => (
            <option key={option.id} value={option.id}>
              {option.name}
            </option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
          <IoChevronDown className="w-4 h-4 text-gray-400" />
        </div>
      </div>
    </div>
  );
}
