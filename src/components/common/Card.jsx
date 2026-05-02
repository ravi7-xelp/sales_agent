import { T } from '../../utils/theme';

/**
 * Card component with optional accent color and glow effect
 * @param {object} props
 * @param {React.ReactNode} props.children - Card content
 * @param {string} props.accent - Accent color (hex)
 * @param {boolean} props.glow - Enable glow animation
 * @param {object} props.style - Additional inline styles
 */
export function Card({children, accent, glow, style = {}}) {
  return (
    <div style={{
      background: T.panel,
      border: `1px solid ${accent ? accent + "40" : T.border}`,
      borderRadius: 16,
      padding: 24,
      position: "relative",
      overflow: "hidden",
      animation: glow ? "glowPulse 3s ease infinite" : undefined,
      ...style,
    }}>
      {accent && (
        <div style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: `radial-gradient(ellipse at top left, ${accent}12 0%, transparent 60%)`
        }} />
      )}
      <div style={{position: "relative"}}>{children}</div>
    </div>
  );
}
