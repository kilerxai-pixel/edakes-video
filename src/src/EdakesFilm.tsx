import React from "react";
import {
  AbsoluteFill,
  Img,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  ASSETS,
  EdakesActiveAppWindow,
  EdakesConnectAppWindow,
  EdakesLogoMark,
  EdakesOpeningAppWindow,
  InteractiveAndroidDesktop,
} from "./RealLayers";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Light-Themed Studio Backdrop (Apple / Google Keynote Daylight Surface)
 */
const StudioBackdrop: React.FC = () => (
  <AbsoluteFill
    style={{
      background: "radial-gradient(120% 100% at 50% 0%, #FFFFFF 0%, #F4F6FA 62%, #E9EEF6 100%)",
    }}
  >
    <style>
      {`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;600;700&display=swap');`}
    </style>
  </AbsoluteFill>
);

/**
 * Crisp Vector Pointer Cursor
 */
const PointerCursor: React.FC<{ x: number; y: number; clicked?: boolean; label?: string }> = ({
  x,
  y,
  clicked = false,
  label,
}) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      transform: `scale(${clicked ? 0.86 : 1})`,
      transformOrigin: "top left",
      zIndex: 200,
      pointerEvents: "none",
      filter: "drop-shadow(0 8px 16px rgba(15,23,42,0.28))",
    }}
  >
    <svg width="32" height="32" viewBox="0 0 28 28" fill="none">
      <path
        d="M5 3L23 13.5L14.2 15.8L10.5 24.5L5 3Z"
        fill="#0F172A"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
    {label && (
      <div
        style={{
          marginLeft: 20,
          marginTop: -6,
          background: "#0F172A",
          color: "#FFFFFF",
          fontSize: 12,
          fontWeight: 600,
          padding: "4px 10px",
          borderRadius: 99,
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </div>
    )}
  </div>
);

/**
 * Subtle Keynote Voiceover Subtitle Bar (For silent / muted previewing clarity)
 */
const KeynoteCaption: React.FC<{ text: string }> = ({ text }) => (
  <div
    style={{
      position: "absolute",
      bottom: 32,
      left: "50%",
      transform: "translateX(-50%)",
      background: "rgba(255, 255, 255, 0.88)",
      backdropFilter: "blur(16px)",
      border: "1px solid rgba(15, 23, 42, 0.08)",
      boxShadow: "0 12px 32px rgba(15, 23, 42, 0.08)",
      padding: "10px 24px",
      borderRadius: 999,
      fontSize: 17,
      fontWeight: 600,
      color: "#0F172A",
      letterSpacing: -0.2,
      zIndex: 300,
      fontFamily: "'Inter', sans-serif",
      whiteSpace: "nowrap",
    }}
  >
    {text}
  </div>
);

/* ==========================================================================
   SCENE 1 (0:00 - 0:07 | Frames 0 - 420)
   “Bored of emulators? Pick one. Download it. Sign in again. You’ve already done all this on your phone.”
   ========================================================================== */
const Scene01Emulators: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Three verbs, three cuts:
  // Cut 1 (0 - 115): Fast horizontal row of emulator icons -> cursor catches one at frame 65
  // Cut 2 (115 - 210): Stretches into a heavy 2.4 GB download bar
  // Cut 3 (210 - 305): Flips into a sign-in field
  // Cut 4 (305 - 420): Opens an empty app drawer
  const scrollX = interpolate(frame, [0, 65], [-420, 0], clamp);
  const caughtScale = spring({ frame: frame - 65, fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", fontFamily: "Inter" }}>
      <div
        style={{
          position: "absolute",
          top: 84,
          fontSize: 42,
          fontWeight: 800,
          letterSpacing: -1.4,
          color: "#0F172A",
        }}
      >
        {frame < 115
          ? "Bored of emulators? Pick one."
          : frame < 210
          ? "Download it."
          : frame < 305
          ? "Sign in again."
          : "You’ve already done all this on your phone."}
      </div>

      {/* CUT 1: Horizontal Emulator Scroll */}
      {frame < 115 && (
        <div style={{ display: "flex", gap: 28, transform: `translateX(${scrollX}px)` }}>
          {[
            ["BlueStacks 5", "#2563EB"],
            ["LDPlayer 9", "#F59E0B"],
            ["NoxPlayer VM", "#7C3AED"],
            ["MEmu Play", "#10B981"],
            ["Genymotion", "#EC4899"],
            ["Android AVD", "#475569"],
          ].map(([name, color], idx) => {
            const isPicked = idx === 2 && frame >= 65;
            return (
              <div
                key={name}
                style={{
                  width: 210,
                  height: 230,
                  borderRadius: 28,
                  background: "#FFFFFF",
                  border: isPicked ? "3px solid #2563EB" : "1px solid #E2E8F0",
                  boxShadow: isPicked
                    ? "0 28px 60px rgba(37, 99, 235, 0.22)"
                    : "0 16px 36px rgba(15,23,42,0.06)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 18,
                  transform: `scale(${isPicked ? 1 + caughtScale * 0.08 : 1})`,
                }}
              >
                <div
                  style={{
                    width: 78,
                    height: 78,
                    borderRadius: 22,
                    background: color,
                    color: "#FFF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 30,
                    fontWeight: 800,
                  }}
                >
                  VM
                </div>
                <div style={{ fontSize: 17, fontWeight: 700, color: "#0F172A" }}>{name}</div>
              </div>
            );
          })}
          <PointerCursor
            x={interpolate(frame, [20, 65], [1280, 760], clamp)}
            y={interpolate(frame, [20, 65], [680, 520], clamp)}
            clicked={frame >= 65}
          />
        </div>
      )}

      {/* CUT 2: Stretches into a Download Bar */}
      {frame >= 115 && frame < 210 && (
        <div
          style={{
            width: interpolate(frame, [115, 140], [260, 760], clamp),
            padding: 36,
            borderRadius: 28,
            background: "#FFFFFF",
            border: "1px solid #E2E8F0",
            boxShadow: "0 28px 70px rgba(15,23,42,0.1)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 18,
              fontWeight: 700,
              color: "#0F172A",
              marginBottom: 16,
            }}
          >
            <span>Downloading Android_Emulator_System_Image.ova...</span>
            <span style={{ color: "#2563EB" }}>
              {Math.round(interpolate(frame, [120, 205], [4, 68], clamp))}% · 2.4 GB
            </span>
          </div>
          <div
            style={{
              height: 18,
              background: "#F1F5F9",
              borderRadius: 99,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${interpolate(frame, [120, 205], [4, 68], clamp)}%`,
                height: "100%",
                background: "linear-gradient(90deg, #2563EB, #6366F1)",
              }}
            />
          </div>
        </div>
      )}

      {/* CUT 3: Flips into a Sign-In Field */}
      {frame >= 210 && frame < 305 && (
        <div
          style={{
            width: 540,
            padding: 40,
            borderRadius: 28,
            background: "#FFFFFF",
            border: "1px solid #E2E8F0",
            boxShadow: "0 28px 70px rgba(15,23,42,0.1)",
            transform: `rotateX(${interpolate(frame, [210, 230], [75, 0], clamp)}deg)`,
          }}
        >
          <div style={{ fontSize: 24, fontWeight: 800, color: "#0F172A", marginBottom: 8 }}>
            Sign in to Google Play
          </div>
          <div style={{ fontSize: 14, color: "#64748B", marginBottom: 22 }}>
            Sign in again to re-download your apps inside this virtual machine
          </div>
          <div
            style={{
              height: 50,
              borderRadius: 12,
              border: "2px solid #2563EB",
              padding: "0 16px",
              display: "flex",
              alignItems: "center",
              fontSize: 16,
              color: "#0F172A",
              marginBottom: 14,
            }}
          >
            alex.dev@gmail.com|
          </div>
          <div
            style={{
              height: 50,
              borderRadius: 12,
              border: "1px solid #CBD5E1",
              padding: "0 16px",
              display: "flex",
              alignItems: "center",
              fontSize: 16,
              color: "#94A3B8",
            }}
          >
            ••••••••••••••••
          </div>
        </div>
      )}

      {/* CUT 4: Opens an Empty App Drawer */}
      {frame >= 305 && (
        <div
          style={{
            width: 680,
            height: 440,
            borderRadius: 28,
            background: "#FFFFFF",
            border: "2px dashed #CBD5E1",
            boxShadow: "0 24px 60px rgba(15,23,42,0.08)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
          }}
        >
          <div style={{ fontSize: 18, fontWeight: 700, color: "#64748B" }}>
            Emulator App Drawer — 0 Apps Installed
          </div>
          <div style={{ fontSize: 14, color: "#94A3B8" }}>
            No WhatsApp. No Claude. No local files. No logged-in accounts.
          </div>
        </div>
      )}

      <KeynoteCaption text="“Bored of emulators? Pick one. Download it. Sign in again. You’ve already done all this on your phone.”" />
    </AbsoluteFill>
  );
};

/* ==========================================================================
   SCENE 2 (0:07 - 0:14 | Frames 420 - 840)
   “Meet Edakes. It brings your phone’s built-in Android desktop to your Windows PC.”
   ========================================================================== */
const Scene02MeetEdakes: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 0..90: Real phone populated launcher swipes in over the empty drawer
  // 90..240: On "desktop," its portrait edges spread sideways (380px -> 1440px)
  // 220..340: Android dock rises, pull back until Windows taskbar appears beneath it
  const swipeY = interpolate(frame, [0, 55], [700, 0], clamp);
  const expandProgress = spring({
    frame: frame - 110,
    fps,
    config: { damping: 18, stiffness: 80 },
  });

  const width = interpolate(expandProgress, [0, 1], [390, 1440]);
  const height = interpolate(expandProgress, [0, 1], [760, 820]);
  const dockRise = spring({ frame: frame - 180, fps, config: { damping: 16 } });
  const pullBackScale = interpolate(frame, [220, 330], [1, 0.88], clamp);

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", fontFamily: "Inter" }}>
      {/* Top Brand Header */}
      <div
        style={{
          position: "absolute",
          top: 44,
          display: "flex",
          alignItems: "center",
          gap: 14,
          zIndex: 50,
        }}
      >
        <EdakesLogoMark size={42} />
        <span style={{ fontSize: 34, fontWeight: 800, letterSpacing: -1, color: "#0F172A" }}>
          Meet Edakes.
        </span>
      </div>

      {/* Expanding Phone -> Full Android Desktop + Windows 11 Taskbar */}
      <div
        style={{
          width,
          height,
          borderRadius: interpolate(expandProgress, [0, 1], [44, 18]),
          overflow: "hidden",
          boxShadow: "0 40px 100px -20px rgba(15, 23, 42, 0.3)",
          border: "4px solid #0F172A",
          transform: `translateY(${swipeY}px) scale(${pullBackScale})`,
          position: "relative",
          background: "#A4A9BE",
        }}
      >
        {/* Real Screenshot 1: Android Desktop with Windows Taskbar at the bottom */}
        <Img
          src={ASSETS.desktopClaudeChrome}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center bottom",
          }}
        />
        {/* Rising Dock Highlight Overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            border: "2px solid rgba(255,255,255,0.4)",
            opacity: dockRise,
            pointerEvents: "none",
          }}
        />
      </div>

      <KeynoteCaption text="“Meet Edakes. It brings your phone’s built-in Android desktop to your Windows PC.”" />
    </AbsoluteFill>
  );
};

/* ==========================================================================
   SCENE 3 & 4 (0:14 - 0:27 | Frames 840 - 1620)
   0:14–0:19: “Wait. Another mirroring app? Watch this window.”
   0:19–0:27: “Drag Chrome to one side. Resize it. Open Notes beside it. That’s a real Android workspace.”
   ========================================================================== */
const Scene03And04WindowWorkspace: React.FC = () => {
  const frame = useCurrentFrame();

  // 0..300 (0:14 - 0:19): Chrome fills frame, pointer grabs title bar, moves revealing Claude behind it
  // 300..780 (0:19 - 0:27): Drag Chrome to left side, resize edge inward, open Notes beside it
  const cameraZoom = interpolate(frame, [0, 80, 260, 360], [1.28, 1.22, 1.0, 0.92], clamp);

  const chromeX = interpolate(frame, [60, 240, 330, 450], [180, 480, 480, 60], clamp);
  const chromeY = interpolate(frame, [60, 240, 330, 450], [34, 70, 70, 56], clamp);
  const chromeW = interpolate(frame, [0, 460, 590], [1080, 920, 640], clamp);
  const chromeH = interpolate(frame, [0, 460, 590], [600, 560, 540], clamp);

  const notesOpen = frame >= 610;

  // Cursor path: grabs titlebar -> drags left -> grabs right edge to resize -> clicks Keep Notes in dock
  const cursorX = interpolate(
    frame,
    [0, 60, 240, 450, 500, 590, 610],
    [900, 620, 880, 380, 980, 700, 845],
    clamp
  );
  const cursorY = interpolate(
    frame,
    [0, 60, 240, 450, 500, 590, 610],
    [400, 115, 145, 130, 360, 360, 742],
    clamp
  );

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", fontFamily: "Inter" }}>
      <div style={{ transform: `scale(${cameraZoom})` }}>
        <InteractiveAndroidDesktop
          chromeX={chromeX}
          chromeY={chromeY}
          chromeW={chromeW}
          chromeH={chromeH}
          notesOpen={notesOpen}
          noteTypedText="Send preview to "
        />
        <PointerCursor
          x={cursorX}
          y={cursorY}
          clicked={(frame >= 60 && frame <= 240) || (frame >= 490 && frame <= 590) || frame === 610}
          label={
            frame < 300
              ? "Independent Android Window"
              : frame < 470
              ? "Drag"
              : frame < 600
              ? "Resize"
              : "Open Notes beside it"
          }
        />
      </div>

      <KeynoteCaption
        text={
          frame < 300
            ? "“Wait. Another mirroring app? Watch this window.”"
            : "“Drag Chrome to one side. Resize it. Open Notes beside it. That’s a real Android workspace.”"
        }
      />
    </AbsoluteFill>
  );
};

/* ==========================================================================
   SCENE 5 (0:27 - 0:36 | Frames 1620 - 2160)
   “My apps are here. My files are here. I’m already signed in. Even the note I left halfway through opens on the exact same line.”
   ========================================================================== */
const Scene05AppsFilesMatchCut: React.FC = () => {
  const frame = useCurrentFrame();

  // Three quick inserts (0..110, 110..220, 220..330), then slow down (330..540) Match-cut from phone to desktop
  // with the unfinished line "Send preview to" held at the EXACT same center coordinates in frame.
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", fontFamily: "Inter" }}>
      {/* Insert 1: Real Populated App Drawer (Screenshot 3) */}
      {frame < 110 && (
        <div
          style={{
            width: 1320,
            height: 760,
            borderRadius: 22,
            overflow: "hidden",
            boxShadow: "0 35px 90px rgba(15,23,42,0.22)",
          }}
        >
          <Img
            src={ASSETS.desktopAppDrawer}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${interpolate(frame, [0, 110], [1.02, 1.08])})`,
            }}
          />
        </div>
      )}

      {/* Insert 2: Files Opens a Local Document */}
      {frame >= 110 && frame < 220 && (
        <div
          style={{
            width: 980,
            height: 580,
            background: "#FFFFFF",
            borderRadius: 24,
            border: "1px solid #E2E8F0",
            boxShadow: "0 35px 90px rgba(15,23,42,0.16)",
            padding: 36,
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <div style={{ fontSize: 24, fontWeight: 800, color: "#0F172A" }}>
            📁 Android Files · Internal Storage / Documents
          </div>
          {[
            ["Q2-Product-Roadmap.pdf", "4.2 MB · Stored on Redmi Note 7 Pro"],
            ["Architecture-Notes.md", "128 KB · Local Phone Storage"],
            ["bicycle-bell-test.wav", "840 KB · Local Audio"],
          ].map(([name, meta], idx) => (
            <div
              key={name}
              style={{
                padding: 20,
                borderRadius: 16,
                background: idx === 0 ? "#EFF6FF" : "#F8FAFC",
                border: idx === 0 ? "2px solid #3B82F6" : "1px solid #E2E8F0",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ fontSize: 18, fontWeight: 700, color: "#0F172A" }}>{name}</span>
              <span style={{ fontSize: 14, color: "#64748B" }}>{meta}</span>
            </div>
          ))}
        </div>
      )}

      {/* Insert 3: Account Avatar Already Signed In (Screenshot 2: Claude OP Avatar) */}
      {frame >= 220 && frame < 330 && (
        <div
          style={{
            width: 1320,
            height: 760,
            borderRadius: 22,
            overflow: "hidden",
            boxShadow: "0 35px 90px rgba(15,23,42,0.22)",
          }}
        >
          <Img
            src={ASSETS.desktopClaudeActive}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
      )}

      {/* 330..540: Slow down. Match-cut from Phone to Desktop with "Send preview to" locked at exact center */}
      {frame >= 330 && (
        <div
          style={{
            width: frame < 435 ? 420 : 1120,
            height: frame < 435 ? 760 : 640,
            background: "#FFFDF7",
            borderRadius: frame < 435 ? 44 : 20,
            border: frame < 435 ? "6px solid #0F172A" : "1px solid #FDE68A",
            boxShadow: "0 40px 100px rgba(15,23,42,0.22)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 24,
              fontSize: 14,
              fontWeight: 700,
              color: "#92400E",
              background: "#FEF3C7",
              padding: "6px 16px",
              borderRadius: 99,
            }}
          >
            {frame < 435 ? "📱 On Phone (Before Connecting)" : "💻 On Windows Desktop (Exact Same Line)"}
          </div>

          {/* Locked Center Line for Match-Cut */}
          <div
            style={{
              background: "#FEF9C3",
              padding: "18px 28px",
              borderRadius: 14,
              borderLeft: "5px solid #F59E0B",
              fontSize: 32,
              fontWeight: 800,
              color: "#0F172A",
            }}
          >
            Send preview to <span style={{ color: "#2563EB" }}>|</span>
          </div>
        </div>
      )}

      <KeynoteCaption text="“My apps are here. My files are here. I’m already signed in. Even the note I left halfway through opens on the exact same line.”" />
    </AbsoluteFill>
  );
};

/* ==========================================================================
   SCENE 6 (0:36 - 0:45 | Frames 2160 - 2700)
   “Click with the mouse. Type with the keyboard. Press play, and the sound comes through the PC speakers.”
   ========================================================================== */
const Scene06MouseKeyboardAudio: React.FC = () => {
  const frame = useCurrentFrame();

  // On "click" (frame 60), place cursor after "to ".
  // On "type" (frame 150..240), three keystrokes add "Dev."
  // On "play" (frame 310), open local audio clip, meter jumps.
  const typed =
    frame < 150
      ? "Send preview to "
      : frame < 180
      ? "Send preview to D"
      : frame < 210
      ? "Send preview to De"
      : frame < 240
      ? "Send preview to Dev"
      : "Send preview to Dev.";

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", fontFamily: "Inter" }}>
      <div style={{ transform: "scale(0.92)" }}>
        <InteractiveAndroidDesktop
          chromeX={60}
          chromeY={56}
          chromeW={640}
          chromeH={540}
          notesOpen={true}
          noteTypedText={typed}
          showAudioPlayer={frame >= 280}
          audioPlaying={frame >= 330}
        />
        <PointerCursor
          x={interpolate(frame, [0, 60, 280, 330], [640, 965, 965, 792], clamp)}
          y={interpolate(frame, [0, 60, 280, 330], [220, 312, 312, 412], clamp)}
          clicked={frame === 60 || frame === 330}
          label={frame < 140 ? "Click" : frame < 280 ? "Type: Dev." : "Play -> PC Speakers"}
        />
      </div>

      <KeynoteCaption text="“Click with the mouse. Type with the keyboard. Press play, and the sound comes through the PC speakers.”" />
    </AbsoluteFill>
  );
};

/* ==========================================================================
   SCENE 7 (0:45 - 0:54 | Frames 2700 - 3240)
   “And my phone? Still free. I can answer a call over here while I keep working over there. Both at once.”
   ========================================================================== */
const Scene07PhoneFreeDualUse: React.FC = () => {
  const frame = useCurrentFrame();

  const callAnswered = frame >= 110;
  const callSeconds = Math.max(0, Math.floor((frame - 110) / 60));
  const notesDragX = interpolate(frame, [140, 320, 480], [740, 560, 720], clamp);
  const notesDragY = interpolate(frame, [140, 320, 480], [66, 110, 52], clamp);

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", fontFamily: "Inter" }}>
      {/* Background: Laptop running Android Desktop with Notes window being dragged continuously */}
      <div style={{ transform: "translateX(170px) scale(0.78)" }}>
        <InteractiveAndroidDesktop
          chromeX={60}
          chromeY={56}
          chromeW={600}
          chromeH={540}
          notesOpen={true}
          notesX={notesDragX}
          notesY={notesDragY}
          noteTypedText="Send preview to Dev."
        />
        <PointerCursor x={notesDragX + 180} y={notesDragY + 20} clicked={true} label="Working on PC" />
      </div>

      {/* Foreground Left: Physical Handset Answering a Call Simultaneously */}
      <div
        style={{
          position: "absolute",
          left: 110,
          width: 340,
          height: 680,
          borderRadius: 46,
          background: "#090D16",
          border: "6px solid #1E293B",
          boxShadow: "0 40px 90px rgba(15,23,42,0.38)",
          padding: 28,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          color: "#FFFFFF",
          zIndex: 50,
        }}
      >
        <div style={{ textAlign: "center", marginTop: 40 }}>
          <div
            style={{
              fontSize: 13,
              color: callAnswered ? "#4ADE80" : "#93C5FD",
              fontWeight: 700,
              marginBottom: 10,
            }}
          >
            {callAnswered ? `ACTIVE CALL · 00:0${callSeconds}` : "INCOMING VOICE CALL"}
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, marginBottom: 6 }}>Maya Lin</div>
          <div style={{ fontSize: 14, color: "#94A3B8" }}>Product Design Lead</div>
        </div>

        <div
          style={{
            width: 96,
            height: 96,
            borderRadius: 99,
            background: callAnswered ? "#16A34A" : "#2563EB",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 38,
            boxShadow: "0 0 40px rgba(34, 197, 94, 0.4)",
          }}
        >
          📞
        </div>

        <div
          style={{
            width: "100%",
            padding: "14px 0",
            borderRadius: 99,
            background: callAnswered ? "#EF4444" : "#22C55E",
            textAlign: "center",
            fontWeight: 700,
            fontSize: 15,
            marginBottom: 20,
          }}
        >
          {callAnswered ? "In Call — Phone Remains Free" : "Tap to Answer"}
        </div>
      </div>

      <KeynoteCaption text="“And my phone? Still free. I can answer a call over here while I keep working over there. Both at once.”" />
    </AbsoluteFill>
  );
};

