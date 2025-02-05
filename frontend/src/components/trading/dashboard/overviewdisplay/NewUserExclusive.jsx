import React, { useState, useEffect } from 'react';
import pic1 from '../../../../assets/img/pic_1.png';
import pic2 from '../../../../assets/img/pic_2.png';

import './NewUserExclusive.css';

function NewUserExclusive() {

  const [slidePosition, setSlidePosition] = useState(0); // Initial position

  useEffect(() => {
    const intervalId = setInterval(() => {
      setSlidePosition(prev => (prev === 0 ? -100 : 0)); // Toggle slide position
    }, 3000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="new-user-exclusive-container">
      <button>{"<"}</button>
      <div className="slider-container">
      <div
        className="slider"
        style={{ transform: `translateX(${slidePosition}%)` }}
      >
        <img src={pic1} alt="Slide 1" className="slide-image" />
        <img src={pic2} alt="Slide 2" className="slide-image" />
      </div>
    </div>
     <button>{">"}</button>
    </div>
  );
}

export default NewUserExclusive;