import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer-hello">Say hello.</p>
        <a className="footer-email" href="mailto:meganrm@gmail.com">meganrm@gmail.com</a>
      </div>
      <div className="container footer-inner">
        <span>Megan Riel-Mehan · Seattle</span>
        <div className="footer-links">
          <Link href="/work">Work</Link>
          <Link href="/notebook">Notebook</Link>
          <Link href="/about">About</Link>
          <a href="https://github.com/meganrm" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/meganrielmehan/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://instagram.com/meganmerica" target="_blank" rel="noopener noreferrer">Instagram</a>
        </div>
      </div>
    </footer>
  )
}
