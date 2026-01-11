import React from 'react';
import Rightcardcon from './Rightcardcon';

const Rightcard = ({ user, index }) => {
  return (
    <div className="h-full shrink-0 w-80 overflow-hidden relative rounded-4xl">
      <img
        className="h-full w-full object-cover"
        src={user.img}
        alt={user.tag}
      />
      <Rightcardcon
        tag={user.tag}
        intro={user.intro}
        color={user.color}
        number={index + 1}
      />
    </div>
  );
};

export default Rightcard;
