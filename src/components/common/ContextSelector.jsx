import { useState, useEffect } from 'react';
import { T } from '../../utils/theme';
import { getProductDropdownOptions, getBriefById } from '../../utils/contextManager';

/**
 * Context Selector - Allows users to select previously searched products
 * AI will auto-fill form fields based on selected context
 * @param {object} props
 * @param {function} props.onSelect - Callback when context is selected
 * @param {string} props.label - Label text
 */
export function ContextSelector({ onSelect, label = "Use Previous Search" }) {
  const [options, setOptions] = useState([]);
  const [selected, setSelected] = useState('');
  const [showInfo, setShowInfo] = useState(false);

  useEffect(() => {
    // Load options on mount
    const opts = getProductDropdownOptions();
    setOptions(opts);
  }, []);

  const handleSelect = (e) => {
    const id = e.target.value;
    setSelected(id);
    
    if (id && id !== 'new') {
      const brief = getBriefById(id);
      if (brief && onSelect) {
        onSelect(brief);
      }
    } else if (id === 'new' && onSelect) {
      onSelect(null); // Clear selection
    }
  };

  if (options.length === 0) {
    return null; // Don't show if no history
  }

  return (
    <div style={{
      background: T.accent + "10",
      border: `1px solid ${T.accent}30`,
      borderRadius: 12,
      padding: "14px 18px",
      marginBottom: 20
    }}>
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 10
      }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 8
        }}>
          <span style={{ fontSize: 16 }}>🧠</span>
          <div>
            <div style={{
              fontSize: 13,
              fontWeight: 700,
              color: T.white
            }}>
              {label}
            </div>
            <div style={{
              fontSize: 11,
              color: T.muted,
              marginTop: 2
            }}>
              AI will auto-fill based on your previous Command Center search
            </div>
          </div>
        </div>
        <button
          onClick={() => setShowInfo(!showInfo)}
          style={{
            background: "transparent",
            border: "none",
            color: T.accent,
            fontSize: 18,
            cursor: "pointer",
            padding: 4
          }}
        >
          ℹ️
        </button>
      </div>

      <select
        value={selected}
        onChange={handleSelect}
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
          cursor: "pointer"
        }}
      >
        <option value="new">✨ Start Fresh (enter manually)</option>
        <option disabled>──────────</option>
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>
            📦 {opt.label}
          </option>
        ))}
      </select>

      {showInfo && (
        <div style={{
          marginTop: 12,
          padding: "10px 12px",
          background: T.bg,
          borderRadius: 8,
          fontSize: 12,
          color: T.muted,
          lineHeight: 1.6
        }}>
          <strong style={{ color: T.accent }}>How it works:</strong>
          <br />
          1. Select a product you searched in Command Center
          <br />
          2. AI automatically fills in the best inputs for this module
          <br />
          3. You can edit any field before generating
          <br />
          <br />
          💡 This saves time and ensures consistency across your campaigns!
        </div>
      )}
    </div>
  );
}
