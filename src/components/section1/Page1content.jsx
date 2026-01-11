import React from 'react';
import LeftCon from './LeftCon';
import RightCon from './RightCon';

const Page1content = ({ users }) => {
  return (
    <div className='py-20 flex justify-between items-center gap-10 h-[90vh] bg-white'>
      <LeftCon />
      <RightCon users={users} />
    </div>
  );
};

export default Page1content;
