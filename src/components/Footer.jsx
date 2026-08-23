import { FiGithub, FiLinkedin } from 'react-icons/fi'
import './Footer.css'

const socials = [
  { icon: <FiGithub size={16} />, label: 'GitHub', href: 'https://github.com/rajeshbiradar7' },
  { icon: <FiLinkedin size={16} />, label: 'LinkedIn', href: 'https://linkedin.com/in/rajeshbiradar' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-socials">
          {socials.map(social => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="footer-social-link"
              aria-label={social.label}
            >
              {social.icon}
            </a>
          ))}
        </div>
        <a href="https://github.com/rajeshbiradar7" target="_blank" rel="noreferrer" className="footer-credit">
          <span>Rajesh Kumar — Software engineer</span>
        </a>
      </div>
    </footer>
  )
}
