"use client";import { motion } from "framer-motion";import Link from "next/link";
export default function AboutPage(){return(<div className="min-h-screen flex items-center justify-center px-6 py-8"><div className="max-w-md text-center space-y-6">
  <Link href="/" className="big-btn justify-center mb-4" style={{backgroundColor:"#64748B",fontSize:"1rem",minHeight:"56px"}}>← Go Back</Link>
  <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}>
    <h1 className="text-3xl font-black" style={{color:"#F59E0B"}}>STILL HERE</h1>
    <p className="opacity-60 mt-4">You don't have to be OK. You just have to be here.</p>
    <div className="mt-6 p-5 rounded-xl text-left space-y-2" style={{backgroundColor:"rgba(0,0,0,0.05)"}}>
      <p className="font-bold" style={{color:"#22C55E"}}>✓ stillhere</p>
      <p className="font-bold" style={{color:"#22C55E"}}>✓ WCAG AAA accessible</p>
      <p className="font-bold" style={{color:"#22C55E"}}>✓ Zero data collection</p>
      <p className="font-bold" style={{color:"#22C55E"}}>✓ Dignity first, always</p>
    </div>
    <p className="text-sm opacity-30 mt-6">Built by <a href="https://vilmureventures.com" className="opacity-50">Vilmure Ventures</a></p>
  </motion.div>
</div></div>);}
