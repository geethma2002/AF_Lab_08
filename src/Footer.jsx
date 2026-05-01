function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <p>© {currentYear} Geethma Dias. All rights reserved.</p>
      <ul className="footer-links">
        <li>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </li>
        <li>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </li>
        <li>
          <a href="https://x.com" target="_blank" rel="noopener noreferrer">
            X
          </a>
        </li>
      </ul>
    </footer>
  )
}

export default Footer
