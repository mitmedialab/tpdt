export default function SiteLogo({ src, alt = "Logo" }) {
  return (
    <div className="siteLogoWrap">
      <img src={src} alt={alt} className="siteLogo" />
    </div>
  );
}