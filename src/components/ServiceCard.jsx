
import { useState } from 'react'

function ServiceCard({ division }) {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <article className="service-card">

      <div className="service-icon">
        {division.icon}
      </div>

      <h3>{division.title}</h3>

      <p>{division.description}</p>

      {isExpanded && (
        <p className="service-details">
          Discover how M2 Technologies explores {division.title}
          to develop innovative solutions and solve real-world
          challenges through technology.
        </p>
      )}

      <button
        className="card-link"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        {isExpanded ? 'Show less ↑' : 'Learn more →'}
      </button>

    </article>
  )
}

export default ServiceCard

