import { T } from '../../utils/theme';
import { Card } from './Card';

/**
 * Stat card component for displaying metrics
 * @param {object} props
 * @param {string} props.label - Metric label
 * @param {string} props.value - Metric value
 * @param {string} props.delta - Change indicator (e.g., "+18%")
 * @param {string} props.color - Accent color (hex)
 * @param {string} props.icon - Icon emoji
 */
export function StatCard({label, value, delta, color = T.accent, icon}) {
  const isUp = delta && delta.startsWith("+");
  
  return (
    <Card style={{padding: "16px 18px"}}>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start"
      }}>
        <div style={{
          fontSize: 10,
          color: T.muted,
          fontWeight: 600,
          textTransform: "uppercase",
          letterSpacing: ".08em"
        }}>
          {label}
        </div>
        {icon && <span style={{fontSize: 16}}>{icon}</span>}
      </div>
      <div style={{
        fontSize: 26,
        fontWeight: 800,
        color: T.white,
        fontFamily: "'Syne', sans-serif",
        margin: "8px 0 4px"
      }}>
        {value}
      </div>
      {delta && (
        <div style={{
          fontSize: 11,
          color: isUp ? T.emerald : T.rose,
          fontWeight: 600
        }}>
          {isUp ? "↑" : "↓"} {delta} vs last month
        </div>
      )}
      <div style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: 2,
        background: `linear-gradient(90deg, transparent, ${color}60, transparent)`
      }} />
    </Card>
  );
}
