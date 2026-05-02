import { T } from '../../utils/theme';

/**
 * Pill/Badge component for status indicators
 * @param {object} props
 * @param {React.ReactNode} props.children - Pill content
 * @param {string} props.color - Pill color (hex)
 * @param {string} props.size - Pill size: "sm" or "md"
 */
export function Pill({children, color = T.accent, size = "sm"}) {
  return (
    <span style={{
      background: color + "20",
      color,
      border: `1px solid ${color}40`,
      borderRadius: 99,
      padding: size === "sm" ? "3px 10px" : "6px 14px",
      fontSize: size === "sm" ? 11 : 12,
      fontWeight: 600,
      letterSpacing: ".04em",
      textTransform: "uppercase",
      whiteSpace: "nowrap",
    }}>
      {children}
    </span>
  );
}
