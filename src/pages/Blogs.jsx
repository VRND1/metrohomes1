import React from "react";
import "./Blogs.css";
import blogImg from "../assets/blogs.jpg";

const BlogPage = () => {
  return (
    <div className="page-container">
      <img src={blogImg} alt="Blog" className="page-image" />
      <h1>Real Estate Blog</h1>
      <p>Get the latest insights and market trends.</p>
    </div>
  );
};

export default BlogPage;
