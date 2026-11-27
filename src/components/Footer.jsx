
export default function Footer() {
  return (
    <footer className="footer">
      <a href="#home" className="footer-logo">IL.</a>

      <span>Designed & developed by Ivan Lopes.</span>

      <a href="#home" className="back-top">BACK TO TOP ↑</a>

      <span className="copyright">
        © {new Date().getFullYear()} — All rights reserved.
      </span>
    </footer>
  );
}
