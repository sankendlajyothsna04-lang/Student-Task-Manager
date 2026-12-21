import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Rocket, Target } from 'lucide-react';

function About() {
  return (
    <div className="page-container">
      <div className="page-header">
        <div className="page-header-text">
          <h1>About Student Task Manager</h1>
          <p className="page-subtitle">
            A centralized productivity workspace designed for modern students.
          </p>
        </div>
      </div>

      <div className="about-grid">
        <section className="about-card">
          <div className="about-card-icon about-icon-indigo">
            <BookOpen size={22} />
          </div>
          <h2>Project Overview</h2>
          <p>
            Student Task Manager is a starter productivity application built for the RepoRevive
            90-minute development sprint. It provides a centralized place for students to track
            assignments, examinations, projects, learning goals, and personal tasks.
          </p>
        </section>

        <section className="about-card">
          <div className="about-card-icon about-icon-blue">
            <Target size={22} />
          </div>
          <h2>Problem Statement</h2>
          <p>
            Students often track coursework, exam dates, project milestones, and daily reminders
            across separate apps and notes. This project aims to unify those workflows into one
            simple interface.
          </p>
        </section>

        <section className="about-card">
          <div className="about-card-icon about-icon-purple">
            <Rocket size={22} />
          </div>
          <h2>Starter Status</h2>
          <p>
            This repository intentionally ships with basic layout, navigation, and sample data.
            Core task persistence, filtering, editing, deletion, validation, and dynamic statistics
            are left incomplete with TODO markers for sprint participants.
          </p>
        </section>
      </div>

      <div className="about-highlight">
        <div>
          <h3>Ready to explore your tasks?</h3>
          <p>Jump into your task directory or create a new task to get started.</p>
        </div>
        <div className="quick-nav-links">
          <Link to="/tasks" className="btn-primary">
            Explore All Tasks <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default About;
