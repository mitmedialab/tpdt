// src/components/SiteHeader.jsx
import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../App.css";

export default function SiteHeader() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const is = (p) => (pathname.startsWith(p) ? " headerButtonActive" : "");

  return (
    <header className="fixedHeader">
      <div className="siteHeaderBar">
        <button className={"headerButton" + is("/about")} onClick={() => navigate("/about")}>About</button>
        <button className={"headerButton" + is("/home")} onClick={() => navigate("/home")}>Try the Toolkit</button>
        <button className={"headerButton" + is("/download")} onClick={() => navigate("/download")}>Download Cards</button>
      </div>
    </header>
  );
}