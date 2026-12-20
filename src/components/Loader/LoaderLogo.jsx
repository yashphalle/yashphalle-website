import React from "react";
import "./LoaderLogo.css";
import { img } from "../../assetImages";

class LogoLoader extends React.Component {
  render() {
    return (
      <img
        alt="Loader illustration"
        src={img("home1.jpg")}
        style={{ width: "700px", height: "700px" }}
      ></img>
    );
  }
}

export default LogoLoader;
