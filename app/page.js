"use client"
import About from '@/components/About'
import Contact from '@/components/Contact'
import Experience from '@/components/Experience'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import Navbar from '@/components/Navbar'
import Projects from '@/components/Projects'
import Skills from '@/components/Skills'
import React from 'react'

const page = () => {
  return (
    <>
    <Navbar/>
    <Header/>
    <About/>
    <Projects/>
     <Experience/>
    <Skills/>
   
    <Contact/> 
    <Footer/>
    </>
  )
}

export default page
