import React from 'react';
import Navbar from '../navbar/Navbar';
import Page1content from './Page1content';

const Section1 = ({ users }) => {
  return (
    <div className="w-full h-screen bg-white">
      <Navbar />
      <Page1content users={users} />
    </div>
  );
};

export default Section1;
