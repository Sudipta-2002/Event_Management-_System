import { Link } from 'react-router-dom'
import { BadgeIndianRupee, Users } from 'lucide-react'
import { currency } from '../utils/currency'

function PackageCard({ item }) {
  return (
    <article className="package-card">
      <img src={item.image} alt={item.title} />
      <div className="package-body">
        <span className="chip">{item.category}</span>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <div className="package-meta">
          <span>
            <BadgeIndianRupee size={17} /> {currency.format(item.price)}
          </span>
          <span>
            <Users size={17} /> {item.guests}
          </span>
        </div>
        <Link className="button button-dark full" to={`/packages/${item.id}`}>
          View Details
        </Link>
      </div>
    </article>
  )
}

export default PackageCard
