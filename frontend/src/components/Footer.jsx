import { Mail, MapPin, Phone } from 'lucide-react'

function Footer() {
  return (
    <footer className="footer">
      <div className="brand">
        <span className="brand-mark">S</span>
        <span>
          StarVnt
          <small>Event Booking</small>
        </span>
      </div>
      <div>
        <span><Phone size={16} /> +91 90000 11122</span>
        <span><Mail size={16} /> hello@starvnt.com</span>
        <span><MapPin size={16} /> Mumbai, India</span>
      </div>
    </footer>
  )
}

export default Footer
