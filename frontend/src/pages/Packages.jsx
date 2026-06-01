import { useState } from 'react'
import { Search } from 'lucide-react'
import PackageCard from '../components/PackageCard'
import PageShell from '../components/PageShell'
import { categories } from '../data/eventData'

function Packages({ packages }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')

  const filtered = packages.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category
    const matchesSearch = `${item.title} ${item.category}`.toLowerCase().includes(query.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <PageShell
      kicker="Packages"
      title="Find the right event plan"
      text="Filter by event type, compare pricing, and open a package to send a booking request."
    >
      <div className="toolbar">
        <label className="search-box">
          <Search size={18} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search packages" />
        </label>
        <div className="segmented">
          {['All', ...categories.map((item) => item.name)].map((item) => (
            <button className={category === item ? 'active' : ''} type="button" key={item} onClick={() => setCategory(item)}>
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="package-grid">
        {filtered.map((item) => (
          <PackageCard key={item.id} item={item} />
        ))}
      </div>
    </PageShell>
  )
}

export default Packages
