"use client";
import { Calendar, Globe, Phone, MapPin , Linkedin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import Link from 'next/link'
import { CardSpotlight } from "./ui/card-spotlight";
import { InfiniteMovingCards } from "./ui/infinite-moving-cards";
import React, { useEffect, useState } from "react";
import {BackgroundBeams} from "./ui/background-beams";
import {ContactForm} from "./ContactForm";
import { AnimatedTestimonials } from "./ui/animated-testimonials";
import { SquareArrowOutUpRight } from 'lucide-react';
const testimonials= [
 {
      name: "Urban Jobs",
      features: [
        "MERN full-stack job portal",
        "Shopkeepers can post vacancies",
        "Users apply with resume",
        "Simple and Focused UI",
      ],
      link: "https://urbanjobs.netlify.app/"
    },
    {
      name: "PEERCALLS",
      features: [
        "MERN full stack video call app for college students",
        "Swap and learn skills together",
        "Real Time Video Call",
        "Real-time messaging",
      ],
      link: "https://peercalls.onrender.com/"
    },
    {
      name: "GrillMyCV",
      features: [
        "Upload any resume file",
        "Google Gemini API roast",
        "Provide HR like feedback",
        "Handle only PDF files",
      ],
      link: "https://grill-my-cv-r63t.vercel.app/"
    },
 {
      name: "Mika-Ecommerce",
      features: [
        "MERN Ecommerce Application",
        "Stripe for Payment processing",
        "Redux for state management",
        "Responsive UI Styled components",
      ],
      link: "https://github.com/Abbas7120/mika-ecommerce"
    },
{
      name: "Voting Backend Application",
      features: [
        "Simple backend app",
        "Voting application ",
        "Built with Node.js and Express",
        "Handles routes and middlewares",
      ],
      link: "https://github.com/Abbas7120/Voting-Backend-Application"
    }

    
];
export default function ResumeSection() {

const techStack = [
    { name: "React", icon: "/React.svg" },
    { name: "Node.js", icon: "/Node.svg" },
    { name: "Express", icon: "/express.svg",style:{backgroundColor:"#fff"}   },
    { name: "MongoDB", icon: "/mongodb.svg"  },
    { name: "NextJS", icon: "/nextjs.svg" , style:{backgroundColor:"#ffff"} },
];
const languages = [
  {name: "C++", icon: "/C++.svg"  },
  {name: "JavaScript", icon: "/JavaScript.svg"  },
  {name: "Python", icon: "/Python.svg"  },
];
const databases = [
  {name: "Github", icon: "GitHubW.svg" },
  {name: "Git", icon: "/Git.svg" },
  {name:" VS Code", icon: "/VSCode.svg"  },
  {name:'Figma', icon: '/Figma.svg'  },
  {name:'Wix',icon:'/WixW.svg'  },
  
];
  return (
    <main className="min-h-screen py-10 px-4 md:px-20 bg-black text-white font-sans">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* 🧑 Profile + Skills (Left Column) */}
        <div className="lg:col-span-1 space-y-6">
          {/* Profile Card */}
       
         {/* <CardSpotlight className="bg-[#111] border border-[#222] rounded-2xl text-center">
            <CardContent className="flex flex-col items-center py-6 relative">
          */}     <CardContent className="flex flex-col items-center py-6 relative">
                  <Image
                src='/Profile.jpg'
                alt="Profile Picture"
               width={1000}
               height={1000}
                className="rounded-2xl shadow-[0_0_15px_rgba(255,255,255,0.1)]"
              />
              
            </CardContent>  
    
          {/* Skills Card 1 , 2 , 3*/}
    
       

          {/* Languages */}
           {/* <Card className="bg-[#111] border border-[#222] rounded-2xl ">
            <CardContent className="p-3 flex flex-col sm:flex-row justify-between gap-3 text-sm text-gray-400">
              <p>Lucknow</p>
              <p> abbasfzd118@gmail.com</p>
              <p> +91 9569082361</p>
            </CardContent>
          </Card> */}
            <Card className="bg-[#111] border border-[#222] rounded-2xl }">
            <CardContent className="p-5">
              <p className="text-gray-300 leading-relaxed italic font-semibold ">
                I’m Syed Mohammad Abbas Rizvi — a passionate developer skilled in
                 MERN stack . I love turning ideas into modern,
                responsive web experiences that blend functionality and beauty .
               I also love solving DSA problems using C++ .
              </p>
            </CardContent>
          </Card>

           
        </div>

        {/* 📄 About + Experience + Education (Right Column) */}
        <div className="lg:col-span-2 space-y-6">
          {/* About */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3  ">
            <div className="flex flex-col gap-9 lg:col-span-2">
         <Card className="bg-[#111] border border-[#222] rounded-2xl w-full">
 <CardContent> <div className="flex flex-row sm:flex-row items-center gap-3 sm:gap-4">
        <h3 className="font-semibold text-sm mb-1 text-amber-100 text-left  sm:text-lg">Tech Stack:</h3>

       
          {techStack.map((t) => (
            <div
              key={t.name}
              style={t.style}
              className="sm:w-12 sm:h-12 w-7 h-7 bg-[#141414]  border-[#222] rounded-xl flex items-center justify-center"
            >
              <img src={t.icon} alt={t.name} className="w-7 h-7" />
            </div>
          ))}
        </div>
      </CardContent>
      </Card>

   <Card className="bg-[#111] border border-[#222] rounded-2xl ">
<CardContent>
   <div className="flex flex-row sm:flex-row items-center gap-3 sm:gap-4">
        <h3 className="font-semibold text-sm mb-1 text-amber-100 text-left  sm:text-lg">Languages:</h3>
        {languages.map((l)=>(
            <div
              key={l.name}
              className="sm:w-12 sm:h-12 w-7 h-7 bg-[#141414]  border-[#222] rounded-xl flex items-center justify-center"
            >
              <img src={l.icon} alt={l.name} className="w-7 h-7" />
            </div>
          ))}
      
</div>

</CardContent>
      </Card>
      
        <Card className="bg-[#111] border border-[#222] rounded-2xl">
<CardContent>
   <div className="flex flex-row sm:flex-row items-center gap-3 sm:gap-4">
        <h3 className="font-semibold text-sm mb-1 text-amber-100 text-left  sm:text-lg">Dev Tools:</h3>
        {databases.map((d)=>(
            <div
              key={d.name}
              className="sm:w-12 sm:h-12 w-7 h-7 bg-[#141414]  border-[#222] rounded-xl flex items-center justify-center"
            >
              <img src={d.icon} alt={d.name} className="w-7 h-7" />
            </div>
          ))}
      
</div>

</CardContent>
      </Card>
      </div>

      <div className="lg:col-span-1">
          <Card className="bg-[#111] border border-[#222] rounded-2xl p-6">
      <div className="flex flex-col gap-6">

        {/* High School */}
        <div className="flex justify-between items-start pb-6 border-b border-[#222]">
          <div>
            <h3 className="text-lg font-semibold text-white">Intermediate</h3>
            <p className="text-sm text-gray-400">Science</p>
            <p className="text-sm text-gray-500">Avadh International School , Ayodhya</p>
          </div>
          <span className="px-3 py-1 bg-[#1d1d1d] text-xs text-gray-300 rounded-md border border-[#333]">
            2021
          </span>
        </div>

        {/* Diploma */}
        <div className="flex justify-between items-start pb-6 border-b border-[#222]">
          <div>
            <h3 className="text-lg font-semibold text-white">High School</h3>
            <p className="text-sm text-gray-400">Avadh International School , Ayodhya</p>
        
          </div>
          <span className="px-3 py-1 bg-[#1d1d1d] text-xs text-gray-300 rounded-md border border-[#333]">
            2019
          </span>
        </div>

        {/* Graduation */}
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-lg font-semibold text-white">Graduation</h3>
            <p className="text-sm text-gray-400">B.Tech Computer Science</p>
    
            <p className="text-xs text-gray-500">University of Lucknow</p>
          </div>
          <span className="px-3 py-1 bg-[#1d1d1d] text-xs text-gray-300 rounded-md border border-[#333]">
            2022-26
          </span>
        </div>

      </div>
    </Card>
      </div>
 
        
</div>
       


          {/* Experience */}
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-3  ">
          <Card className="bg-[#111] border border-[#222] rounded-2xl">
            <CardContent className="p-5 space-y-4">
            

              <div>
                  <div className="flex justify-between">
                <h4 className="font-semibold text-amber-50">Labdox</h4>
             </div>
                        <p className="text-sm text-gray-400">Web Developer Intern</p>
                      
          
                <ul className="text-sm text-gray-400 list-disc ml-5 mt-2 space-y-1">
                  <li>Collaborated on client projects Dhartidhan as well as Labdox official websites.
</li>
                  <li>Developed and maintained website functionalities, templates, and interfaces.</li>
                  <li>Integrated WIX CMS ; worked closely with UI/UX designers.</li>
                </ul>
              </div>
 </CardContent>
          </Card>
           <Card className="bg-[#111] border border-[#222] rounded-2xl">
            <CardContent className="p-5 space-y-4">
              <div>
                  <div className="flex justify-between">
                <h4 className="font-semibold text-amber-50">STC , Northern Railway</h4>
               </div>
                        <p className="text-sm text-gray-400">Software Engineer Intern</p>
                      
          
                <ul className="text-sm text-gray-400 list-disc ml-5 mt-2 space-y-1">
                  <li>Built full-stack web software for digitilizing records of trainees and staff at the Supervisional Training Center.</li>
                  <li>Collaborated with clients to deliver modern digital experiences.</li>
                  <li>Developed RESTful APIs using Node.js + Express; stored and managed data using SQL.</li>
                </ul>
              </div>
            </CardContent>
          </Card>
              <Card className="bg-[#111] border border-[#222] rounded-2xl">
            <CardContent className="p-5 space-y-4">
             <div>
                  <div className="flex justify-between">
                <h4 className="font-semibold text-amber-50">Paycasso</h4>
               </div>
                        <p className="text-sm text-gray-400">Full Stack Developer Intern</p>
                      
          
                <ul className="text-sm text-gray-400 list-disc ml-5 mt-2 space-y-1">
                  <li>Contributed to live product modules including blockchain integration, smart contracts, and payment APIs.</li>
                  <li>Participated in Agile development cycles, sprint planning, and technical brainstorming.</li>
                  <li>Focused on clean UI and optimized backend APIs.</li>
                </ul>
              </div>
            </CardContent>
          </Card>
</div>
          
        
        </div>
           </div>
          {/* <Card className="bg-[#111] border border-[#222] rounded-2xl w-full">
            <CardContent className="p-5 space-y-4">     */}
              <InfiniteMovingCards
        items={testimonials}
        direction="right"
  
        speed="slow"
      />
    {/* </CardContent>
          </Card> */}
      <div>
        <Card className="bg-[#111] border border-[#222] rounded-2xl">
          <CardContent  className=" space-y-4">
    

      {/* Pills row */}
      <div className="flex flex-wrap gap-3 justify-between">
        {/* Age */}
        {/* <div className="inline-flex items-center gap-2 rounded-full bg-[#181818] border border-[#262626] px-3 py-2">
          <Linkedin className="h-3.5 w-3.5 text-zinc-400" />
          <span className="text-xs text-zinc-300"></span>
        </div> */}

        {/* Portfolio / Website */}
        <div className="inline-flex items-center gap-2 rounded-full bg-[#181818] border border-[#262626] px-3 py-2">
          <Globe className="h-3.5 w-3.5 text-zinc-400" />
          <span className="text-xs text-zinc-300">abbasfzd118@gmail.com</span>
        </div>

        {/* Phone */}
        <div className="inline-flex items-center gap-2 rounded-full bg-[#181818] border border-[#262626] px-3 py-2">
          <Phone className="h-3.5 w-3.5 text-zinc-400" />
          <span className="text-xs text-zinc-300">+91 9569082361</span>
        </div>

        {/* Location */}
        <div className="inline-flex items-center gap-2 rounded-full bg-[#181818] border border-[#262626] px-3 py-2">
          <MapPin className="h-3.5 w-3.5 text-zinc-400" />
          <span className="text-xs text-zinc-300">Faizabad, Uttar Pradesh , India</span>
        </div>
      </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
