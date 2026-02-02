import React from 'react'
import Header from '../components/Header'
import CourseCard from '../components/CourseCard'

const sampleCourses = [
  { id: 1, title: 'Intro to Python', desc: 'Learn Python basics and workflows for AI.' },
  { id: 2, title: 'Spring Boot Fundamentals', desc: 'Build REST APIs with Spring Boot.' },
  { id: 3, title: 'React for Beginners', desc: 'Create interactive UIs with React + Vite.' }
]

export default function Home() {
  return (
    <div>
      <Header />
      <main className="home-container">
        <section className="hero">
          <h1>Welcome to EdTech</h1>
          <p>Learn, build, and integrate AI-powered educational experiences.</p>
        </section>

        <section className="courses">
          <h2>Featured courses</h2>
          <div className="course-list">
            {sampleCourses.map(c => (
              <CourseCard key={c.id} title={c.title} description={c.desc} />
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
