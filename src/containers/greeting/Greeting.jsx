import React from "react";
import "./Greeting.css";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import { Link } from "react-router-dom";
import { greeting, projects, socialMediaLinks } from "../../portfolio";
import { Fade } from "react-reveal";
import FeelingProud from "./FeelingProud";

export default function Greeting(props) {
  const theme = props.theme;
  const email = (socialMediaLinks || []).find((m) =>
    m.link.startsWith("mailto:")
  );
  const facts = [
    { value: (projects?.data || []).length, label: "projects" },
    { value: "3", label: "research labs" },
    { value: "IEEE", label: "ICAD 2026 paper" },
    { value: "3.93", label: "MS AI GPA" },
  ];
  return (
    <Fade bottom duration={2000} distance="40px">
      <div className="greet-main" id="greeting">
        <div className="greeting-main">
          <div className="greeting-image-div">
            <FeelingProud theme={theme} />
          </div>
          <div className="greeting-text-div">
            <div>
              <h1 className="greeting-text" style={{ color: theme.text }}>
                {greeting.title}
              </h1>
              {greeting.nickname && (
                <h2 className="greeting-nickname" style={{ color: theme.text }}>
                  ( Website Under Progress )
                </h2>
              )}
              <div className="professional-subtitle">
                {(greeting.headline || []).map((line, i) => (
                  <div className="subtitle-line" key={i}>
                    <span className={line.roleClass || "research-text"}>
                      {line.role}
                    </span>
                    {line.org ? (
                      <>
                        <span className="role-separator"> - </span>
                        <span className={line.orgClass || "dal-bold"}>
                          {line.org}
                        </span>
                      </>
                    ) : null}
                    {line.logo ? (
                      <img
                        src={line.logo}
                        alt={line.org || ""}
                        className="company-logo"
                      />
                    ) : null}
                    {line.extra ? (
                      <>
                        <span className="pipe-separator"> | </span>
                        <span className={line.extraClass || "ai-robotics"}>
                          {line.extra}
                        </span>
                      </>
                    ) : null}
                  </div>
                ))}
              </div>
              <div className="hero-actions">
                <Link to="/projects" className="hero-btn hero-btn-primary">
                  See my projects <span aria-hidden="true">→</span>
                </Link>
                {email ? (
                  <a href={email.link} className="hero-btn hero-btn-secondary">
                    Email me
                  </a>
                ) : null}
              </div>
              <SocialMedia theme={theme} />
              <ul className="hero-facts" aria-label="Highlights">
                {facts.map((fact) => (
                  <li key={fact.label} className="hero-fact">
                    <span className="hero-fact-value">{fact.value}</span>
                    <span className="hero-fact-label">{fact.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Fade>
  );
}
