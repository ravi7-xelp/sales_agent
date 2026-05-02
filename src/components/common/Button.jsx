import { T } from '../../utils/theme';

/**
 * Button component with multiple variants and states
 * @param {object} props
 * @param {React.ReactNode} props.children - Button content
 * @param {function} props.onClick - Click handler
 * @param {string} props.variant - Button style: "primary", "fire", "ghost", "subtle"
 * @param {string} props.size - Button size: "sm", "md", "lg"
 * @param {boolean} props.loading - Show loading spinner
 * @param {boolean} props.disabled - Disable button
 * @param {boolean} props.full - Full width button
 * @param {object} props.style - Additional inline styles
 */
export function Btn({
  children,
  onClick,
  variant = "ghost",
  size = "md",
  loading = false,
  disabled = false,
  full = false,
  style = {}
}) {
  const variants = {
    primary: {
      background: `linear-gradient(135deg, ${T.accent}, ${T.accentHi})`,
      border: "none",
      color: "#fff"
    },
    fire: {
      background: `linear-gradient(135deg, ${T.fire}, #fb923c)`,
      border: "none",
      color: "#fff"
    },
    ghost: {
      background: "transparent",
      border: `1px solid ${T.border}`,
      color: T.text
    },
    subtle: {
      background: T.surface,
      border: `1px solid ${T.border}`,
      color: T.text
    },
  };

  const sizes = {
    sm: { padding: "8px 14px", fontSize: 12 },
    md: { padding: "11px 20px", fontSize: 13 },
    lg: { padding: "14px 28px", fontSize: 15 },
  };

  return (
    <button
      onClick={!disabled && !loading ? onClick : undefined}
      style={{
        ...variants[variant],
        ...sizes[size],
        borderRadius: 10,
        cursor: disabled || loading ? "not-allowed" : "pointer",
        fontWeight: 600,
        display: "inline-flex",
        alignItems: "center",
        gap: 7,
        fontFamily: "inherit",
        opacity: disabled ? 0.5 : 1,
        width: full ? "100%" : undefined,
        justifyContent: full ? "center" : undefined,
        ...style,
      }}
    >
      {loading && (
        <span style={{
          animation: "spin 1s linear infinite",
          display: "inline-block",
          fontSize: 14
        }}>
          ⟳
        </span>
      )}
      {children}
    </button>
  );
}
