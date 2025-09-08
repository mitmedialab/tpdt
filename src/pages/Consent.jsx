// src/pages/Consent.jsx
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { seedSessionMeta } from "../services/dataCapture";
import "../App.css";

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

  const [consent, setConsent] = useState(null);
  const [age, setAge] = useState("");
  const [industry, setIndustry] = useState("");
  const [roleChecks, setRoleChecks] = useState(() => Object.fromEntries(ROLES.map(r => [r,false])));
  const [otherRole, setOtherRole] = useState("");
  const [fam, setFam] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState(null);

  if (!csvUrl) {
    return (
      <div style={{maxWidth:720,margin:"80px auto",padding:"0 16px"}}>
        <p>Please select a deck first.</p>
        <button onClick={() => navigate("/home")}>Back</button>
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

    // create the single session doc and get its id
    const sessionId = await seedSessionMeta({
      deckId,
      deckName,
      ageRange: age,
      industry,            // <-- use the state value
      roles: rolesArray,   // <-- use the array you built
      familiarity: fam
    });

    // go to the game carrying the session id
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
    <div style={{maxWidth:720,margin:"80px auto",padding:"0 16px"}}>
      <h2>Consent to Participate</h2>

      {consent === null && (
        <>
          <p><strong>Purpose.</strong> We are studying how people design technology policy. If you consent, we’ll collect anonymous information about your choices in this game.</p>
          <p><strong>Voluntary & Private.</strong> Participation is voluntary. You may stop at any time. We do not collect names or emails; your data is stored with a random ID.</p>
          <div style={{display:"flex",gap:12,marginTop:16}}>
            <button onClick={() => setConsent(true)}>Yes, I consent</button>
            <button onClick={handleNo}>No, continue without data collection</button>
          </div>
        </>
      )}

      {consent === true && (
        <>
          <h3 style={{marginTop:24}}>Basic Information</h3>

          <label>Age</label><br />
          <select value={age} onChange={e=>setAge(e.target.value)}>
            <option value="">Select…</option>
            {AGE.map(a => <option key={a}>{a}</option>)}
          </select>

          <br /><label style={{marginTop:12,display:"inline-block"}}>Your industry</label><br />
          <select value={industry} onChange={e=>setIndustry(e.target.value)}>
            <option value="">Select…</option>
            {INDUSTRY.map(r => <option key={r}>{r}</option>)}
          </select>

          <div style={{marginTop:12}}>
            <label>What role do you most closely identify as? (check all that apply)</label>
            <div style={{display:"grid",gridTemplateColumns:"repeat(2,minmax(200px,1fr))",gap:8,marginTop:8}}>
              {ROLES.map(r => (
                <label key={r} style={{display:"flex",gap:8,alignItems:"center"}}>
                  <input
                    type="checkbox"
                    checked={roleChecks[r]}
                    onChange={e => setRoleChecks({...roleChecks, [r]: e.target.checked})}
                  />
                  {r}
                </label>
              ))}
            </div>
            <div style={{marginTop:8}}>
              <label>Other: </label>
              <input
                value={otherRole}
                onChange={e=>setOtherRole(e.target.value)}
                placeholder="Type another role"
                style={{width:"100%"}}
              />
            </div>
          </div>

          <br /><label style={{marginTop:12,display:"inline-block"}}>
            How familiar are you with {deckName}?
          </label><br />
          <select value={fam} onChange={e=>setFam(e.target.value)}>
            <option value="">Select…</option>
            {FAM.map(f => <option key={f}>{f}</option>)}
          </select>

          {err && <p style={{color:"crimson"}}>{err}</p>}
          <div style={{marginTop:16}}>
            <button disabled={busy} onClick={handleBegin}>{busy ? "Starting…" : "Begin"}</button>
          </div>
        </>
      )}
    </div>
  );
}