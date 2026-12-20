import React from "react";
import "./SocialMedia.css";
import { socialMediaLinks } from "../../portfolio";
import styled from "styled-components";

const IconWrapper = styled.span`
  i {
    background-color: ${(props) => props.backgroundColor};
  }
  &:hover i {
    background-color: ${({ theme }) => theme.text};
    transition: 0.3s ease-in;
  }
`;

// Font Awesome 5 has no X logo, so draw it here.
const XLogo = () => (
  <svg className="x-logo" viewBox="0 0 24 24" focusable="false">
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
  </svg>
);

export default function socialMedia(props) {
  return (
    <div className="social-media-div">
      {socialMediaLinks.map((item) => {
        // The live links come from the database and may still say Twitter,
        // so any twitter.com or x.com link is shown as X.
        const isX =
          item.fontAwesomeIcon === "fa-x-twitter" ||
          item.fontAwesomeIcon === "fa-twitter" ||
          /^https?:\/\/(www\.)?(twitter|x)\.com\//.test(item.link || "");
        const media = isX
          ? {
              ...item,
              name: "X",
              link: (item.link || "").replace(
                /^https?:\/\/(www\.)?twitter\.com\//,
                "https://x.com/"
              ),
              fontAwesomeIcon: "fa-x-twitter",
              backgroundColor: "#000000",
            }
          : item;
        return (
          <a
            key={media.name || media.link}
            href={media.link}
            className={`icon-button`}
            aria-label={media.name}
            title={media.name}
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconWrapper {...media} {...props}>
              {media.fontAwesomeIcon === "fa-x-twitter" ? (
                <i aria-hidden="true">
                  <XLogo />
                </i>
              ) : (
                <i
                  className={
                    media.link.startsWith("mailto:")
                      ? "fas fa-envelope"
                      : `fab ${media.fontAwesomeIcon}`
                  }
                  aria-hidden="true"
                ></i>
              )}
            </IconWrapper>
            {/* <span></span> */}
          </a>
        );
      })}
    </div>
  );
}
