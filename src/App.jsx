
import './App.css'
import React from 'react'
import { Button } from "@heroui/button";
import {Accordion, AccordionItem} from "@heroui/react";
import Nav from './Componet/Nav';
import Hero from "./Componet/Hero"
import Vision from "./Componet/Vision"
import Offer from "./Componet/Offer"
import Davit from "./Componet/davit"
import Davit2 from "./Componet/davit2"
import Feedback from "./Componet/Fedback"
import FaQ from "./Componet/FaQ"
import Footer from "./Componet/Footer"


function App() {

  return (
    <>
    <main className='overflow-x-hidden'>

    <Nav/>
    <div className='w-full max-w-360 px-2.5 md:px-10 lg:px-16 xl:px-20 mx-auto'>
      <div className='md:space-y-32'>
    <Hero/>
    <Vision/>
    <Offer/>
    <Davit/>
    <Davit2/>
    <Feedback/>
    <FaQ/>
      </div>
    </div>
    <Footer/>
    
    

    </main>
    </>
  )
}

export default App
