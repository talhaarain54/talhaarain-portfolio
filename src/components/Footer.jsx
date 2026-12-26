import { PROFILE } from "../data/content.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__row">
        <span>© {new Date().getFullYear()} {PROFILE.name}</span>
        <a href="#home">Back to top</a>
      </div>
    </footer>
  );
}
