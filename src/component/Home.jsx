import React from 'react'
import Header from './header/Header'
import ImageSlider from './imageSlider/ImageSlider'
import About from './about/AboutUs'
import Video from './video/Video'
import ValuesBanner from './banner/ValuesBanner'
import Team from './team/Team'
import Contact from './contact/Contact'
import MapComponent from './map/MapComponent'
import Footer from './footer/Footer'

const Home = () => {
  return (
    <div>
      <Header />
      <ImageSlider />
      <About />
      <Contact />
      <MapComponent />
      <Footer />
    </div>
  )
}

export default Home
