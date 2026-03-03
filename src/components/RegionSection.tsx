interface RegionSectionProps {
  label: string;
  name: string;
  size?: "large" | "medium" | "small";
}

const sizeClasses = {
  large: "text-7xl",
  medium: "text-6xl",
  small: "text-5xl",
};

export function RegionSection({
  label,
  name,
  size = "large",
}: RegionSectionProps) {
  return (
    <section>
      <div className="mb-3">
        <span className="text-xs font-medium text-blue-500 uppercase tracking-wider">
          {label}
        </span>
      </div>
      <h2 className={`${sizeClasses[size]} font-bold text-gray-900`}>{name}</h2>
    </section>
  );
}
