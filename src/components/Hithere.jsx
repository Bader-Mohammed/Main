import React from 'react'
import myPhoto from '../assets/img/iphone17.jpg'
  const products = [
    {
        name : "Iphone",
        price :  15 ,
        img : myPhoto
    },
    {
        name : "Iphone",
        price :  15 ,
        img : myPhoto
    },
      {
        name : "Iphone",
        price :  15 ,
        img : myPhoto
    },
      {
        name : "Iphone",
        price :  15 ,
        img : myPhoto
    },
    
      {
        name : "Iphone",
        price :  15 ,
        img : myPhoto
    },
      {
        name : "Iphone",
        price :  15 ,
        img : myPhoto
    },
      {
        name : "Iphone",
        price :  15 ,
        img : myPhoto
    },
]
function Hithere(props) {
  
    return (
     <main>
        <article className='First_Con'>
            <section className='First_Phone'>
                 {products.map((prod , idx) => {
                 return (
                    <div key={idx}>
                        <img src={prod.img} alt="" />
                        <br />
                      <h2><b>{prod.name}</b></h2>
                     <br />
                      <h3><p><b><i>Price <br /> {prod.price} ils</i></b></p></h3>
                       <br />
                      <button className='b-button'>I want this</button>
                 </div>
                    );
                }) }
                
            </section>
        </article>
     </main>
    )
}

export default Hithere
