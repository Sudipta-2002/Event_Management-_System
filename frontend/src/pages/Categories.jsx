import { Link } from 'react-router-dom'
import PageShell from '../components/PageShell'
import { categories } from '../data/eventData'

function Categories() {
  return (
    <PageShell
      kicker="Browse by occasion"
      title="Event Categories"
      text="Each category has its own planning checklist, service team, and package set."
    >
      <div className="category-grid large">
        {categories.map((category) => (
          <Link className="category-tile" key={category.slug} to={`/packages?category=${category.name}`}>
            <img src={category.image} alt={`${category.name} event`} />
            <span>{category.name}</span>
            <p>{category.summary}</p>
          </Link>
        ))}
      </div>
    </PageShell>
  )
}

export default Categories
