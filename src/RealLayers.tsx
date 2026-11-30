import React from "react";
import { Img } from "remotion";

export const ASSETS = {
  logo: "https://edakes.ainot.site/logo.svg",
  desktopClaudeChrome: "https://edakes.ainot.site/assets/aistudio/image_947203cc.png",
  desktopClaudeActive: "https://edakes.ainot.site/assets/aistudio/image_f4aa5bad.png",
  desktopAppDrawer: "https://edakes.ainot.site/assets/aistudio/image_4fd68db7.png",
};

/**
 * Exact Edakes Logo mark (Indigo + Purple/Pink overlapping rounded rectangles)
 */
export const EdakesLogoMark: React.FC<{ size?: number }> = ({ size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <defs>
      <linearGradient id="edkLeft" x1="8" y1="8" x2="40" y2="56" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#635BFF" />
        <stop offset="100%" stopColor="#4338CA" />
      </linearGradient>
      <linearGradient id="edkRight" x1="24" y1="10" x2="56" y2="54" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#C084FC" />
        <stop offset="50%" stopColor="#A855F7" />
        <stop offset="100%" stopColor="#EC4899" />
      </linearGradient>
    </defs>
    <rect x="8" y="10" width="26" height="44" rx="8" fill="url(#edkLeft)" />
    <rect x="24" y="14" width="32" height="36" rx="8" fill="url(#edkRight)" fillOpacity="0.92" />
  </svg>
);

/**
 * Screenshot 6: Real Edakes "Connected to your phone." Window
 */
export const EdakesConnectAppWindow: React.FC<{
  mode: "wired" | "wireless";
  buttonPressed?: boolean;
}> = ({ mode, buttonPressed = false }) => {
  return (
    <div
      style={{
        width: 1180,
        height: 720,
        background: "#030305",
        borderRadius: 16,
        border: "1px solid rgba(255,255,255,0.12)",
        boxShadow: "0 40px 100px -20px rgba(15, 23, 42, 0.35)",
        color: "#FFFFFF",
        fontFamily: "'Inter', sans-serif",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        userSelect: "none",
      }}
    >
      {/* Windows Titlebar */}
      <div
        style={{
          height: 36,
          padding: "0 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: 12,
          color: "#A1A1AA",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <EdakesLogoMark size={16} />
          <span>Edakes</span>
        </div>
        <div style={{ display: "flex", gap: 22, fontSize: 13 }}>
          <span>—</span>
          <span>□</span>
          <span>✕</span>
        </div>
      </div>

      {/* Top App Bar */}
      <div
        style={{
          padding: "20px 32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <EdakesLogoMark size={30} />
          <span style={{ fontSize: 21, fontWeight: 700, letterSpacing: -0.4 }}>Edakes</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              background: "#D2FF28",
              color: "#090D00",
              fontWeight: 700,
              fontSize: 13,
              padding: "7px 14px",
              borderRadius: 999,
            }}
          >
            ↑ Update available
          </div>
          <div
            style={{
              background: "#121217",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "#E4E4E7",
              fontSize: 13,
              fontWeight: 600,
              padding: "7px 14px",
              borderRadius: 999,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span>Devices</span>
            <span
              style={{
                background: "#27272A",
                padding: "1px 7px",
                borderRadius: 99,
                fontSize: 11,
              }}
            >
              2
            </span>
          </div>
          <div
            style={{
              background: "#121217",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "#E4E4E7",
              fontSize: 13,
              fontWeight: 500,
              padding: "7px 14px",
              borderRadius: 999,
            }}
          >
            ⚙ Menu ▾
          </div>
        </div>
      </div>

      {/* Main Content Split */}
      <div style={{ flex: 1, display: "flex", padding: "36px 40px", gap: 40 }}>
        {/* Left Column */}
        <div style={{ flex: 1.15, display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 38, fontWeight: 700, letterSpacing: -1, marginBottom: 6 }}>
            Connected to your phone.
          </div>
          <div style={{ fontSize: 15, color: "#A1A1AA", marginBottom: 28 }}>
            Redmi Note 7 Pro · Android 17
          </div>

          {/* 2 Mode Cards */}
          <div style={{ display: "flex", gap: 16, marginBottom: 26 }}>
            {/* Wired Card */}
            <div
              style={{
                flex: 1,
                padding: 20,
                borderRadius: 16,
                background: mode === "wired" ? "rgba(59, 126, 255, 0.12)" : "#0B0B0F",
                border:
                  mode === "wired"
                    ? "1.5px solid #3B7EFF"
                    : "1px solid rgba(255,255,255,0.08)",
                transition: "all 0.2s",
              }}
            >
              <div style={{ fontSize: 18, marginBottom: 14, color: "#A1A1AA" }}>🔌</div>
              <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>Wired</div>
              <div style={{ fontSize: 13, color: "#A1A1AA" }}>USB cable</div>
            </div>

            {/* Wireless Card */}
            <div
              style={{
                flex: 1,
                padding: 20,
                borderRadius: 16,
                background:
                  mode === "wireless"
                    ? "linear-gradient(135deg, rgba(168,85,247,0.16), rgba(249,115,22,0.1))"
                    : "#0B0B0F",
                border:
                  mode === "wireless"
                    ? "1.5px solid #C084FC"
                    : "1px solid rgba(255,255,255,0.08)",
                position: "relative",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 14,
                }}
              >
                <span style={{ fontSize: 18 }}>🛜</span>
                <span
                  style={{
                    fontSize: 11,
                    background: "rgba(255,255,255,0.1)",
                    padding: "2px 8px",
                    borderRadius: 99,
                    color: "#D4D4D8",
                  }}
                >
                  Last
                </span>
              </div>
              <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>Wireless</div>
              <div style={{ fontSize: 13, color: "#A1A1AA" }}>Network / Hotspot</div>
            </div>
          </div>

          {/* Primary CTA Button */}
          <div
            style={{
              background: "#3B7EFF",
              height: 54,
              borderRadius: 999,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 26px",
              fontSize: 16,
              fontWeight: 700,
              transform: buttonPressed ? "scale(0.97)" : "scale(1)",
              boxShadow: "0 12px 32px rgba(59, 126, 255, 0.4)",
              marginBottom: 24,
            }}
          >
            <span>Start Android desktop</span>
            <span>→</span>
          </div>

          <div style={{ fontSize: 13, color: "#71717A", marginTop: "auto" }}>
            Need first-time wireless setup?
          </div>
        </div>

        {/* Right Column */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: 14,
            borderLeft: "1px solid rgba(255,255,255,0.07)",
            paddingLeft: 36,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 4,
            }}
          >
            <span style={{ fontSize: 14, color: "#A1A1AA", fontWeight: 500 }}>
              Available devices on network
            </span>
            <div style={{ display: "flex", gap: 8 }}>
              <span
                style={{
                  background: "#121217",
                  border: "1px solid rgba(255,255,255,0.1)",
                  padding: "5px 12px",
                  borderRadius: 99,
                  fontSize: 12,
                }}
              >
                Enter IP
              </span>
              <span
                style={{
                  background: "#D2FF28",
                  color: "#090D00",
                  fontWeight: 700,
                  padding: "5px 12px",
                  borderRadius: 99,
                  fontSize: 12,
                }}
              >
                ↻ Scan
              </span>
            </div>
          </div>

          {/* Device 1 */}
          <div
            style={{
              background: "#0B0B10",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 14,
              padding: "16px 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 3 }}>
                Redmi Note 7 Pro
              </div>
              <div style={{ fontSize: 12, color: "#A1A1AA" }}>Android 17</div>
            </div>
            <div
              style={{
                width: 24,
                height: 24,
                borderRadius: 99,
                background: "#22C55E",
                color: "#042F16",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 900,
                fontSize: 13,
              }}
            >
              ✓
            </div>
          </div>

          {/* Device 2 */}
          <div
            style={{
              background: "#07070A",
              border: "1px solid rgba(255,255,255,0.05)",
              borderRadius: 14,
              padding: "16px 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: 0.65,
            }}
          >
            <div>
              <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 3 }}>Pixel 9</div>
              <div style={{ fontSize: 12, color: "#71717A" }}>Android 15</div>
            </div>
          </div>

          {/* Presets Smooth */}
          <div
            style={{
              marginTop: "auto",
              background: "#0B0B10",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 14,
              padding: "16px 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div style={{ fontSize: 11, color: "#71717A", marginBottom: 2 }}>Presets</div>
              <div style={{ fontSize: 15, fontWeight: 700 }}>Smooth</div>
              <div style={{ fontSize: 12, color: "#A1A1AA", marginTop: 2 }}>
                1920×1080 · 60 Hz · 8 Mbps
              </div>
            </div>
            <div
              style={{
                background: "#16161D",
                border: "1px solid rgba(255,255,255,0.1)",
                padding: "6px 14px",
                borderRadius: 99,
                fontSize: 12,
              }}
            >
              Select ▾
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Screenshot 4: Real Edakes "Opening your desktop." Window
 */
export const EdakesOpeningAppWindow: React.FC<{
  activeStep: number; // 1 to 5
}> = ({ activeStep }) => {
  const steps = [
    { title: "Checking your phone", sub: "" },
    { title: "Connecting", sub: "Redmi Note 7 Pro · Android 17" },
    { title: "Preparing your desktop", sub: "" },
    { title: "Starting the desktop", sub: "" },
    { title: "Running", sub: "" },
  ];

  return (
    <div
      style={{
        width: 1180,
        height: 720,
        background: "#030305",
        borderRadius: 16,
        border: "1px solid rgba(255,255,255,0.12)",
        boxShadow: "0 40px 100px -20px rgba(15, 23, 42, 0.35)",
        color: "#FFFFFF",
        fontFamily: "'Inter', sans-serif",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {/* Titlebar */}
      <div
        style={{
          height: 36,
          padding: "0 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: 12,
          color: "#A1A1AA",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <EdakesLogoMark size={16} />
          <span>Edakes</span>
        </div>
        <div style={{ display: "flex", gap: 22 }}>
          <span>—</span>
          <span>□</span>
          <span>✕</span>
        </div>
      </div>

      {/* Header */}
      <div
        style={{
          padding: "18px 32px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <EdakesLogoMark size={28} />
          <span style={{ fontSize: 20, fontWeight: 700 }}>Edakes</span>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <div
            style={{
              background: "#D2FF28",
              color: "#090D00",
              fontWeight: 700,
              fontSize: 13,
              padding: "7px 14px",
              borderRadius: 999,
            }}
          >
            ↑ Update available
          </div>
          <div
            style={{
              background: "#121217",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "#E4E4E7",
              fontSize: 13,
              padding: "7px 14px",
              borderRadius: 999,
            }}
          >
            ⚙ Menu ▾
          </div>
        </div>
      </div>

      {/* Two Cards */}
      <div style={{ flex: 1, display: "flex", padding: "16px 32px 32px", gap: 24 }}>
        {/* Left Aurora Dot-Matrix Card */}
        <div
          style={{
            flex: 1.05,
            borderRadius: 20,
            padding: 36,
            display: "flex",
            flexDirection: "column",
            background:
              "radial-gradient(circle at 20% 15%, rgba(168, 85, 247, 0.35), rgba(59, 130, 246, 0.18) 45%, #07070C 85%)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <div
            style={{
              alignSelf: "flex-start",
              padding: "6px 14px",
              borderRadius: 999,
              border: "1px solid rgba(249, 115, 22, 0.7)",
              background: "rgba(15, 15, 22, 0.75)",
              fontSize: 12,
              fontWeight: 600,
              marginBottom: 26,
            }}
          >
            Wireless · Phone hotspot
          </div>
          <div
            style={{
              fontSize: 46,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: -1.4,
              marginBottom: 18,
            }}
          >
            Opening your
            <br />
            desktop.
          </div>
          <div style={{ fontSize: 15, color: "#A1A1AA", lineHeight: 1.55, maxWidth: 380 }}>
            Open phone apps move onto Windows automatically and return safely when you stop.
          </div>
          <div style={{ marginTop: "auto", fontSize: 14, color: "#D4D4D8", fontWeight: 600 }}>
            Cancel
          </div>
        </div>

        {/* Right Checklist Card */}
        <div
          style={{
            flex: 1,
            borderRadius: 20,
            background: "#07070B",
            border: "1px solid rgba(255,255,255,0.08)",
            padding: "28px 32px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          {steps.map((st, idx) => {
            const stepNum = idx + 1;
            const done = stepNum < activeStep;
            const current = stepNum === activeStep;
            return (
              <div
                key={st.title}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  padding: "16px 0",
                  borderBottom:
                    idx < steps.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
                  opacity: done || current ? 1 : 0.45,
                }}
              >
                <div
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: 99,
                    background: done ? "#22C55E" : "transparent",
                    border: done
                      ? "none"
                      : current
                      ? "2.5px solid #3B82F6"
                      : "1.5px solid #52525B",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#052E16",
                    fontSize: 13,
                    fontWeight: 900,
                  }}
                >
                  {done ? "✓" : ""}
                </div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600 }}>{st.title}</div>
                  {st.sub && (
                    <div style={{ fontSize: 12, color: "#A1A1AA", marginTop: 2 }}>{st.sub}</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/**
 * Screenshot 5: Real Edakes "Desktop is active." Window
 */
export const EdakesActiveAppWindow: React.FC<{
  stopPressed?: boolean;
}> = ({ stopPressed = false }) => {
  return (
    <div
      style={{
        width: 1180,
        height: 720,
        background: "#030305",
        borderRadius: 16,
        border: "1px solid rgba(255,255,255,0.12)",
        boxShadow: "0 40px 100px -20px rgba(15, 23, 42, 0.35)",
        color: "#FFFFFF",
        fontFamily: "'Inter', sans-serif",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {/* Titlebar */}
      <div
        style={{
          height: 36,
          padding: "0 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: 12,
          color: "#A1A1AA",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <EdakesLogoMark size={16} />
          <span>Edakes</span>
        </div>
        <div style={{ display: "flex", gap: 22 }}>
          <span>—</span>
          <span>□</span>
          <span>✕</span>
        </div>
      </div>

      {/* Header */}
      <div
        style={{
          padding: "18px 32px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <EdakesLogoMark size={28} />
          <span style={{ fontSize: 20, fontWeight: 700 }}>Edakes</span>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <div
            style={{
              background: "#D2FF28",
              color: "#090D00",
              fontWeight: 700,
              fontSize: 13,
              padding: "7px 14px",
              borderRadius: 999,
            }}
          >
            ↑ Update available
          </div>
          <div
            style={{
              background: "#121217",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "#E4E4E7",
              fontSize: 13,
              padding: "7px 14px",
              borderRadius: 999,
            }}
          >
            ⚙ Menu ▾
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, display: "flex", padding: "16px 32px 32px", gap: 24 }}>
        {/* Left Aurora Card */}
        <div
          style={{
            flex: 1.05,
            borderRadius: 20,
            padding: 36,
            display: "flex",
            flexDirection: "column",
            background:
              "radial-gradient(circle at 20% 15%, rgba(168, 85, 247, 0.35), rgba(59, 130, 246, 0.18) 45%, #07070C 85%)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <div
            style={{
              alignSelf: "flex-start",
              padding: "6px 14px",
              borderRadius: 999,
              border: "1px solid rgba(249, 115, 22, 0.7)",
              background: "rgba(15, 15, 22, 0.75)",
              fontSize: 12,
              fontWeight: 600,
              marginBottom: 26,
            }}
          >
            Running · Wireless
          </div>
          <div
            style={{
              fontSize: 48,
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: -1.5,
              marginBottom: 14,
            }}
          >
            Desktop is
            <br />
            active.
          </div>
          <div style={{ fontSize: 15, color: "#D4D4D8" }}>Redmi Note 7 Pro · Android 17</div>
          <div
            style={{
              marginTop: "auto",
              fontSize: 13,
              color: "#A1A1AA",
              lineHeight: 1.5,
              maxWidth: 360,
            }}
          >
            When you stop, any open desktop apps return safely back to your phone.
          </div>
        </div>

        {/* Right Telemetry + Stop Desktop */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 20px",
            gap: 20,
          }}
        >
          <div
            style={{
              background: "#08080C",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 16,
              padding: "8px 24px",
            }}
          >
            {[
              ["Time connected", "03:04"],
              ["Frame rate", "60 Hz · Actual 60 fps"],
              ["Picture", "1920×1080 · 8 Mbps"],
            ].map(([k, v], i) => (
              <div
                key={k}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "16px 0",
                  borderBottom: i < 2 ? "1px solid rgba(255,255,255,0.06)" : "none",
                  fontSize: 14,
                }}
              >
                <span style={{ color: "#A1A1AA" }}>{k}</span>
                <span style={{ fontWeight: 700 }}>{v}</span>
              </div>
            ))}
          </div>

          <div
            style={{
              background: "#FFFFFF",
              color: "#09090B",
              height: 52,
              borderRadius: 999,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              fontSize: 15,
              fontWeight: 700,
              transform: stopPressed ? "scale(0.96)" : "scale(1)",
            }}
          >
            <span>■</span>
            <span>Stop desktop</span>
          </div>

          <div style={{ textAlign: "center", fontSize: 13, color: "#A1A1AA" }}>Hide to tray</div>
        </div>
      </div>
    </div>
  );
};

/**
 * Screenshot 1–3: Interactive Android 17 Desktop Workspace inside Windows 11
 */
export const InteractiveAndroidDesktop: React.FC<{
  chromeX: number;
  chromeY: number;
  chromeW: number;
  chromeH: number;
  notesOpen: boolean;
  notesX?: number;
  notesY?: number;
  notesW?: number;
  notesH?: number;
  noteTypedText?: string;
  showAudioPlayer?: boolean;
  audioPlaying?: boolean;
  showWindowsTaskbar?: boolean;
  dockRiseProgress?: number;
}> = ({
  chromeX,
  chromeY,
  chromeW,
  chromeH,
  notesOpen,
  notesX = 740,
  notesY = 66,
  notesW = 620,
  notesH = 540,
  noteTypedText = "Send preview to ",
  showAudioPlayer = false,
  audioPlaying = false,
  showWindowsTaskbar = true,
  dockRiseProgress = 1,
}) => {
  return (
    <div
      style={{
        width: 1440,
        height: 840,
        borderRadius: 16,
        overflow: "hidden",
        boxShadow: "0 40px 100px -20px rgba(15, 23, 42, 0.28)",
        border: "1px solid rgba(15, 23, 42, 0.12)",
        background: "#A4A9BE",
        position: "relative",
        fontFamily: "'Inter', sans-serif",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Windows 11 Container Titlebar ("Redmi Note 7 Pro") */}
      <div
        style={{
          height: 32,
          background: "#FFFFFF",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 14px",
          fontSize: 12,
          color: "#1E293B",
          borderBottom: "1px solid #E2E8F0",
          zIndex: 20,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 600 }}>
          <span style={{ color: "#16A34A", fontSize: 14 }}>●</span>
          <span>Redmi Note 7 Pro</span>
        </div>
        <div style={{ display: "flex", gap: 20, color: "#64748B" }}>
          <span>—</span>
          <span>□</span>
          <span>✕</span>
        </div>
      </div>

      {/* Android 17 Status Bar */}
      <div
        style={{
          height: 28,
          padding: "0 18px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: 12,
          fontWeight: 600,
          color: "#0F172A",
          zIndex: 15,
        }}
      >
        <span>2:39</span>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span>0 KB/s</span>
          <span>LTE</span>
          <span
            style={{
              background: "#22C55E",
              color: "#FFFFFF",
              padding: "1px 7px",
              borderRadius: 99,
              fontSize: 11,
            }}
          >
            75%
          </span>
        </div>
      </div>

      {/* Main Android Desktop Canvas */}
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
        {/* Underlying App: Claude Android App (from Screenshot 1) */}
        <div
          style={{
            position: "absolute",
            left: 54,
            top: 22,
            width: 650,
            height: 540,
            background: "#FAF8F5",
            borderRadius: 16,
            boxShadow: "0 18px 45px rgba(15, 23, 42, 0.16)",
            border: "1px solid rgba(15,23,42,0.08)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: 40,
              padding: "0 16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: "1px solid #EAE6DF",
              fontSize: 13,
              fontWeight: 600,
              color: "#334155",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ color: "#D97757" }}>✴</span>
              <span>Claude</span>
            </div>
            <div style={{ display: "flex", gap: 14, color: "#64748B" }}>
              <span>—</span>
              <span>□</span>
              <span>✕</span>
            </div>
          </div>
          <div style={{ padding: 24 }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: "#1E293B", marginBottom: 14 }}>
              Chats
            </div>
            <div
              style={{
                padding: "10px 14px",
                background: "#FFFFFF",
                border: "1px solid #E2E8F0",
                borderRadius: 10,
                fontSize: 13,
                color: "#94A3B8",
                marginBottom: 18,
              }}
            >
              Search your chats...
            </div>
            {[
              ["Odisha politics: BJP vs. Naveen Patnaik", "2 days ago"],
              ["Scrcpy launcher app fix", "4 days ago"],
              ["Build scrcpy for Android 15", "Last week"],
            ].map(([title, time]) => (
              <div
                key={title}
                style={{
                  padding: "12px 4px",
                  borderBottom: "1px solid #EFECE6",
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 13,
                }}
              >
                <span style={{ fontWeight: 600, color: "#1E293B" }}>{title}</span>
                <span style={{ color: "#94A3B8" }}>{time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Draggable & Resizable Google Chrome Android Window */}
        <div
          style={{
            position: "absolute",
            left: chromeX,
            top: chromeY,
            width: chromeW,
            height: chromeH,
            background: "#FFFFFF",
            borderRadius: 16,
            boxShadow: "0 24px 60px rgba(15, 23, 42, 0.24)",
            border: "1px solid rgba(15,23,42,0.1)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            zIndex: 5,
          }}
        >
          {/* Chrome Android Desktop Titlebar + Tab */}
          <div
            style={{
              height: 42,
              background: "#F1F5F9",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 14px",
              borderBottom: "1px solid #E2E8F0",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div
                style={{
                  background: "#FFFFFF",
                  padding: "5px 14px",
                  borderRadius: "10px 10px 0 0",
                  fontSize: 12,
                  fontWeight: 600,
                  color: "#1E293B",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <span style={{ color: "#3B82F6" }}>●</span>
                <span>New tab</span>
                <span style={{ color: "#94A3B8", marginLeft: 8 }}>✕</span>
              </div>
              <span style={{ fontSize: 16, color: "#64748B" }}>+</span>
            </div>
            <div style={{ display: "flex", gap: 14, fontSize: 13, color: "#475569" }}>
              <span>—</span>
              <span>□</span>
              <span>✕</span>
            </div>
          </div>

          {/* Chrome Omni Bar */}
          <div
            style={{
              height: 44,
              padding: "0 16px",
              display: "flex",
              alignItems: "center",
              gap: 12,
              borderBottom: "1px solid #F1F5F9",
            }}
          >
            <span style={{ color: "#64748B", fontSize: 14 }}>← → ↻ 🏠</span>
            <div
              style={{
                flex: 1,
                background: "#F1F5F9",
                borderRadius: 99,
                height: 30,
                display: "flex",
                alignItems: "center",
                padding: "0 14px",
                fontSize: 12,
                color: "#64748B",
              }}
            >
              G Search Google or type URL
            </div>
          </div>

          {/* Chrome Body */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 20,
            }}
          >
            <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: -1.5 }}>
              <span style={{ color: "#4285F4" }}>G</span>
              <span style={{ color: "#EA4335" }}>o</span>
              <span style={{ color: "#FBBC05" }}>o</span>
              <span style={{ color: "#4285F4" }}>g</span>
              <span style={{ color: "#34A853" }}>l</span>
              <span style={{ color: "#EA4335" }}>e</span>
            </div>
            <div
              style={{
                width: "68%",
                height: 42,
                borderRadius: 99,
                background: "#F8FAFC",
                border: "1px solid #E2E8F0",
                display: "flex",
                alignItems: "center",
                padding: "0 18px",
                fontSize: 13,
                color: "#94A3B8",
              }}
            >
              Search Google or type URL
            </div>
          </div>
        </div>

        {/* Keep Notes Android Window (Opens beside Chrome in 0:19-0:45) */}
        {notesOpen && (
          <div
            style={{
              position: "absolute",
              left: notesX,
              top: notesY,
              width: notesW,
              height: notesH,
              background: "#FFFDF7",
              borderRadius: 16,
              boxShadow: "0 24px 60px rgba(15, 23, 42, 0.22)",
              border: "1px solid #FDE68A",
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
              zIndex: 8,
            }}
          >
            <div
              style={{
                height: 42,
                background: "#FEF3C7",
                padding: "0 16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                fontSize: 13,
                fontWeight: 700,
                color: "#92400E",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span>💡</span>
                <span>Keep Notes — Release Checklist</span>
              </div>
              <div style={{ display: "flex", gap: 14 }}>
                <span>—</span>
                <span>□</span>
                <span>✕</span>
              </div>
            </div>
            <div style={{ padding: 28, fontSize: 17, lineHeight: 1.7, color: "#1E293B" }}>
              <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 14 }}>
                Edakes v1.4 Launch Notes
              </div>
              <div style={{ color: "#475569", marginBottom: 8 }}>
                ✓ Verify Android 17 desktop dock scaling
              </div>
              <div style={{ color: "#475569", marginBottom: 18 }}>
                ✓ Test offline phone hotspot mode (Mobile data off)
              </div>
              <div
                style={{
                  background: "#FEF9C3",
                  padding: "12px 16px",
                  borderRadius: 10,
                  borderLeft: "4px solid #F59E0B",
                  fontWeight: 700,
                  fontSize: 20,
                  color: "#0F172A",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <span>{noteTypedText}</span>
                <span
                  style={{
                    display: "inline-block",
                    width: 2.5,
                    height: 24,
                    background: "#2563EB",
                    marginLeft: 2,
                  }}
                />
              </div>

              {showAudioPlayer && (
                <div
                  style={{
                    marginTop: 24,
                    padding: "14px 18px",
                    borderRadius: 14,
                    background: "#FFFFFF",
                    border: "1px solid #E2E8F0",
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    boxShadow: "0 8px 20px rgba(15,23,42,0.06)",
                  }}
                >
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 99,
                      background: "#2563EB",
                      color: "#FFFFFF",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 700,
                    }}
                  >
                    {audioPlaying ? "❚❚" : "▶"}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 700 }}>bicycle-bell-test.wav</div>
                    <div style={{ fontSize: 11, color: "#64748B" }}>
                      PC Speakers (Realtek Audio) · Direct Stream
                    </div>
                  </div>
                  {/* Audio Meter Bars */}
                  <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height: 26 }}>
                    {[0.4, 0.9, 0.6, 1, 0.75, 0.5, 0.85].map((h, i) => (
                      <div
                        key={i}
                        style={{
                          width: 4,
                          height: audioPlaying ? `${h * 26}px` : "4px",
                          background: "#22C55E",
                          borderRadius: 2,
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Android 17 Bottom Desktop Dock (From Screenshot 1) */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: 14,
            transform: `translateX(-50%) translateY(${(1 - dockRiseProgress) * 90}px)`,
            height: 58,
            background: "rgba(255, 255, 255, 0.92)",
            backdropFilter: "blur(16px)",
            borderRadius: 22,
            padding: "0 18px",
            display: "flex",
            alignItems: "center",
            gap: 14,
            boxShadow: "0 12px 32px rgba(15, 23, 42, 0.18)",
            zIndex: 15,
          }}
        >
          {/* App Drawer Grid Icon */}
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 12,
              background: "#F1F5F9",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              color: "#334155",
            }}
          >
            ⋮⋮⋮
          </div>
          <div style={{ width: 1, height: 26, background: "#CBD5E1" }} />
          {[
            ["📞", "#22C55E"],
            ["💬", "#3B82F6"],
            ["📷", "#64748B"],
            ["👤", "#F97316"],
            ["✴", "#D97757"],
            ["🌐", "#2563EB"],
            ["💡", "#F59E0B"],
          ].map(([ico, bg], idx) => (
            <div
              key={idx}
              style={{
                width: 38,
                height: 38,
                borderRadius: 11,
                background: bg,
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 18,
              }}
            >
              {ico}
            </div>
          ))}
          <div style={{ width: 1, height: 26, background: "#CBD5E1" }} />
          <div style={{ display: "flex", gap: 14, color: "#475569", fontSize: 13, paddingLeft: 4 }}>
            <span>■</span>
            <span>●</span>
            <span>◀</span>
          </div>
        </div>
      </div>

      {/* Windows 11 Taskbar Directly Beneath It (From Screenshot 1) */}
      {showWindowsTaskbar && (
        <div
          style={{
            height: 46,
            background: "#F3F4F6",
            borderTop: "1px solid #CBD5E1",
            padding: "0 18px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 12,
            color: "#1E293B",
            zIndex: 25,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span>☀️</span>
            <div>
              <div style={{ fontWeight: 600, fontSize: 11 }}>25°C</div>
              <div style={{ fontSize: 10, color: "#64748B" }}>Mostly clear</div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 18, color: "#0284C7" }}>⊞</span>
            <div
              style={{
                background: "#FFFFFF",
                border: "1px solid #CBD5E1",
                borderRadius: 99,
                padding: "4px 16px",
                fontSize: 11,
                color: "#64748B",
              }}
            >
              🔍 Search
            </div>
            <span>📁</span>
            <span>💬</span>
            <span>✈️</span>
            <span>🐍</span>
            <span>🌐</span>
            <span
              style={{
                background: "#DCFCE7",
                border: "1px solid #22C55E",
                padding: "3px 7px",
                borderRadius: 6,
                fontWeight: 700,
                color: "#15803D",
              }}
            >
              🤖
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 11 }}>
            <span>ENG IN</span>
            <span>🛜 🔊 🔋</span>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontWeight: 600 }}>12:03 PM</div>
              <div style={{ fontSize: 10, color: "#64748B" }}>02-04-2026</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