/* ==========================================================================
   SCENE 8 (0:54 - 1:03 | Frames 3240 - 3780)
   “Install Edakes on Windows. On the phone, there’s nothing to install and no Edakes account to create. The guide walks you through debugging once.”
   ========================================================================== */
const Scene08InstallAndDebugging: React.FC = () => {
  const frame = useCurrentFrame();

  const tapCount = Math.min(7, Math.max(1, Math.floor(interpolate(frame, [80, 260], [1, 7], clamp))));
  const devOpened = frame >= 270;
  const usbDebugOn = frame >= 360;

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", fontFamily: "Inter" }}>
      <div style={{ display: "flex", gap: 48, alignItems: "center" }}>
        {/* Left: Windows Setup Guide Card */}
        <div
          style={{
            width: 620,
            padding: 40,
            borderRadius: 28,
            background: "#FFFFFF",
            border: "1px solid #E2E8F0",
            boxShadow: "0 30px 80px rgba(15,23,42,0.1)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
            <EdakesLogoMark size={32} />
            <span style={{ fontSize: 22, fontWeight: 800, color: "#0F172A" }}>
              Edakes for Windows · Ready
            </span>
          </div>
          <div
            style={{
              display: "flex",
              gap: 12,
              marginBottom: 26,
            }}
          >
            <span
              style={{
                background: "#DCFCE7",
                color: "#166534",
                fontWeight: 700,
                fontSize: 13,
                padding: "6px 14px",
                borderRadius: 99,
              }}
            >
              ✓ Zero phone app to install
            </span>
            <span
              style={{
                background: "#DBEAFE",
                color: "#1E40AF",
                fontWeight: 700,
                fontSize: 13,
                padding: "6px 14px",
                borderRadius: 99,
              }}
            >
              ✓ No Edakes account required
            </span>
          </div>

          {[
            ["1. Install Edakes on Windows", true],
            ["2. Tap Build Number 7 times in Android Settings", tapCount >= 7],
            ["3. Open Developer options & enable USB debugging", usbDebugOn],
          ].map(([label, done]) => (
            <div
              key={label as string}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "16px 0",
                borderBottom: "1px solid #F1F5F9",
                fontSize: 16,
                fontWeight: 600,
                color: done ? "#0F172A" : "#94A3B8",
              }}
            >
              <div
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: 99,
                  background: done ? "#22C55E" : "#E2E8F0",
                  color: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 800,
                }}
              >
                {done ? "✓" : ""}
              </div>
              <span>{label as string}</span>
            </div>
          ))}
        </div>

        {/* Right: Android Settings Screen */}
        <div
          style={{
            width: 380,
            height: 660,
            borderRadius: 42,
            background: "#FFFFFF",
            border: "6px solid #0F172A",
            boxShadow: "0 35px 80px rgba(15,23,42,0.18)",
            padding: 28,
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <div style={{ fontSize: 22, fontWeight: 800, color: "#0F172A" }}>
            ⚙️ {devOpened ? "Developer options" : "About phone"}
          </div>

          <div
            style={{
              padding: 18,
              borderRadius: 16,
              background: "#F8FAFC",
              border: "1px solid #E2E8F0",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#0F172A" }}>Build number</div>
              <div style={{ fontSize: 12, color: "#64748B" }}>
                {tapCount < 7 ? `Tap ${7 - tapCount} more times` : "You are now a developer!"}
              </div>
            </div>
            <div
              style={{
                background: "#2563EB",
                color: "#FFF",
                fontWeight: 800,
                padding: "6px 12px",
                borderRadius: 99,
                fontSize: 14,
              }}
            >
              {tapCount} / 7
            </div>
          </div>

          <div
            style={{
              padding: 18,
              borderRadius: 16,
              background: usbDebugOn ? "#EFF6FF" : "#F8FAFC",
              border: usbDebugOn ? "2px solid #2563EB" : "1px solid #E2E8F0",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              opacity: devOpened ? 1 : 0.4,
            }}
          >
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#0F172A" }}>USB debugging</div>
              <div style={{ fontSize: 12, color: "#64748B" }}>Allow ADB connection when plugged in</div>
            </div>
            <div
              style={{
                width: 48,
                height: 26,
                borderRadius: 99,
                background: usbDebugOn ? "#2563EB" : "#CBD5E1",
                padding: 3,
                display: "flex",
                justifyContent: usbDebugOn ? "flex-end" : "flex-start",
              }}
            >
              <div
                style={{ width: 20, height: 20, borderRadius: 99, background: "#FFFFFF" }}
              />
            </div>
          </div>
        </div>
      </div>

      <KeynoteCaption text="“Install Edakes on Windows. On the phone, there’s nothing to install and no Edakes account to create. The guide walks you through debugging once.”" />
    </AbsoluteFill>
  );
};

/* ==========================================================================
   SCENE 9 (1:03 - 1:12 | Frames 3780 - 4320)
   “At a desk? Plug in by USB. Prefer wireless? Turn on Wireless debugging and connect both devices to the same Wi-Fi.”
   ========================================================================== */
const Scene09WiredAndWireless: React.FC = () => {
  const frame = useCurrentFrame();
  const isWireless = frame >= 240;

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", fontFamily: "Inter" }}>
      {/* Top Status Pill showing USB Plug vs Shared Wi-Fi Router */}
      <div
        style={{
          position: "absolute",
          top: 38,
          background: "#FFFFFF",
          border: "1px solid #E2E8F0",
          boxShadow: "0 12px 30px rgba(15,23,42,0.08)",
          padding: "10px 24px",
          borderRadius: 99,
          display: "flex",
          alignItems: "center",
          gap: 14,
          fontSize: 16,
          fontWeight: 700,
          color: "#0F172A",
          zIndex: 40,
        }}
      >
        <span>{isWireless ? "🛜 Same Wi-Fi Router · Wireless debugging: ON" : "🔌 USB-C Cable Seated · Wired ADB Mode"}</span>
      </div>

      <div style={{ transform: "scale(0.86)" }}>
        <EdakesConnectAppWindow mode={isWireless ? "wireless" : "wired"} />
      </div>

      <KeynoteCaption text="“At a desk? Plug in by USB. Prefer wireless? Turn on Wireless debugging and connect both devices to the same Wi-Fi.”" />
    </AbsoluteFill>
  );
};

/* ==========================================================================
   SCENE 10 (1:12 - 1:19 | Frames 4320 - 4740)
   “Away from Wi-Fi? Turn on your phone’s hotspot and join it from Windows. Mobile data can stay off.”
   ========================================================================== */
const Scene10PhoneHotspotOffline: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", fontFamily: "Inter" }}>
      <div style={{ display: "flex", gap: 40, alignItems: "center" }}>
        {/* Left: Phone Quick Settings showing Hotspot: On & Mobile data: Off */}
        <div
          style={{
            width: 360,
            padding: 28,
            borderRadius: 36,
            background: "#0F172A",
            color: "#FFFFFF",
            boxShadow: "0 35px 80px rgba(15,23,42,0.28)",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>
            Redmi Note 7 Pro · Quick Tiles
          </div>
          <div
            style={{
              padding: 18,
              borderRadius: 20,
              background: "#2563EB",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <div style={{ fontSize: 16, fontWeight: 800 }}>Personal Hotspot</div>
              <div style={{ fontSize: 13, opacity: 0.9 }}>Hotspot: On (Local Link)</div>
            </div>
            <span style={{ fontSize: 22 }}>📡</span>
          </div>

          <div
            style={{
              padding: 18,
              borderRadius: 20,
              background: "#1E293B",
              border: "1px solid rgba(255,255,255,0.12)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <div style={{ fontSize: 16, fontWeight: 800, color: "#94A3B8" }}>Mobile data</div>
              <div style={{ fontSize: 13, color: "#4ADE80", fontWeight: 700 }}>
                Mobile data: Off (0 KB used)
              </div>
            </div>
            <span style={{ fontSize: 20 }}>🚫</span>
          </div>
        </div>

        {/* Center: Windows 11 Wi-Fi Flyout Joining the Phone's Hotspot */}
        <div
          style={{
            width: 380,
            padding: 28,
            borderRadius: 24,
            background: "#FFFFFF",
            border: "1px solid #CBD5E1",
            boxShadow: "0 30px 70px rgba(15,23,42,0.14)",
          }}
        >
          <div style={{ fontSize: 17, fontWeight: 800, color: "#0F172A", marginBottom: 16 }}>
            🛜 Windows Wi-Fi Networks
          </div>
          <div
            style={{
              padding: 18,
              borderRadius: 16,
              background: "#EFF6FF",
              border: "2px solid #2563EB",
              marginBottom: 12,
            }}
          >
            <div style={{ fontSize: 16, fontWeight: 800, color: "#0F172A" }}>
              Redmi Note 7 Pro Hotspot
            </div>
            <div style={{ fontSize: 13, color: "#2563EB", fontWeight: 600, marginTop: 4 }}>
              ✓ Connected · Local Hotspot (No Internet needed)
            </div>
          </div>
          <div style={{ fontSize: 13, color: "#64748B" }}>
            Edakes automatically recognizes your phone over the local hotspot.
          </div>
        </div>
      </div>

      <KeynoteCaption text="“Away from Wi-Fi? Turn on your phone’s hotspot and join it from Windows. Mobile data can stay off.”" />
    </AbsoluteFill>
  );
};

/* ==========================================================================
   SCENE 11 (1:19 - 1:26 | Frames 4740 - 5160)
   “Now click Start Android desktop. Edakes handles the ADB commands for you. And you’re in.”
   ========================================================================== */
const Scene11StartDesktopFlow: React.FC = () => {
  const frame = useCurrentFrame();

  // 0..95: Push into Start Android desktop button & click (Screenshot 6)
  // 95..255: Opening your desktop checks advance 1..5 (Screenshot 4)
  // 255..355: Desktop is active lands (Screenshot 5)
  // 355..420: Camera passes through into running Android desktop (Screenshot 1)
  const step = Math.min(5, Math.max(1, Math.floor(interpolate(frame, [95, 240], [1, 5], clamp))));
  const passThroughScale = interpolate(frame, [340, 420], [0.88, 1.35], clamp);

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", fontFamily: "Inter" }}>
      {frame < 95 && (
        <div style={{ transform: `scale(${interpolate(frame, [0, 85], [0.88, 1.04], clamp)})` }}>
          <EdakesConnectAppWindow mode="wireless" buttonPressed={frame >= 65} />
          <PointerCursor x={380} y={530} clicked={frame >= 65} label="Click Start Android desktop" />
        </div>
      )}

      {frame >= 95 && frame < 255 && (
        <div style={{ transform: "scale(0.88)" }}>
          <EdakesOpeningAppWindow activeStep={step} />
        </div>
      )}

      {frame >= 255 && frame < 365 && (
        <div style={{ transform: `scale(${passThroughScale})` }}>
          <EdakesActiveAppWindow />
        </div>
      )}

      {frame >= 365 && (
        <div
          style={{
            width: 1480,
            height: 850,
            borderRadius: 18,
            overflow: "hidden",
            boxShadow: "0 40px 100px rgba(15,23,42,0.3)",
          }}
        >
          <Img
            src={ASSETS.desktopClaudeChrome}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
      )}

      <KeynoteCaption text="“Now click Start Android desktop. Edakes handles the ADB commands for you. And you’re in.”" />
    </AbsoluteFill>
  );
};

/* ==========================================================================
   SCENE 12 (1:26 - 1:32 | Frames 5160 - 5520)
   “The connection works offline. Just your phone and PC, talking locally. No external server.”
   ========================================================================== */
const Scene12OfflineLocal: React.FC = () => {
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", fontFamily: "Inter" }}>
      <div style={{ transform: "scale(0.86)", position: "relative" }}>
        <InteractiveAndroidDesktop
          chromeX={720}
          chromeY={60}
          chromeW={620}
          chromeH={520}
          notesOpen={true}
          notesX={60}
          notesY={60}
          noteTypedText="Send preview to Dev."
        />
      </div>

      {/* Required Small On-Screen Copy from Script */}
      <div
        style={{
          position: "absolute",
          top: 36,
          background: "#0F172A",
          color: "#FFFFFF",
          padding: "10px 22px",
          borderRadius: 99,
          fontSize: 15,
          fontWeight: 700,
          boxShadow: "0 12px 30px rgba(15,23,42,0.18)",
        }}
      >
        Edakes works offline. Online apps still need internet.
      </div>

      <KeynoteCaption text="“The connection works offline. Just your phone and PC, talking locally. No external server.”" />
    </AbsoluteFill>
  );
};

/* ==========================================================================
   SCENE 13 (1:32 - 1:40 | Frames 5520 - 6000)
   “When I stop the desktop, I open Recents on my phone. There’s my note. And there’s the name I just typed.”
   ========================================================================== */
const Scene13StopDesktopRecents: React.FC = () => {
  const frame = useCurrentFrame();

  // 0..150: Click "Stop desktop" in real Edakes interface (Screenshot 5)
  // 150..480: Match upward closing motion to phone's Recents swipe -> Tap Notes -> Land close on "Send preview to Dev."
  const swipeUp = interpolate(frame, [130, 190], [0, -700], clamp);
  const zoomNote = interpolate(frame, [280, 420], [1, 1.32], clamp);

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", fontFamily: "Inter" }}>
      {frame < 165 ? (
        <div style={{ transform: `translateY(${swipeUp}px) scale(0.88)` }}>
          <EdakesActiveAppWindow stopPressed={frame >= 75} />
          <PointerCursor
            x={860}
            y={520}
            clicked={frame >= 75}
            label="Click ■ Stop desktop"
          />
        </div>
      ) : (
        <div
          style={{
            width: 400,
            height: 740,
            borderRadius: 46,
            background: "#FFFDF7",
            border: "7px solid #0F172A",
            boxShadow: "0 40px 100px rgba(15,23,42,0.26)",
            padding: 28,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            transform: `scale(${zoomNote})`,
          }}
        >
          <div
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: "#92400E",
              background: "#FEF3C7",
              padding: "6px 14px",
              borderRadius: 99,
              alignSelf: "flex-start",
              marginBottom: 18,
            }}
          >
            📱 Phone Recents · Synced Back Safely
          </div>
          <div style={{ fontSize: 22, fontWeight: 800, color: "#0F172A", marginBottom: 16 }}>
            Edakes v1.4 Launch Notes
          </div>
          <div
            style={{
              background: "#FEF9C3",
              padding: "16px 20px",
              borderRadius: 12,
              borderLeft: "5px solid #F59E0B",
              fontSize: 24,
              fontWeight: 800,
              color: "#0F172A",
            }}
          >
            Send preview to <span style={{ color: "#2563EB" }}>Dev.</span>
          </div>
        </div>
      )}

      <KeynoteCaption text="“When I stop the desktop, I open Recents on my phone. There’s my note. And there’s the name I just typed.”" />
    </AbsoluteFill>
  );
};

