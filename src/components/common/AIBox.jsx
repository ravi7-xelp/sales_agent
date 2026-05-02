import { useRef, useEffect } from 'react';
import { T } from '../../utils/theme';

/**
 * AI output display box with auto-scroll
 * @param {object} props
 * @param {string} props.text - AI response text
 * @param {boolean} props.loading - Show loading state
 * @param {string} props.accent - Accent color (hex)
 * @param {string} props.ph - Placeholder text
 */
export function AIBox({text, loading, accent = T.accent, ph = "AI output will appear here…"}) {
  const ref = useRef(null);
  
  useEffect(() => {
    if (ref.current) {
      ref.current.scrollTop = ref.current.scrollHeight;
    }
  }, [text]);

  return (
    <div
      ref={ref}
      style={{
        background: T.bg,
        borderRadius: 12,
        padding: "18px 20px",
        maxHeight: 520,
        overflowY: "auto",
        color: text ? T.text : T.muted,
        fontSize: 14,
        lineHeight: 1.85,
        whiteSpace: "pre-wrap",
        fontFamily: "'Instrument Sans', sans-serif",
        border: `1px solid ${text ? accent + "35" : T.border}`
      }}
    >
      {loading && !text ? (
        <span className="pulse" style={{color: T.muted}}>
          🤖 AI is analyzing and generating your response…
        </span>
      ) : (
        text || ph
      )}
    </div>
  );
}
