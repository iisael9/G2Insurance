import React from "react";

interface EmailTemplateProps {
  name: string;
  email: string;
  phone: string;
  insurance: string;
  message: string;
  smsConsent: boolean;
  submittedAt: string;
  source: string;
}

const EmailTemplate: React.FC<EmailTemplateProps> = ({
  name,
  email,
  phone,
  insurance,
  message,
  smsConsent,
  submittedAt,
  source,
}) => {
  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        maxWidth: "600px",
        margin: "0 auto",
        padding: "20px",
        backgroundColor: "#f1ece5",
        border: "1px solid #e2dbd2",
      }}
    >
      <header style={{ backgroundColor: "#c8202b", color: "#ffffff", padding: "14px 16px" }}>
        <h1 style={{ margin: "0", fontSize: "20px", letterSpacing: "0.04em", textTransform: "uppercase" }}>
          New Quote Request
        </h1>
      </header>

      <section style={{ padding: "20px", backgroundColor: "#ffffff" }}>
        <h2 style={{ color: "#c8202b", fontSize: "16px", margin: "0 0 12px", textTransform: "uppercase" }}>
          Contact information
        </h2>
        <p style={{ margin: "6px 0" }}>
          <strong>Name:</strong> {name}
        </p>
        <p style={{ margin: "6px 0" }}>
          <strong>Email:</strong> {email}
        </p>
        <p style={{ margin: "6px 0" }}>
          <strong>Phone:</strong> {phone}
        </p>
        <p style={{ margin: "6px 0" }}>
          <strong>Coverage requested:</strong> {insurance}
        </p>

        <h2 style={{ color: "#c8202b", fontSize: "16px", margin: "24px 0 12px", textTransform: "uppercase" }}>
          Message
        </h2>
        <p style={{ fontStyle: "italic", color: "#3a332d", whiteSpace: "pre-wrap" }}>{message}</p>

        <div style={{ marginTop: "24px", padding: "14px", backgroundColor: "#fbf9f6", border: "1px solid #e2dbd2" }}>
          <h2 style={{ color: "#c8202b", fontSize: "16px", margin: "0 0 10px", textTransform: "uppercase" }}>
            SMS consent record
          </h2>
          <p style={{ margin: "6px 0" }}>
            <strong>Consent choice:</strong>{" "}
            {smsConsent ? "Opted in (checkbox checked)" : "Not provided (checkbox unchecked)"}
          </p>
          <p style={{ margin: "6px 0" }}>
            <strong>Recorded at:</strong> {submittedAt}
          </p>
          <p style={{ margin: "6px 0" }}>
            <strong>Submitted from:</strong> {source}
          </p>
          <p style={{ margin: "10px 0 0", fontSize: "12px", color: "#6b6259", lineHeight: "1.5" }}>
            Consent language shown: &ldquo;I agree to receive SMS messages from Guide 2 Business
            &amp; Auto Insurance Services LLC regarding insurance quotes, policy updates, renewals,
            payment reminders and customer service. Messaging frequency may vary. Message and data
            rates may apply. Text STOP to opt out or HELP for assistance. Consent is not a condition
            of purchase.&rdquo;
          </p>
        </div>

        <footer
          style={{
            marginTop: "28px",
            borderTop: "1px solid #e2dbd2",
            paddingTop: "12px",
            textAlign: "center",
            color: "#6b6259",
            fontSize: "13px",
            lineHeight: "1.6",
          }}
        >
          <p style={{ margin: "4px 0" }}>G2 Business &amp; Auto Insurance</p>
          <p style={{ margin: "4px 0" }}>3350 Shelby St, Ste 200, Ontario, CA 91764</p>
          <p style={{ margin: "4px 0" }}>veronica@getg2insurance.com | (909) 493-3220</p>
        </footer>
      </section>
    </div>
  );
};

export default EmailTemplate;
