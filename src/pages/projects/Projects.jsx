import React, { Component, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import PublicationCard from "../../components/publicationsCard/PublicationCard";
import Button from "../../components/button/Button";
import TopButton from "../../components/topButton/TopButton";
import { Fade } from "react-reveal";
import {
  projectsHeader,
  publicationsHeader,
  publications,
  projects,
  greeting,
} from "../../portfolio.js";
import "./Projects.css";
// import ProjectsImg from "./ProjectsImg";

// Project Card Component for portfolio.js data structure
function ProjectCard({ project, theme }) {
  return (
    <Link
      to={`/project/${project.slug}`}
      className="project-card"
      style={{ backgroundColor: theme.highlight, textDecoration: "none" }}
    >
      <Fade bottom duration={2000} distance="40px">
        <div className="project-card-content">
          <div className="project-image-container">
            <img
              loading="lazy"
              decoding="async"
              src={project.thumbnail}
              alt={project.title}
              className="project-thumbnail"
            />
          </div>
          <div className="project-info">
            <h3 className="project-title" style={{ color: theme.text }}>
              {project.title}
            </h3>
            <p
              className="project-description"
              style={{ color: theme.secondaryText }}
            >
              {project.description}
            </p>
            {project.tags && project.tags.length > 0 && (
              <div className="project-tags">
                {project.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="project-tag"
                    style={{ color: theme.secondaryText }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
            <div className="project-link">
              <span className="view-details-btn" style={{ color: theme.text }}>
                View Details →
              </span>
            </div>
          </div>
        </div>
      </Fade>
    </Link>
  );
}

// Topics for the filter chips. A project shows under a topic when it has
// any of the topic's tags.
const TOPICS = [
  {
    name: "Autonomous Driving",
    tags: [
      "Autonomous Driving",
      "Autonomous Vehicles",
      "CARLA",
      "Visual Odometry",
      "LiDAR",
    ],
  },
  {
    name: "Robotics",
    tags: ["ROS", "Robotics", "SLAM", "Path Planning", "UAV"],
  },
  {
    name: "Computer Vision",
    tags: ["Computer Vision", "OpenCV", "Video Analysis"],
  },
  { name: "Reinforcement Learning", tags: ["Reinforcement Learning"] },
  {
    name: "Language & Explainable AI",
    tags: ["LLM", "NLP", "Explainable AI", "Human-Computer Interaction"],
  },
];

const inTopic = (project, topic) =>
  (project.tags || []).some((tag) => topic.tags.includes(tag));

function ProjectGrid({ theme }) {
  const [active, setActive] = useState(null);
  const topics = TOPICS.map((topic) => ({
    ...topic,
    count: projects.data.filter((p) => inTopic(p, topic)).length,
  })).filter((topic) => topic.count > 0);
  const shown = active
    ? projects.data.filter((p) => inTopic(p, active))
    : projects.data;
  const chip = (label, count, isOn, onClick) => (
    <button
      key={label}
      type="button"
      className={`project-filter-chip${isOn ? " is-active" : ""}`}
      aria-pressed={isOn}
      onClick={onClick}
    >
      {label}
      <span className="project-filter-count">{count}</span>
    </button>
  );
  return (
    <>
      <div
        className="project-filters"
        role="group"
        aria-label="Filter projects by topic"
      >
        {chip("All", projects.data.length, !active, () => setActive(null))}
        {topics.map((topic) =>
          chip(topic.name, topic.count, active?.name === topic.name, () =>
            setActive(active?.name === topic.name ? null : topic)
          )
        )}
      </div>
      <p className="project-filter-status" aria-live="polite">
        {active
          ? `${shown.length} ${shown.length === 1 ? "project" : "projects"} in ${active.name}`
          : ""}
      </p>
      <div className="projects-cards-container">
        {shown.map((project) => (
          <ProjectCard key={project.slug} project={project} theme={theme} />
        ))}
      </div>
    </>
  );
}

class Projects extends Component {
  render() {
    const theme = this.props.theme;
    return (
      <div className="projects-main">
        <Header theme={theme} />
        <div className="basic-projects">
          <Fade bottom duration={2000} distance="40px">
            <div className="projects-heading-div">
              {/* Image removed - uncomment below to restore
              <div className="projects-heading-img-div">
                <ProjectsImg theme={theme} />
              </div>
              */}
              <div className="projects-heading-text-div">
                <h1
                  className="projects-heading-text"
                  style={{ color: theme.text }}
                >
                  {projectsHeader.title}
                </h1>
                <p
                  className="projects-header-detail-text subTitle"
                  style={{ color: theme.secondaryText }}
                >
                  {projectsHeader["description"]}
                </p>
              </div>
            </div>
          </Fade>
        </div>
        <ProjectGrid theme={theme} />
        <Button
          text={"More Projects"}
          className="project-button"
          href={greeting.githubProfile}
          newTab={true}
          theme={theme}
        />

        {/* Publications  */}
        {publications.data.length > 0 ? (
          <div className="basic-projects">
            <Fade bottom duration={2000} distance="40px">
              <div className="publications-heading-div">
                <div className="publications-heading-text-div">
                  <h1
                    className="publications-heading-text"
                    style={{ color: theme.text }}
                  >
                    {publicationsHeader.title}
                  </h1>
                  <p
                    className="projects-header-detail-text subTitle"
                    style={{ color: theme.secondaryText }}
                  >
                    {publicationsHeader["description"]}
                  </p>
                </div>
              </div>
            </Fade>
          </div>
        ) : null}

        <div className="repo-cards-div-main">
          {publications.data.map((pub, index) => (
            <PublicationCard key={index} pub={pub} theme={theme} />
          ))}
        </div>

        <Footer theme={this.props.theme} onToggle={this.props.onToggle} />
        <TopButton theme={this.props.theme} />
      </div>
    );
  }
}

export default Projects;
