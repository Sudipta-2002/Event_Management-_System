import { Link } from 'react-router-dom'
import { CalendarDays, CheckCircle2, ChevronRight, MessageCircle, Sparkles, UserPlus, Users } from 'lucide-react'
import ChatbotPanel from '../components/ChatbotPanel'
import Footer from '../components/Footer'
import PackageCard from '../components/PackageCard'
import SectionHead from '../components/SectionHead'
import { Stat } from '../components/Stats'
import { categories } from '../data/eventData'

function Home({ packages }) {
  const featured = packages.slice(0, 3)

  return (
    <>
      <section className="hero-section">
        <div className="hero-media" aria-hidden="true" />
        <div className="hero-content">
          <span className="eyebrow">
            <Sparkles size={16} /> Premium events, planned end to end
          </span>
          <h1>StarVnt</h1>
          <p>
            Book wedding, corporate, birthday, and concert packages with transparent pricing, quick enquiry,
            and managed service from first call to final guest exit.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/packages">
              View Packages <ChevronRight size={18} />
            </Link>
            <Link className="button button-light" to="/register">
              <UserPlus size={18} /> Create Account
            </Link>
          </div>
        </div>
      </section>

      <section className="section-shell stats-band">
        <Stat icon={CalendarDays} value="850+" label="Events managed" />
        <Stat icon={Users} value="1.2L" label="Guests hosted" />
        <Stat icon={CheckCircle2} value="96%" label="Approval rate" />
        <Stat icon={MessageCircle} value="24/7" label="Booking support" />
      </section>

      <section className="section-shell">
        <SectionHead title="Event Categories" text="Choose the event type and browse packages tuned for that workflow." />
        <div className="category-grid">
          {categories.map((category) => (
            <Link className="category-tile" key={category.slug} to={`/packages?category=${category.name}`}>
              <img src={category.image} alt={`${category.name} event`} />
              <span>{category.name}</span>
              <p>{category.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-shell">
        <SectionHead title="Featured Packages" text="Popular packages with details, inclusions, and direct booking." />
        <div className="package-grid">
          {featured.map((item) => (
            <PackageCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <ChatbotPanel />
      <Footer />
    </>
  )
}

export default Home
