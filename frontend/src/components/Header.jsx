import React from 'react'

export default function Header() {
  return (
    <header className="site-header">
      <div className="container">
        <div className="logo">EdTech</div>
        <nav>
          <a href="#courses">Courses</a>
          <a href="#about">About</a>
          <a href="#login" className="btn">Log in</a>
        </nav>
      </div>
    </header>
  )
}
