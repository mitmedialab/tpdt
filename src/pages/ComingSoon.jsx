// src/pages/ComingSoon.jsx
import SiteHeader from "../components/SiteHeader";
import SiteLogo from "../components/SiteLogo";
import styles from "./ComingSoon.module.css";
import logo from "../assets/logo.png";

export default function ComingSoon() {
  return (
    <div className={`${styles.pageOverlay} pageWithHeader`}>
      <SiteHeader />
      <div className={styles.pageShell}>
        <SiteLogo src={logo} alt="Technology Policy Design Toolkit" />
        <div className={styles.card}>
          <h1>Coming Soon</h1>
        </div>
      </div>
    </div>
  );
}
