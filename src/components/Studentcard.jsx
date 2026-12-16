import React from 'react'

function Studentcard({name,className,school,roll,}) {
  return (
    <div className="student-card">
    <h2>student details</h2>
    <h2>Name:{name}</h2>
    <h2>roll:{roll}</h2>
    <h2>class:{className}</h2>
    <h2>School:{school}</h2>
    </div>
  );
}

export default Studentcard