import React from 'react';
import Rightcard from './Rightcard';

const RightCon = ({ users }) => {
  return (
    <div id='right' className='h-full w-2/3 flex-nowrap overflow-x-auto p-6 flex gap-6'>
      {users.map((user, index) => (
        <Rightcard key={user.tag + index} user={user} index={index} />
      ))}
    </div>
  );
};

export default RightCon;
