interface SectionLabelProps {
  label: string;
}

export function SectionLabel({ label }: SectionLabelProps) {
  return (
    <div className="section-label">
      <span>{label}</span>
      <span className="section-label__line" aria-hidden="true" />
    </div>
  );
}
