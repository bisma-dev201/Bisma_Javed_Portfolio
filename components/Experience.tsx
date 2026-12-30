import { education, experience } from "@/content/profile";
import { pad } from "@/lib/format";

export function Experience() {
  return (
    <section id="experience" className="section experience-section" aria-labelledby="experience-title">
      <div className="container">
        <div className="section-heading" data-reveal>
          <div>
            <p className="eyebrow mono">03 / Experience</p>
            <h2 id="experience-title">
              Work that
              <br />
              <em>shaped me.</em>
            </h2>
          </div>
          <p>Roles across telecom, education, and product teams in Lahore, plus the degree that started it.</p>
        </div>
        <ol className="experience-list">
          {experience.map((item, index) => (
            <li key={`${item.company}-${item.dates}`} data-reveal>
              <span className="experience-index mono">{pad(index + 1)}</span>
              <div>
                <h3>{item.role}</h3>
                <p className="experience-company">{item.company}</p>
                <p className="experience-meta mono">{item.location}</p>
              </div>
              <p className="experience-dates mono">{item.dates}</p>
            </li>
          ))}
        </ol>
        <div className="education-card" data-reveal>
          <p className="eyebrow mono">Education</p>
          <div className="education-row">
            <div>
              <h3>{education.degree}</h3>
              <p className="experience-company">{education.school}</p>
              <p className="experience-meta mono">{education.location}</p>
            </div>
            <p className="experience-dates mono">{education.dates}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
