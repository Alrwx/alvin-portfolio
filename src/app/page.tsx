'use client'
import { useEffect } from "react";
import Navbar from "./components/navbar"
import Header from "./components/Header";
import About from "./components/About";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Leadership from "./components/Leadership";
import Slideshow from "./components/Slideshow";
import Terminal from "./components/Terminal";
import Footer from "./components/Footer";
import CursorGlow from "./components/CursorGlow";

const SECTION_HOTKEYS: Record<string, string> = {
  '1': 'about',
  '2': 'gallery',
  '3': 'projects',
  '4': 'experience',
  '5': 'leadership',
  '6': 'terminal',
};

export default function Home() {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement
      const isTyping = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable
      if (isTyping || e.metaKey || e.ctrlKey || e.altKey) return

      const id = SECTION_HOTKEYS[e.key]
      if (!id) return

      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <>
      <CursorGlow />
      <Navbar />
      <Header />
      <About />
      <Slideshow />
      <Projects />
      <Experience />
      <Leadership />
      <Terminal />
      <Footer />
    </>
  );
}
