import Header from "@/components/Header";
import Link from "next/link";

export default function About() {
  return (
    <>
      <Header />
      <div
        style={{
          paddingTop: "var(--header-h)",
          maxWidth: "680px",
          margin: "0 auto",
          padding: "60px 24px",
        }}
      >
        <div
          style={{
            marginBottom: "40px",
            paddingBottom: "32px",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              fontSize: "12px",
              fontWeight: 500,
              color: "var(--accent)",
              background: "var(--accent-light)",
              border: "1px solid var(--accent-subtle)",
              padding: "3px 10px",
              borderRadius: "20px",
              marginBottom: "16px",
            }}
          >
            About
          </div>
          <h1
            style={{
              fontFamily: "Literata, Georgia, serif",
              fontSize: "32px",
              fontWeight: 600,
              letterSpacing: "-0.5px",
              lineHeight: 1.3,
              marginBottom: "16px",
            }}
          >
            About Intune Asia
          </h1>
          <p
            style={{
              fontSize: "16px",
              color: "var(--text-secondary)",
              lineHeight: 1.7,
            }}
          >
            This blog is written by a Microsoft Escalation Engineer specializing
            in Intune, Entra ID, Windows, and Azure. Every post comes from a
            real case, a real error, or a real architectural question from the
            field.
          </p>
        </div>

        <div
          style={{
            fontSize: "15px",
            lineHeight: 1.8,
            color: "var(--text-primary)",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <p>
            Most Microsoft documentation tells you <em>what</em> things do. This
            blog tells you <em>why</em> they break and <em>how</em> to actually
            fix them — with real commands, real Graph API queries, and real
            PowerShell.
          </p>
          <p>
            Topics covered include Intune enrollment failures, Hybrid AAD Join
            edge cases, Conditional Access policy design, Entra ID identity
            protection, Windows Autopilot, and Microsoft Graph automation.
          </p>
          <p>
            If you work in endpoint management, identity, or Microsoft cloud
            infrastructure — this blog is for you.
          </p>
          <div
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "10px",
              padding: "24px",
              marginTop: "12px",
            }}
          >
            <h3
              style={{ fontSize: "15px", fontWeight: 600, marginBottom: "8px" }}
            >
              Get in touch
            </h3>
            <p
              style={{
                fontSize: "14px",
                color: "var(--text-secondary)",
                lineHeight: 1.6,
              }}
            >
              Have a case you&apos;d like me to write about? Found an error in a
              post? Reach out on{" "}
              <a
                href="https://www.linkedin.com/in/furqaanmaqbool/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--accent)" }}
              >
                LinkedIn
              </a>{" "}
              or{" "}
              <a
                href="https://github.com/furqaanamaqbool"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--accent)" }}
              >
                GitHub
              </a>
              .
            </p>
          </div>
        </div>

        <div style={{ marginTop: "40px" }}>
          <Link
            href="/"
            style={{
              fontSize: "14px",
              color: "var(--accent)",
              textDecoration: "none",
              fontWeight: 500,
            }}
          >
            ← Back to all posts
          </Link>
        </div>
      </div>

      <footer className="footer">
        <p>
          © {new Date().getFullYear()} Intune Asia · Built for engineers, by
          engineers
        </p>
        <div className="footer-links">
          <a
            href="https://www.linkedin.com/in/furqaanmaqbool/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/furqaanamaqbool"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <Link href="/">Blog</Link>
        </div>
      </footer>
    </>
  );
}
