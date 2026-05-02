import { useState } from "react";

const T = {
  bg:"#06060e",surface:"#0d0d1a",panel:"#111122",border:"#1a1a30",
  accent:"#7c3aed",accentHi:"#9d5cf6",
  fire:"#f97316",emerald:"#10b981",rose:"#fb7185",amber:"#fbbf24",
  text:"#e2e8f0",muted:"#64748b",white:"#ffffff",
};

export default function DataDeletionPage() {
  const [step, setStep] = useState(0);
  const [deleted, setDeleted] = useState({
    browser: false,
    session: false,
    meta: false,
  });

  const clearBrowserData = () => {
    // Clear localStorage
    localStorage.clear();
    
    // Clear sessionStorage
    sessionStorage.clear();
    
    setDeleted(prev => ({ ...prev, browser: true, session: true }));
    setStep(1);
  };

  const disconnectMeta = () => {
    // Clear Meta connection from sessionStorage
    sessionStorage.removeItem('metaConnection');
    setDeleted(prev => ({ ...prev, meta: true }));
    setStep(2);
  };

  const steps = [
    {
      title: "Clear Browser Data",
      icon: "🗑️",
      description: "Remove all locally stored data including session tokens and preferences",
      action: clearBrowserData,
      buttonText: "Clear Browser Data",
      completed: deleted.browser && deleted.session,
    },
    {
      title: "Disconnect Meta Ads",
      icon: "🔗",
      description: "Remove Meta Ads connection and clear access tokens",
      action: disconnectMeta,
      buttonText: "Disconnect Meta Ads",
      completed: deleted.meta,
    },
    {
      title: "Revoke API Keys",
      icon: "🔑",
      description: "Revoke your OpenRouter API key to stop all API access",
      manual: true,
      link: "https://openrouter.ai/keys",
      buttonText: "Open OpenRouter Dashboard",
    },
    {
      title: "Remove Facebook App Access",
      icon: "📱",
      description: "Remove app permissions from your Facebook account",
      manual: true,
      link: "https://www.facebook.com/settings?tab=business_tools",
      buttonText: "Open Facebook Settings",
    },
  ];

  return (
    <div style={{ minHeight: "100vh", background: T.bg, color: T.text, padding: "40px 20px" }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🗑️</div>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 32, fontWeight: 800, color: T.white, marginBottom: 12 }}>
            Delete Your Data
          </h1>
          <p style={{ fontSize: 16, color: T.muted, lineHeight: 1.6 }}>
            Follow these steps to completely remove your data from AI Sales Agent
          </p>
        </div>

        {/* Info Box */}
        <div style={{ background: T.panel, border: `1px solid ${T.border}`, borderRadius: 16, padding: 24, marginBottom: 32 }}>
          <div style={{ fontSize: 14, color: T.muted, lineHeight: 1.8 }}>
            <strong style={{ color: T.white }}>What gets deleted:</strong>
            <ul style={{ marginTop: 12, paddingLeft: 20 }}>
              <li>Browser session data and cookies</li>
              <li>Locally stored preferences</li>
              <li>Meta Ads connection tokens</li>
              <li>API keys (manual step required)</li>
            </ul>
            <div style={{ marginTop: 16, padding: 12, background: T.amber + "15", borderRadius: 8, border: `1px solid ${T.amber}30` }}>
              <strong style={{ color: T.amber }}>⚠️ Note:</strong> This app doesn't store data on servers. 
              All data is local to your browser and environment files.
            </div>
          </div>
        </div>

        {/* Steps */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {steps.map((s, i) => (
            <div
              key={i}
              style={{
                background: T.panel,
                border: `2px solid ${s.completed ? T.emerald : step === i ? T.accent : T.border}`,
                borderRadius: 16,
                padding: 24,
                position: "relative",
                opacity: step < i && !s.manual ? 0.6 : 1,
              }}
            >
              {/* Step Number */}
              <div
                style={{
                  position: "absolute",
                  top: -12,
                  left: 24,
                  background: s.completed ? T.emerald : step === i ? T.accent : T.surface,
                  color: T.white,
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 14,
                  fontWeight: 700,
                  border: `2px solid ${T.bg}`,
                }}
              >
                {s.completed ? "✓" : i + 1}
              </div>

              <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
                <div style={{ fontSize: 32 }}>{s.icon}</div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: 18, fontWeight: 700, color: T.white, marginBottom: 8 }}>
                    {s.title}
                  </h3>
                  <p style={{ fontSize: 14, color: T.muted, marginBottom: 16, lineHeight: 1.6 }}>
                    {s.description}
                  </p>

                  {s.manual ? (
                    <a
                      href={s.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                        background: `linear-gradient(135deg, ${T.accent}, ${T.accentHi})`,
                        color: T.white,
                        padding: "10px 20px",
                        borderRadius: 8,
                        fontSize: 14,
                        fontWeight: 600,
                        textDecoration: "none",
                        border: "none",
                        cursor: "pointer",
                      }}
                    >
                      {s.buttonText} →
                    </a>
                  ) : (
                    <button
                      onClick={s.action}
                      disabled={s.completed || (step < i)}
                      style={{
                        background: s.completed
                          ? T.emerald
                          : `linear-gradient(135deg, ${T.fire}, #fb923c)`,
                        color: T.white,
                        padding: "10px 20px",
                        borderRadius: 8,
                        fontSize: 14,
                        fontWeight: 600,
                        border: "none",
                        cursor: s.completed || step < i ? "not-allowed" : "pointer",
                        opacity: s.completed || step < i ? 0.6 : 1,
                      }}
                    >
                      {s.completed ? "✓ Completed" : s.buttonText}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Completion Message */}
        {step >= 2 && (
          <div
            style={{
              marginTop: 32,
              background: T.emerald + "15",
              border: `2px solid ${T.emerald}`,
              borderRadius: 16,
              padding: 24,
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
            <h3 style={{ fontSize: 20, fontWeight: 700, color: T.emerald, marginBottom: 12 }}>
              Local Data Deleted Successfully!
            </h3>
            <p style={{ fontSize: 14, color: T.muted, lineHeight: 1.6, marginBottom: 16 }}>
              Your browser data has been cleared. Complete the manual steps above to fully remove all data.
            </p>
            <button
              onClick={() => window.location.href = "/"}
              style={{
                background: `linear-gradient(135deg, ${T.accent}, ${T.accentHi})`,
                color: T.white,
                padding: "12px 24px",
                borderRadius: 8,
                fontSize: 14,
                fontWeight: 600,
                border: "none",
                cursor: "pointer",
              }}
            >
              Return to Home
            </button>
          </div>
        )}

        {/* Help Section */}
        <div style={{ marginTop: 40, padding: 24, background: T.surface, borderRadius: 16, border: `1px solid ${T.border}` }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: T.white, marginBottom: 12 }}>
            Need Help?
          </h3>
          <p style={{ fontSize: 14, color: T.muted, lineHeight: 1.6, marginBottom: 16 }}>
            If you need assistance with data deletion or have questions:
          </p>
          <ul style={{ fontSize: 14, color: T.muted, lineHeight: 1.8, paddingLeft: 20 }}>
            <li>Review our <a href="/PRIVACY_POLICY.md" style={{ color: T.accent }}>Privacy Policy</a></li>
            <li>Check the <a href="/FIX_API_ERROR.md" style={{ color: T.accent }}>troubleshooting guide</a></li>
            <li>Contact support: [your-email@example.com]</li>
          </ul>
        </div>

        {/* Verification Checklist */}
        <div style={{ marginTop: 32, padding: 24, background: T.panel, borderRadius: 16, border: `1px solid ${T.border}` }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: T.white, marginBottom: 16 }}>
            ✓ Verification Checklist
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              { label: "Browser storage cleared", done: deleted.browser },
              { label: "Session data removed", done: deleted.session },
              { label: "Meta Ads disconnected", done: deleted.meta },
              { label: "API key revoked (manual)", done: false },
              { label: "Facebook app access removed (manual)", done: false },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: 4,
                    background: item.done ? T.emerald : T.surface,
                    border: `2px solid ${item.done ? T.emerald : T.border}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: T.white,
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  {item.done && "✓"}
                </div>
                <span style={{ fontSize: 14, color: item.done ? T.text : T.muted }}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