/* ==========================================================================
   SCENE 14 (1:40 - 1:47 | Frames 6000 - 6420)
   “The desktop you’ve just seen is running on Android seventeen. For older Android versions, Edakes also offers screen mirroring.”
   ========================================================================== */
const Scene14Android17VsMirroring: React.FC = () => {
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", fontFamily: "Inter" }}>
      <div style={{ display: "flex", gap: 44, alignItems: "stretch" }}>
        {/* Left Card: Android Desktop (Android 15+ / Shown on Android 17) */}
        <div
          style={{
            width: 820,
            padding: 28,
            borderRadius: 28,
            background: "#FFFFFF",
            border: "2px solid #2563EB",
            boxShadow: "0 30px 80px rgba(37,99,235,0.12)",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 24, fontWeight: 800, color: "#0F172A" }}>
              Android desktop
            </span>
            <span
              style={{
                background: "#DBEAFE",
                color: "#1E40AF",
                fontWeight: 700,
                fontSize: 13,
                padding: "6px 14px",
                borderRadius: 99,
              }}
            >
              Redmi Note 7 Pro · Android 17
            </span>
          </div>
          <div style={{ borderRadius: 16, overflow: "hidden", height: 460 }}>
            <Img
              src={ASSETS.desktopClaudeChrome}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
        </div>

        {/* Right Card: Screen Mirroring (Older Android versions) */}
        <div
          style={{
            width: 520,
            padding: 28,
            borderRadius: 28,
            background: "#FFFFFF",
            border: "1px solid #CBD5E1",
            boxShadow: "0 25px 60px rgba(15,23,42,0.08)",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 24, fontWeight: 800, color: "#0F172A" }}>
              Screen mirroring
            </span>
            <span
              style={{
                background: "#F1F5F9",
                color: "#475569",
                fontWeight: 700,
                fontSize: 13,
                padding: "6px 14px",
                borderRadius: 99,
              }}
            >
              Older Android versions
            </span>
          </div>

          {/* Same portrait image mirrored on both phone & PC display */}
          <div
            style={{
              flex: 1,
              background: "#F8FAFC",
              borderRadius: 16,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 28,
              padding: 20,
            }}
          >
            {[
              ["Phone", 140, 280],
              ["PC Window", 170, 340],
            ].map(([lbl, w, h]) => (
              <div
                key={lbl as string}
                style={{
                  width: w as number,
                  height: h as number,
                  borderRadius: 22,
                  border: "4px solid #0F172A",
                  background: "linear-gradient(160deg, #6366F1, #EC4899)",
                  color: "#FFFFFF",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                  fontSize: 14,
                }}
              >
                <span>Portrait View</span>
                <span style={{ fontSize: 11, opacity: 0.8, marginTop: 4 }}>{lbl}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <KeynoteCaption text="“The desktop you’ve just seen is running on Android seventeen. For older Android versions, Edakes also offers screen mirroring.”" />
    </AbsoluteFill>
  );
};

/* ==========================================================================
   SCENE 15 (1:47 - 1:55 | Frames 6420 - 6900)
   “You already have the phone. Give it a desktop. Edakes. Download it for Windows.”
   ========================================================================== */
const Scene15EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Portrait handset and landscape window glide together into the overlapping shapes of the Edakes logo
  const lockProgress = spring({ frame: frame - 35, fps, config: { damping: 16 } });
  const leftX = interpolate(lockProgress, [0, 1], [-180, -18]);
  const rightX = interpolate(lockProgress, [0, 1], [180, 18]);

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", fontFamily: "Inter" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        {/* Morphing Portrait Phone + Landscape Desktop Window -> Edakes Overlapping Logo */}
        <div
          style={{
            position: "relative",
            width: 180,
            height: 150,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 24,
          }}
        >
          {/* Left Portrait Shape (Phone) */}
          <div
            style={{
              position: "absolute",
              width: 68,
              height: 118,
              borderRadius: 20,
              background: "linear-gradient(180deg, #635BFF 0%, #4338CA 100%)",
              transform: `translateX(${leftX}px)`,
              boxShadow: "0 20px 50px rgba(79, 70, 229, 0.35)",
            }}
          />
          {/* Right Landscape Shape (Desktop Window) */}
          <div
            style={{
              position: "absolute",
              width: 92,
              height: 96,
              borderRadius: 20,
              background: "linear-gradient(135deg, #C084FC 0%, #A855F7 50%, #EC4899 100%)",
              opacity: 0.92,
              transform: `translateX(${rightX}px)`,
              boxShadow: "0 20px 50px rgba(168, 85, 247, 0.35)",
            }}
          />
        </div>

        <div
          style={{
            fontSize: 64,
            fontWeight: 800,
            letterSpacing: -2.2,
            color: "#0F172A",
            marginBottom: 10,
          }}
        >
          You already have the phone. Give it a desktop.
        </div>

        <div
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: "#475569",
            marginBottom: 36,
          }}
        >
          Edakes
        </div>

        {/* Hold Download for Windows & edakes.ainot.site for the final two seconds */}
        <div
          style={{
            background: "#2563EB",
            color: "#FFFFFF",
            padding: "18px 42px",
            borderRadius: 999,
            fontSize: 22,
            fontWeight: 800,
            boxShadow: "0 20px 50px rgba(37, 99, 235, 0.35)",
            marginBottom: 18,
          }}
        >
          Download for Windows
        </div>

        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 20,
            fontWeight: 700,
            color: "#0F172A",
          }}
        >
          edakes.ainot.site
        </div>
      </div>

      <KeynoteCaption text="“You already have the phone. Give it a desktop. Edakes. Download it for Windows.”" />
    </AbsoluteFill>
  );
};

