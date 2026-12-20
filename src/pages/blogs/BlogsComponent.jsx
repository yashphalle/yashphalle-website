import React, { Component } from "react";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import TopButton from "../../components/topButton/TopButton";
import BlogsContainer from "../../containers/blogs/Blogs";
import "./BlogsComponent.css";

class Blogs extends Component {
  render() {
    return (
      <div className="blogs-main">
        <Header theme={this.props.theme} />
        <BlogsContainer theme={this.props.theme} />
        <Footer theme={this.props.theme} />
        <TopButton theme={this.props.theme} />
      </div>
    );
  }
}

export default Blogs;
