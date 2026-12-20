import React, { Component } from "react";
import "./DegreeCard.css";
import { Fade, Flip } from "react-reveal";
import { img } from "../../assetImages";

class DegreeCard extends Component {
  render() {
    const degree = this.props.degree;
    const theme = this.props.theme;
    return (
      <div className="degree-card">
        {degree.logo_path && (
          <Flip left duration={2000}>
            <div className="card-img">
              <img
                style={{
                  maxWidth: "100%",
                  maxHeight: "100%",
                  transform: "scale(0.9)",
                }}
                src={img(degree.logo_path)}
                alt={degree.alt_name}
              />
            </div>
          </Flip>
        )}
        {!degree.logo_path && (
          <Flip left duration={2000}>
            <div className="card-img card-img-initials" aria-hidden="true">
              <span style={{ color: theme.text }}>
                {initials(degree.alt_name || degree.title)}
              </span>
            </div>
          </Flip>
        )}
        <Fade right duration={2000} distance="40px">
          <div className="card-body" style={{ width: "90%" }}
          >
            <div
              className="body-header"
              style={{ backgroundColor: theme.headerColor }}
            >
              <div className="body-header-title">
                <h2 className="card-title" style={{ color: theme.text }}>
                  {degree.title}
                </h2>
                <h3 className="card-subtitle" style={{ color: theme.text }}>
                  {degree.subtitle}
                </h3>
              </div>
              <div className="body-header-duration">
                <h3 className="duration" style={{ color: theme.text }}>
                  {degree.duration}
                </h3>
              </div>
            </div>
            <div className="body-content">
              {degree.descriptions.map((sentence) => {
                return (
                  <p className="content-list" style={{ color: theme.text }}>
                    {sentence}
                  </p>
                );
              })}
              {degree.website_link && (
                <a
                  href={degree.website_link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div
                    className="visit-btn"
                    style={{ backgroundColor: theme.headerColor }}
                  >
                    <p className="btn" style={{ color: theme.text }}>
                      Visit Website
                    </p>
                  </div>
                </a>
              )}
            </div>
          </div>
        </Fade>
      </div>
    );
  }
}

export default DegreeCard;

// Short name for a school without a logo: an acronym it already uses
// (like "VIIT"), or else the first letters of its words.
function initials(name = "") {
  const words = name.split(/\s+/).filter(Boolean);
  const acronym = words.find((w) => /^[A-Z]{2,}$/.test(w));
  if (acronym) return acronym.slice(0, 5);
  return words
    .filter((w) => /^[A-Z]/.test(w))
    .map((w) => w[0])
    .join("")
    .slice(0, 4);
}
