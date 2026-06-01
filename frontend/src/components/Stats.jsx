export function Stat({ icon: Icon, value, label }) {
  return (
    <div className="stat">
      <Icon size={22} />
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  )
}

export function Fact({ icon: Icon, label, value }) {
  return (
    <div className="fact">
      <Icon size={20} />
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  )
}

export function AdminStat({ icon: Icon, value, label }) {
  return (
    <div className="admin-stat">
      <Icon size={22} />
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  )
}
