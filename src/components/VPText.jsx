import VariableProximity from "./VariableProximity";

export default function VPText({
  as: Tag = "p",
  children,
  containerRef,
  className = "",
  radius = 110,
  falloff = "linear",
  fromFontVariationSettings = "'wght' 350, 'opsz' 10",
  toFontVariationSettings = "'wght' 1000, 'opsz' 48",
}) {
  // Only works on plain text
  const label =
    typeof children === "string" || typeof children === "number"
      ? String(children)
      : "";

  // If not plain text, render normal element (no effect)
  if (!label) return <Tag className={className}>{children}</Tag>;

  return (
    <Tag className={className}>
      <VariableProximity
        label={label}
        className="variable-proximity"
        fromFontVariationSettings={fromFontVariationSettings}
        toFontVariationSettings={toFontVariationSettings}
        containerRef={containerRef}
        radius={radius}
        falloff={falloff}
      />
    </Tag>
  );
}
