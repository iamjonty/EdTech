import React from 'react'

export default function CourseCard({ title, description }) {
  return (
    <article className="course-card">
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="actions">
        <button>View</button>
        <button className="secondary">Enroll</button>
      </div>
    </article>
  )
}
