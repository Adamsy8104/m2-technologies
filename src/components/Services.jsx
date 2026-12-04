
import { useState } from 'react'
import ServiceCard from './ServiceCard'

function Services({ divisions }) {
  const [activeCategory, setActiveCategory] = useState('All')

  const categories = [
    'All',
    'Artificial Intelligence',
    'Software Engineering',
    'Cybersecurity',
    'Web Development',
    'Robotics & IoT',
    'Research & Innovation'
  ]

  const filteredDivisions =
    activeCategory === 'All'
      ? divisions
      : divisions.filter(
          (division) => division.title === activeCategory
        )

  return (
    <section className="services" id="services">

      <p className="section-label">
        WHAT WE EXPLORE
      </p>

      <h2>Our Technology Divisions</h2>

      <p className="services-intro">
        Exploring the technologies shaping the future.
      </p>

      <div className="service-filters">
        {categories.map((category) => (
          <button
            key={category}
            className={
              activeCategory === category
                ? 'filter-button active'
                : 'filter-button'
            }
            onClick={() => setActiveCategory(category)}
          >
            {category === 'All' ? 'All Services' : category}
          </button>
        ))}
      </div>

      <div className="service-grid">

        {filteredDivisions.map((division) => (
          <ServiceCard
            key={division.title}
            division={division}
          />
        ))}

      </div>

    </section>
  )
}

export default Services
	

