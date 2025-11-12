import React, { useEffect, useState } from 'react';
import Addphoto from '../assets/img/+.png';

function Athkar() {
  const [count, setCount] = useState();
  const [index, setIndex] = useState(0);

  const athkar = [
    { name: 'الحمد لله' },
    { name: 'سبحان الله' },
    { name: 'لا إله إلا الله' },
    { name: 'رب اغفر لي' },
    { name: 'لا حول ولا قوة إلا بالله' },
    { name: 'الله أكبر' },
  ];

  
  const increment = () => {
    if (count < 33) {
      setCount(count + 1);
    } else {
      setCount(0);
      setIndex((prevIndex) => (prevIndex + 1) % athkar.length); 
    }
  };



  return (
    <div>
      <h1>
        <b>
          <i>Welcome to Athkar website</i>
        </b>
      </h1>

      <h2 style={{ marginTop: '30px' }}>الذكر الحالي:</h2>
      <h1>{athkar[index].name}</h1>
    <br />
      <h2>العدد: {count}</h2>
      <br />

      <button onClick={increment} className="increace_button">
        <img src={Addphoto} alt="add" />
      </button>
    </div>
  );
}

export default Athkar;
