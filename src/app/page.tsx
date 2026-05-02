import React from 'react';
import { Metadata } from 'next';

export default function Portfolio() {
  return (
    <main>
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>
      
      {/* Hero Section */}
      <section id="hero" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '4rem' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '900px' }}>
          <div style={{ display: 'inline-block', padding: '0.5rem 1.5rem', background: 'rgba(99, 102, 241, 0.1)', border: '1px solid var(--accent-primary)', borderRadius: '50px', color: 'var(--accent-primary)', fontWeight: 600, marginBottom: '2rem', fontSize: '0.9rem', letterSpacing: '1px', textTransform: 'uppercase' }}>
            Available for New Opportunities
          </div>
          <h1 style={{ fontSize: 'clamp(3rem, 5vw, 5rem)', marginBottom: '1.5rem', lineHeight: 1.1 }}>
            Crafting Digital <span className="text-gradient">Experiences</span> That Drive Business Growth
          </h1>
          <h2 style={{ fontSize: 'clamp(1.1rem, 2vw, 1.5rem)', color: 'var(--text-secondary)', marginBottom: '2.5rem', fontWeight: 400, maxWidth: '750px', margin: '0 auto 2.5rem', lineHeight: 1.6 }}>
            I am <strong style={{ color: 'white' }}>Purvanshu Kamdar</strong>, a UI/Frontend Architect specializing in transforming complex enterprise requirements into intuitive, high-performance web applications.
          </h2>
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="#case-studies" className="btn btn-primary">View Featured Work</a>
            <a href="mailto:purvanshu.kamdar@gmail.com" className="btn btn-secondary">Let's Talk Business</a>
          </div>
          
          <div style={{ marginTop: '5rem', display: 'flex', justifyContent: 'center', gap: '4rem', color: 'var(--text-secondary)', borderTop: '1px solid var(--border-color)', paddingTop: '3rem', flexWrap: 'wrap' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'Outfit' }}>12+</div>
              <div style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Years Experience</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'Outfit' }}>30+</div>
              <div style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Enterprise Projects</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'Outfit' }}>100%</div>
              <div style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Delivery Success</div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition / Services Section */}
      <section id="expertise" style={{ backgroundColor: 'rgba(0,0,0,0.3)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 className="section-title" style={{ marginBottom: '1rem' }}>My <span className="text-gradient">Expertise</span></h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>Delivering comprehensive frontend solutions that bridge the gap between design vision and technical execution.</p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
            <div className="glass-card" style={{ padding: '2.5rem' }}>
              <div style={{ width: '50px', height: '50px', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', color: 'var(--accent-primary)', fontSize: '1.5rem' }}>
                🚀
              </div>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>Frontend Architecture</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Designing scalable, maintainable, and highly performant frontend architectures for enterprise applications using React and Next.js.</p>
              <ul style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', listStyle: 'none' }}>
                <li style={{ marginBottom: '0.5rem' }}>✓ Component Driven Development</li>
                <li style={{ marginBottom: '0.5rem' }}>✓ State Management Strategies</li>
                <li style={{ marginBottom: '0.5rem' }}>✓ Micro-frontends Implementation</li>
              </ul>
            </div>

            <div className="glass-card" style={{ padding: '2.5rem' }}>
              <div style={{ width: '50px', height: '50px', background: 'rgba(168, 85, 247, 0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', color: 'var(--accent-secondary)', fontSize: '1.5rem' }}>
                ⚡
              </div>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>Performance Optimization</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Auditing and refactoring legacy applications to meet modern core web vitals, drastically improving user retention and SEO.</p>
              <ul style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', listStyle: 'none' }}>
                <li style={{ marginBottom: '0.5rem' }}>✓ Angular to React Migrations</li>
                <li style={{ marginBottom: '0.5rem' }}>✓ Bundle Size Reduction</li>
                <li style={{ marginBottom: '0.5rem' }}>✓ Rendering Optimization (SSR/SSG)</li>
              </ul>
            </div>

            <div className="glass-card" style={{ padding: '2.5rem' }}>
              <div style={{ width: '50px', height: '50px', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', color: 'var(--accent-primary)', fontSize: '1.5rem' }}>
                🤖
              </div>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>AI Integration & Leadership</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Leveraging Generative AI tools to accelerate development workflows and leading teams to successful, on-time deliveries.</p>
              <ul style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', listStyle: 'none' }}>
                <li style={{ marginBottom: '0.5rem' }}>✓ Copilot & LLM Workflows</li>
                <li style={{ marginBottom: '0.5rem' }}>✓ Agile Team Mentorship</li>
                <li style={{ marginBottom: '0.5rem' }}>✓ CI/CD Pipeline Automation</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies / Featured Work Section */}
      <section id="case-studies">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <h2 className="section-title" style={{ marginBottom: '1rem' }}>Featured <span className="text-gradient">Case Studies</span></h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>A selection of high-impact enterprise transformations I've architected and delivered.</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
            {/* Case Study 1 */}
            <div className="glass-card" style={{ display: 'flex', flexWrap: 'wrap', gap: '3rem', padding: '3rem', position: 'relative', overflow: 'hidden' }}>
              <div style={{ flex: '1 1 400px', zIndex: 1 }}>
                <div style={{ color: 'var(--accent-primary)', fontWeight: 600, marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.9rem' }}>Finance Domain • Citicorp</div>
                <h3 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Forecast Funding Platform Modernization</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '1.1rem' }}>
                  Spearheaded the complex migration of a critical financial platform from Angular to React, fundamentally transforming how analysts interact with forecasting tools.
                </p>
                <div style={{ marginBottom: '2rem' }}>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '0.8rem' }}>Business Impact:</h4>
                  <ul style={{ color: 'var(--text-secondary)', paddingLeft: '1.2rem' }}>
                    <li style={{ marginBottom: '0.5rem' }}>Delivered multiple high-stakes modules (Reports, AV, Payment, HVC) ensuring zero downtime.</li>
                    <li style={{ marginBottom: '0.5rem' }}>Integrated Generative AI workflows, reducing development cycles by 30%.</li>
                    <li style={{ marginBottom: '0.5rem' }}>Trained and upskilled cross-functional scrum teams on modern React paradigms.</li>
                  </ul>
                </div>
                <div className="skills-grid" style={{ justifyContent: 'flex-start' }}>
                  <span className="skill-tag">React</span>
                  <span className="skill-tag">Next.js</span>
                  <span className="skill-tag">Angular</span>
                  <span className="skill-tag">TypeScript</span>
                </div>
              </div>
            </div>

            {/* Case Study 2 */}
            <div className="glass-card" style={{ display: 'flex', flexWrap: 'wrap', gap: '3rem', padding: '3rem', position: 'relative', overflow: 'hidden' }}>
              <div style={{ flex: '1 1 400px', zIndex: 1 }}>
                <div style={{ color: 'var(--accent-secondary)', fontWeight: 600, marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.9rem' }}>Advisory & Tools • TCS</div>
                <h3 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Financial Advisory Suite Development</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '1.1rem' }}>
                  Led the UI development for a suite of financial tools used by hundreds of advisors, focusing on data visualization, usability, and rapid delivery.
                </p>
                <div style={{ marginBottom: '2rem' }}>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '0.8rem' }}>Business Impact:</h4>
                  <ul style={{ color: 'var(--text-secondary)', paddingLeft: '1.2rem' }}>
                    <li style={{ marginBottom: '0.5rem' }}>Architected Tour-based trainings, Reprising Tool, and MAV Tool from scratch.</li>
                    <li style={{ marginBottom: '0.5rem' }}>Awarded "Star of the Quarter" for exceptional delivery management and client collaboration.</li>
                    <li style={{ marginBottom: '0.5rem' }}>Streamlined Jira assignments and agile processes for the frontend team.</li>
                  </ul>
                </div>
                <div className="skills-grid" style={{ justifyContent: 'flex-start' }}>
                  <span className="skill-tag">Angular Framework</span>
                  <span className="skill-tag">RxJS</span>
                  <span className="skill-tag">Data Visualization</span>
                  <span className="skill-tag">Jira</span>
                </div>
              </div>
            </div>

            {/* Case Study 3 */}
            <div className="glass-card" style={{ display: 'flex', flexWrap: 'wrap', gap: '3rem', padding: '3rem', position: 'relative', overflow: 'hidden' }}>
              <div style={{ flex: '1 1 400px', zIndex: 1 }}>
                <div style={{ color: 'var(--accent-primary)', fontWeight: 600, marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.9rem' }}>Telecom Domain • STL</div>
                <h3 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Enterprise BSS-OSS Framework</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '1.1rem' }}>
                  Created a foundational UI framework for a massive telecommunications Business and Operations Support System, serving as the base product for multiple international clients.
                </p>
                <div style={{ marginBottom: '2rem' }}>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '0.8rem' }}>Business Impact:</h4>
                  <ul style={{ color: 'var(--text-secondary)', paddingLeft: '1.2rem' }}>
                    <li style={{ marginBottom: '0.5rem' }}>Developed complex Grid, Traversal, and Store Management systems capable of handling massive datasets.</li>
                    <li style={{ marginBottom: '0.5rem' }}>Established UI patterns that reduced onboarding time for new developers.</li>
                    <li style={{ marginBottom: '0.5rem' }}>Received "Spot Award for Excellence" for outstanding technical contributions.</li>
                  </ul>
                </div>
                <div className="skills-grid" style={{ justifyContent: 'flex-start' }}>
                  <span className="skill-tag">JavaScript</span>
                  <span className="skill-tag">HTML5/CSS3</span>
                  <span className="skill-tag">Framework Design</span>
                  <span className="skill-tag">Performance</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section - Compact */}
      <section id="skills" style={{ backgroundColor: 'rgba(0,0,0,0.2)', borderTop: '1px solid var(--border-color)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="section-title">Core <span className="text-gradient">Technologies</span></h2>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div className="skills-grid">
              {['JavaScript (ES6+)', 'TypeScript', 'React.js', 'Next.js', 'Angular', 'Node.js', 'RxJS', 'HTML5/CSS3', 'TailwindCSS', 'Redux', 'Git workflows', 'CI/CD Pipelines', 'Jest/RTL', 'Web Vitals Optimization'].map(skill => (
                <span key={skill} className="skill-tag" style={{ fontSize: '1rem', padding: '0.6rem 1.5rem' }}>{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" style={{ padding: '6rem 0' }}>
        <div className="container">
          <div className="glass-card" style={{ textAlign: 'center', padding: '5rem 2rem', background: 'linear-gradient(135deg, rgba(25, 25, 35, 0.8), rgba(99, 102, 241, 0.1))' }}>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1.5rem' }}>Ready to Elevate Your Digital Product?</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 3rem' }}>
              Whether you need to architect a complex enterprise app, modernize legacy code, or lead a high-performing frontend team, I can help.
            </p>
            <a href="mailto:purvanshu.kamdar@gmail.com" className="btn btn-primary" style={{ padding: '1rem 3rem', fontSize: '1.1rem' }}>
              Start a Conversation
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: 'rgba(0,0,0,0.6)', padding: '3rem 0', borderTop: '1px solid var(--border-color)' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '2rem' }}>
          <div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', fontFamily: 'Outfit', fontWeight: 800 }}>PK<span className="text-gradient">.</span></h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>UI Architect & Frontend Specialist</p>
          </div>
          
          <div style={{ display: 'flex', gap: '2rem' }}>
            <a href="https://linkedin.com/in/purvanshu" target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)', transition: 'color 0.3s' }}>LinkedIn</a>
            <a href="mailto:purvanshu.kamdar@gmail.com" style={{ color: 'var(--text-secondary)', transition: 'color 0.3s' }}>Email</a>
          </div>
        </div>
        <div className="container" style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
          <p>© {new Date().getFullYear()} Purvanshu Kamdar. All rights reserved.</p>
          <p>Master of Computer Applications, Nirma University</p>
        </div>
      </footer>
    </main>
  );
}