/* ==========================================================================
   MASTER 1:55 TIMELINE (6900 Frames @ 60fps)
   ========================================================================== */
export const EdakesFilm: React.FC = () => {
  return (
    <AbsoluteFill>
      <StudioBackdrop />

      {/* 0:00 - 0:07 (0 - 420) */}
      <Sequence from={0} durationInFrames={420}>
        <Scene01Emulators />
      </Sequence>

      {/* 0:07 - 0:14 (420 - 840) */}
      <Sequence from={420} durationInFrames={420}>
        <Scene02MeetEdakes />
      </Sequence>

      {/* 0:14 - 0:27 (840 - 1620) */}
      <Sequence from={840} durationInFrames={780}>
        <Scene03And04WindowWorkspace />
      </Sequence>

      {/* 0:27 - 0:36 (1620 - 2160) */}
      <Sequence from={1620} durationInFrames={540}>
        <Scene05AppsFilesMatchCut />
      </Sequence>

      {/* 0:36 - 0:45 (2160 - 2700) */}
      <Sequence from={2160} durationInFrames={540}>
        <Scene06MouseKeyboardAudio />
      </Sequence>

      {/* 0:45 - 0:54 (2700 - 3240) */}
      <Sequence from={2700} durationInFrames={540}>
        <Scene07PhoneFreeDualUse />
      </Sequence>

      {/* 0:54 - 1:03 (3240 - 3780) */}
      <Sequence from={3240} durationInFrames={540}>
        <Scene08InstallAndDebugging />
      </Sequence>

      {/* 1:03 - 1:12 (3780 - 4320) */}
      <Sequence from={3780} durationInFrames={540}>
        <Scene09WiredAndWireless />
      </Sequence>

      {/* 1:12 - 1:19 (4320 - 4740) */}
      <Sequence from={4320} durationInFrames={420}>
        <Scene10PhoneHotspotOffline />
      </Sequence>

      {/* 1:19 - 1:26 (4740 - 5160) */}
      <Sequence from={4740} durationInFrames={420}>
        <Scene11StartDesktopFlow />
      </Sequence>

      {/* 1:26 - 1:32 (5160 - 5520) */}
      <Sequence from={5160} durationInFrames={360}>
        <Scene12OfflineLocal />
      </Sequence>

      {/* 1:32 - 1:40 (5520 - 6000) */}
      <Sequence from={5520} durationInFrames={480}>
        <Scene13StopDesktopRecents />
      </Sequence>

      {/* 1:40 - 1:47 (6000 - 6420) */}
      <Sequence from={6000} durationInFrames={420}>
        <Scene14Android17VsMirroring />
      </Sequence>

      {/* 1:47 - 1:55 (6420 - 6900) */}
      <Sequence from={6420} durationInFrames={480}>
        <Scene15EndCard />
      </Sequence>
    </AbsoluteFill>
  );
};
