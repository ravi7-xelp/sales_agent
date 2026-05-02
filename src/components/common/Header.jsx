import { T } from '../../utils/theme';

/**
 * Section header component with icon, title, and subtitle
 * @param {object} props
 * @param {string} props.icon - Icon emoji
 * @param {string} props.title - Header title
 * @param {string} props.sub - Subtitle text
 * @param {string} props.accent - Accent color (hex)
 */
export function H({icon, title, sub, accent = T.accent}) {
  return (
    <div style={{marginBottom: 24}}>
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        marginBottom: 6
      }}>
        <div style={{
          width: 40,
          height: 40,
          borderRadius: 12,
          background: accent + "20",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 20,
          border: `1px solid ${accent}30`
        }}>
          {icon}
        </div>
        <div style={{
          fontSize: 20,
          fontWeight: 800,
          color: T.white,
          fontFamily: "'Syne', sans-serif"
        }}>
          {title}
        </div>
      </div>
      {sub && (
        <div style={{
          fontSize: 13,
          color: T.muted,
          paddingLeft: 52
        }}>
          {sub}
        </div>
      )}
    </div>
  );
}
