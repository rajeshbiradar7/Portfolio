import { useState } from 'react'
import { FiLink, FiCheck } from 'react-icons/fi'
import './AnchorLink.css'

export default function AnchorLink({ id, label }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    const url = `${window.location.origin}${window.location.pathname}#${id}`
    navigator.clipboard.writeText(url)
    window.history.replaceState(null, '', `#${id}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <button
      type="button"
      className={`section-anchor-btn ${copied ? 'copied' : ''}`}
      onClick={handleCopy}
      aria-label={`Copy link to ${label}`}
      title={copied ? 'Link copied!' : `Copy link to #${id}`}
    >
      {copied ? <FiCheck size={15} /> : <FiLink size={15} />}
    </button>
  )
}
