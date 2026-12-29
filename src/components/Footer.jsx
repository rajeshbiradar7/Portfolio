import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import './Footer.css'

const socials = [
  { icon: <FiGithub size={16} />, label: 'GitHub', href: 'https://github.com/rajeshbiradar7' },
  { icon: <FiLinkedin size={16} />, label: 'LinkedIn', href: 'https://linkedin.com/in/rajeshbiradar' },
  { icon: <FiMail size={16} />, label: 'Email', href: 'mailto:rajeshbiradar8@gmail.com' },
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
              target={social.href.startsWith('http') ? '_blank' : undefined}
              rel={social.href.startsWith('http') ? 'noreferrer' : undefined}
              className="footer-social-link"
              aria-label={social.label}
            >
              {social.icon}
            </a>
          ))}
        </div>
        <span className="footer-credit">
          Rajesh Kumar · Software Developer &amp; Tester
        </span>
      </div>
    </footer>
  )
}
