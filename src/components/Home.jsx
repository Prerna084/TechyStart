import React from 'react'
import vg from "../assets/2.webp"
import { AiFillGoogleCircle,AiFillAmazonCircle,AiFillInstagram,AiFillYoutube} from 'react-icons/ai'; 
const Home = () => {
  return (
  <>
  <div className="home" id="home">
    <main>
        <h1>TechyStar</h1>
        <p>Solution to all your problems</p>
    </main>
    </div>
    <div className="home2">
      <img src={vg} alt="Graphics" />
      <div>
        <p>
          We are your one and only solution to the tech problems
          you face 
          every day.We are leading tech company whose aim is to  
          increase the 
          solving ability in children. 
        </p>
      </div>
    </div>

    <div className="home3" id="about">
      <div>
        <h1>Who we are?</h1>
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dolores fugiat aspernatur atque ratione recusandae laborum, fuga natus porro magni officiis. Atque nostrum iusto aliquam cumque veritatis animi temporibus! Quos, eaque!
        Quos consequuntur consequatur ratione obcaecati expedita culpa dolor et magnam possimus distinctio, a harum aperiam nisi architecto facilis, non aliquam rem ipsa quibusdam ducimus dolores sapiente excepturi. Culpa, aspernatur. Provident.</p>
      </div>
    </div>

    <div className="home4" id="brands">
      <div>
        <h1>Brands</h1>
        <article>
          <div 
          style={{
            animationDelay:"0.3s"
          }}>
            <AiFillGoogleCircle />
            <p>Google</p>
          </div>

          <div 
          style={{
            animationDelay:"0.5s"
          }}>
            <AiFillAmazonCircle />
            <p>Amazon</p>
          </div>

          <div 
          style={{
            animationDelay:"0.7s"
          }}>
            <AiFillYoutube/>
            <p>Youtube</p>
          </div>

          <div 
          style={{
            animationDelay:"0.1s"
          }}>
            <AiFillInstagram />
            <p>Instagram</p>
          </div>

        </article>
      </div>
    </div>
    </> 
    );
  }

export default Home
