// src/pages/Consent.jsx
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { seedSessionMeta } from "../services/dataCapture";
import "../App.css";
import styles from "./Consent.module.css";
import SiteHeader from "../components/SiteHeader";
import SiteLogo from "../components/SiteLogo";
import logo from "../assets/logo.png";

const AGE = ["Under 18","18–24","25–34","35–44","45–54","55–64","65+"];
const INDUSTRY = [
  "Education/Academic Institution",
  "Technology",
  "Healthcare & Social Services",
  "Business & Professional Services",
  "Public Sector & Nonprofit",
  "Creative & Media",
  "Other"
];
const ROLES = [
  "Engineer",
  "Software Developer",
  "Project Manager",
  "UX/UI Designer",
  "Educator",
  "Administrator",
  "Lawyer",
  "Policymaker",
  "Researcher"
];
const FAM = ["Very unfamiliar","Unfamiliar","Somewhat familiar","Familiar","Very familiar"];

export default function Consent() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const deckName = state?.deckName;
  const csvUrl   = state?.csvUrl;
  const deckId   = (deckName || "")
    .toLowerCase().replace(/\s+/g,"").replace(/[^a-z0-9_-]/g,"");

  const [consent, setConsent]   = useState(null);
  const [age, setAge]           = useState("");
  const [industry, setIndustry] = useState("");
  const [roleChecks, setRoleChecks] = useState(() =>
    Object.fromEntries(ROLES.map(r => [r,false]))
  );
  const [otherRole, setOtherRole] = useState("");
  const [fam, setFam] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState(null);

  if (!csvUrl) {
    return (
      <div className={`${styles.pageOverlay} pageWithHeader`}>
        <SiteHeader />
        <SiteLogo src={logo} alt="Technology Policy Design Toolkit" />
        <div className={styles.formWrap}>
          <div className={styles.panel}>
            <p>Please select a deck first.</p>
            <div className={styles.buttonsRowCenter}>
              <button className={styles.button} onClick={() => navigate("/home")}>Back</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const rolesArray = [
    ...Object.entries(roleChecks).filter(([,v]) => v).map(([k]) => k),
    ...(otherRole.trim() ? [otherRole.trim()] : [])
  ];

  const goGame = (sessionId) =>
    navigate("/game", { state: { csvUrl, deckName, sessionId } });

  const handleNo = () => goGame(undefined);

  const handleBegin = async () => {
    setErr(null);

    if (!age || !industry || rolesArray.length === 0 || !fam) {
      setErr("Please complete all fields.");
      return;
    }
    if (age === "Under 18") {
      alert("We only collect data from adults. You can still play, but we won’t collect any data.");
      goGame(undefined);
      return;
    }

    try {
      setBusy(true);
      const sessionId = await seedSessionMeta({
        deckId,
        deckName,
        ageRange: age,
        industry,
        roles: rolesArray,
        familiarity: fam
      });
      goGame(sessionId);
    } catch (e) {
      console.error(e);
      setErr("Could not start data collection. You can still play without data collection.");
      goGame(undefined);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className={`${styles.pageOverlay} pageWithHeader`}>
      <SiteHeader />
      <SiteLogo src={logo} alt="Technology Policy Design Toolkit" />

      <div className={styles.formWrap}>
        <h2 className={styles.title}>Consent to Participate</h2>

        {consent === null && (
          <div className={styles.panel}>
            <p><strong>Purpose.</strong> We are studying how people design technology policy. If you consent, we’ll collect anonymous information about your choices in this game.</p>
            <p><strong>Voluntary & Private.</strong> Participation is voluntary. You may stop at any time. We do not collect names or emails; your data is stored with a random ID.</p>

            <div className={styles.buttonsRowCenter}>
              <button
                className={`${styles.button} ${styles.yes}`}
                onClick={() => setConsent(true)}
              >
                Yes, I consent
              </button>
              <button
                className={`${styles.button} ${styles.no}`}
                onClick={handleNo}
              >
                No, continue without data
              </button>
            </div>
          </div>
        )}

        {consent === true && (
          <div className={styles.panel}>
            <h3 className={styles.subtitle}>Basic Information</h3>

            <div className={styles.field}>
              <label className={styles.label}>Age</label>
              <select className={styles.select} value={age} onChange={e=>setAge(e.target.value)}>
                <option value="">Select…</option>
                {AGE.map(a => <option key={a}>{a}</option>)}
              </select>
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Your industry</label>
              <select className={styles.select} value={industry} onChange={e=>setIndustry(e.target.value)}>
                <option value="">Select…</option>
                {INDUSTRY.map(r => <option key={r}>{r}</option>)}
              </select>
            </div>

            <div className={styles.field}>
              <label className={styles.label}>What role do you most closely identify as? <span className={styles.muted}>(check all that apply)</span></label>
              <div className={styles.rolesGrid}>
                {ROLES.map(r => (
                  <label key={r} className={styles.checkboxRow}>
                    <input
                      type="checkbox"
                      checked={roleChecks[r]}
                      onChange={e => setRoleChecks({...roleChecks, [r]: e.target.checked})}
                    />
                    <span>{r}</span>
                  </label>
                ))}
              </div>
              <input
                className={styles.input}
                value={otherRole}
                onChange={e=>setOtherRole(e.target.value)}
                placeholder="Other role (optional)"
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>How familiar are you with {deckName}?</label>
              <select className={styles.select} value={fam} onChange={e=>setFam(e.target.value)}>
                <option value="">Select…</option>
                {FAM.map(f => <option key={f}>{f}</option>)}
              </select>
            </div>

            {err && <p className={styles.err}>{err}</p>}
            <div className={styles.buttonsRowCenter}>
              <button
                className={`${styles.button} ${styles.no}`}
                disabled={busy}
                onClick={handleBegin}
              >
                {busy ? "Starting…" : "Begin"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}