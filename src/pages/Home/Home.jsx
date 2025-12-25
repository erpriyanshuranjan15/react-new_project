import React from 'react'
import Navbar from '../../components/Navbar/Navbar'
import './Home.css'
import heroImage from '../../assets/heropage.jpg' // Example image import
import beeImage from '../../assets/BEE.GIF' // Example image import
const Home = () => {
  return (
    <div>
      <Navbar/>
      <div className="herosection">
        <img src={heroImage} alt="" />
        <div className="herocaption">
           <div className="firstpara"><p>YOUR NEXT HOBBY , SKILL OR EVENT START</p>-</div>
           <div className="secondpara"><p>HERE</p></div>
           <div className="thirdpara">From Dance Classes To Art Bruches -Explore What You Love . Meet Your Tribes</div>
           <div className="fourpara">Make Memories That Stick</div>
           <input type="text " placeholder='SEARCH CLASS OR EXPERIENCE.....' className='inputtake' />
            <button className='searchbtn'>PLANE YOUR EVENT</button>
        </div>
      </div>
       <div className="aboutpage">
      <div className="mainframe">
        {/* LEFT SIDE */}
        <div>
          <span className="whonowus">WHO WE ARE</span>

          <div className="content2345">CONNECTING PEOPLE TO</div>
          <div className="content98765">PASSION IN UAE</div>
        </div>

        {/* RIGHT SIDE */}
        <div className="pagecontent">
          HobbeeMe isn’t just a platform — it’s your playground. Where your
          curiosity turns into cool experiences. From epic live classes to
          awesome hands-on workshops in UAE — we bring the fun to you.
          <div className="pagecontent2">
            Whether you’re here to master pottery, try aerial yoga, laugh at a
            live comedy show, or book your next travel retreat — HobbeeMe is
            where the fun begins.
          </div>

          <button className="learnmorebtn">ABOUT US</button>
        </div>

        {/* BEE */}
        <div className="beeimage">
          <img src={beeImage} alt="bee" />
        </div>
      </div>
    </div>

      {/* <div className="aboutpage">
        <div className="mainframe">
          <span className='whonowus'>WHO WE ARE</span>
          <span className='content'>CONNECTING PEOPLE TO</span>
          <span className='content1'>PASSION IN UAE</span>
          <div className="pagecontent">lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            <div className="pagecontent2">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Molestiae, distinctio cupiditate consectetur aperiam sequi ut?</div>
            <button className='learnmorebtn'>LEARN MORE</button>
            

          </div>
          <div className="beeimage">
            <img src={beeImage} alt="bee image" />

          </div>
      
      
        </div>

      </div> */}
    </div>
  )
}

export default Home
