export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} Mateusz Nawrowski</span>
        <span>Designed & built with React</span>
      </div>
    </footer>
  );
}
