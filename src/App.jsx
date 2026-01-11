import React from 'react';
import Section1 from './components/section1/section1';
import Section2 from './components/section2/section2'; 

const App = () => {
  const users = [
    {
      img: 'https://images.unsplash.com/photo-1600275669439-14e40452d20b?w=500&auto=format&fit=crop&q=60',
      intro: 'Intro text for user 1',
      tag: 'Satisfied',
      color: '#2563EB'
    },
    {
      img: 'https://images.unsplash.com/photo-1588534331431-95ee61de0302?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTYyfHx3b3JraW5nfGVufDB8fDB8fHww',
      intro: 'Intro text for user 2',
      tag: 'Underserved',
      color: '#10B981'
    },
    {
      img: 'https://images.unsplash.com/photo-1593642532973-d31b6557fa68?w=500&auto=format&fit=crop&q=60',
      intro: 'Intro text for user 3',
      tag: 'Underbanked',
      color: '#F472B6'
    },
  ];

  return (
    <div>
      <Section1 users={users} />
      <Section2 />
    </div>
  );
};

export default App;
