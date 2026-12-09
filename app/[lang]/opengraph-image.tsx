import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Manuela Henao Duque — Full Stack Developer";

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const role =
    lang === "en" ? "Full Stack Developer" : "Desarrolladora Full Stack";

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          backgroundColor: "#0d0a14",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(168,85,247,0.35), transparent 45%), radial-gradient(circle at 10% 90%, rgba(217,70,239,0.25), transparent 45%)",
          color: "#ece9f6",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
            marginBottom: 28,
          }}
        >
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: 9999,
              border: "4px solid #a855f7",
              backgroundImage:
                "linear-gradient(135deg, #3b1d7a, #7c3aed 60%, #d946ef)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 48,
              fontWeight: 700,
              color: "#ffffff",
            }}
          >
            M
          </div>
          <div style={{ fontSize: 30, color: "#a49cbe" }}>
            Medellín, Colombia
          </div>
        </div>

        <div
          style={{
            fontSize: 76,
            fontWeight: 700,
            lineHeight: 1.1,
            marginBottom: 20,
          }}
        >
          Manuela Henao Duque
        </div>

        <div
          style={{
            fontSize: 40,
            fontWeight: 600,
            backgroundImage:
              "linear-gradient(90deg, #a855f7, #d946ef)",
            backgroundClip: "text",
            color: "transparent",
            marginBottom: 32,
          }}
        >
          {role}
        </div>

        <div style={{ fontSize: 30, color: "#a49cbe" }}>
          React · Next.js · Node.js · TypeScript · AI
        </div>
      </div>
    ),
    size,
  );
}
