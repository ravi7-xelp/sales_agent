import { T } from '../../utils/theme';

/**
 * Select dropdown component
 * @param {object} props
 * @param {string} props.label - Field label
 * @param {string} props.value - Current selected value
 * @param {function} props.onChange - Change handler
 * @param {Array} props.options - Array of options (strings or {value, label} objects)
 */
export function Sel({label, value, onChange, options}) {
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
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        style={{
          width: "100%",
          background: T.surface,
          border: `1px solid ${T.border}`,
          borderRadius: 10,
          padding: "11px 14px",
          color: T.text,
          fontSize: 14,
          outline: "none",
          fontFamily: "inherit",
          cursor: "pointer",
          marginTop: label ? 8 : 0
        }}
      >
        {options.map(o => (
          <option key={o.value ?? o} value={o.value ?? o}>
            {o.label ?? o}
          </option>
        ))}
      </select>
    </div>
  );
}
