import { profile } from "@/lib/profile";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>© 2026 {profile.name}</p>
        <p>Software Engineering • Quantum Machine Learning &amp; AI Research</p>
      </div>
    </footer>
  );
}
