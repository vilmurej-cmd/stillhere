"use client";import { motion } from "framer-motion";import Link from "next/link";
const pages:Record<string,{href:string;label:string;emoji:string}[]>={
  soundsee:[{href:"/live",label:"DESCRIBE WHAT I SEE",emoji:"📸"},{href:"/tools",label:"QUICK TOOLS",emoji:"🔧"}],
  signbridge:[{href:"/translate",label:"TRANSLATE SIGNS",emoji:"🤟"},{href:"/caption",label:"LIVE CAPTIONS",emoji:"💬"},{href:"/learn",label:"LEARN SIGNS",emoji:"📚"}],
  onehand:[{href:"/home",label:"MY HOME SCREEN",emoji:"🏠"},{href:"/actions",label:"VOICE COMMANDS",emoji:"🎤"},{href:"/keyboard",label:"ONE-HAND KEYBOARD",emoji:"⌨️"}],
  calmspace:[{href:"/space",label:"MY CALM SPACE",emoji:"🌊"},{href:"/sensory",label:"SENSORY TOOLS",emoji:"✨"},{href:"/meltdown",label:"I'M OVERWHELMED",emoji:"🫂"},{href:"/routine",label:"MY ROUTINE",emoji:"📋"},{href:"/focus",label:"FOCUS ZONE",emoji:"🎯"}],
  stillhere:[{href:"/today",label:"HOW HEAVY IS TODAY?",emoji:"🌤️"},{href:"/next",label:"THE NEXT THING",emoji:"👣"},{href:"/reasons",label:"MY REASONS TO STAY",emoji:"💛"},{href:"/letters",label:"LETTERS TO MYSELF",emoji:"✉️"},{href:"/warm",label:"THE WARM ROOM",emoji:"🕯️"},{href:"/resources",label:"I NEED HELP NOW",emoji:"🆘"}],
  includeme:[{href:"/search",label:"FIND ACCESSIBLE PLACES",emoji:"🔍"},{href:"/rate",label:"RATE A PLACE",emoji:"⭐"},{href:"/community",label:"COMMUNITY",emoji:"👥"}],
};
const appId="stillhere";
export default function HomePage(){return(<div className="min-h-screen flex flex-col items-center justify-center px-4 py-8"><div className="max-w-md w-full text-center space-y-6">
  <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="text-4xl font-black" style={{color:"#F59E0B"}}>STILL HERE</motion.h1>
  <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.2}} className="text-lg opacity-60">You don't have to be OK. You just have to be here.</motion.p>
  <div className="space-y-3">{(pages[appId]||[]).map((p,i)=>(<motion.div key={p.href} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:0.3+i*0.05}}>
    <Link href={p.href} className="big-btn justify-center" style={{backgroundColor:"#F59E0B"}}>{p.emoji} {p.label}</Link>
  </motion.div>))}</div>
  <p className="text-xs opacity-30 mt-8">stillhere A <a href="https://vilmureventures.com" className="opacity-50">Vilmure Ventures</a> App</p>
</div></div>);}
