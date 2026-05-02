import { T } from '../../utils/theme';

/**
 * Input field component (text input or textarea)
 * @param {object} props
 * @param {string} props.label - Field label
 * @param {string} props.value - Current value
 * @param {function} props.onChange - Change handler
 * @param {string} props.placeholder - Placeholder text
 * @param {string} props.type - Input type (text, number, email, etc.)
 * @param {number} props.rows - Number of rows for textarea
 */
export function Field({label, value, onChange, placeholder, type = "text", rows}) {
  const baseStyle = {
    width: "100%",
    background: T.surface,
    border: `1px solid ${T.border}`,
    borderRadius: 10,
    padding: "11px 14px",
    color: T.text,
    fontSize: 14,
    outline: "none",
    fontFamily: "inherit",
    marginTop: label ? 8 : 0
  };

  return (
    <div>
      {label && (
        <div style={{
          fontSize: 11,
          color: T.muted,
          fontWeight: 600,
          letterSpacing: ".08em",
          textTransform: "uppercase"
        }}>
          {label}
        </div>
      )}
      {rows ? (
        <textarea
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          rows={rows}
          style={{...baseStyle, resize: "vertical"}}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          style={baseStyle}
        />
      )}
    </div>
  );
}
