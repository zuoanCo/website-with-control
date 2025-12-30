import React from 'react';
import Blog from '../components/sections/Blog';
import Reviews from '../components/sections/Reviews';
import './HomePage.css';

const BlogPage = () => {
  return (
    <div className="page-container">
      <Blog />
      <Reviews />
    </div>
  );
};

export default BlogPage;
