"use client";

import { TiltedCard } from "./TiltedCard";

export default function Projects() {
  return (
    <section
      id="projects"
      className="w-full min-h-screen flex flex-col items-center py-30 px-8"
    >
      <h2 className="text-5xl font-bold text-center mb-32">My Projects</h2>

      <div className="w-full flex flex-wrap justify-center items-center gap-16 max-w-6xl py-40">
        <TiltedCard
          title="Project 1: Simple Course Website"
          description="My first project using HTML, CSS, and JavaScript."
          imageUrl="/simplewebcourse.png"
          //demoUrl="#"
          githubUrl="https://github.com/Asparaaa/MidProject-BNCC-LnT-FrontendDevelopment-2023"
        />

        <TiltedCard
          title="Project 2: EnerTrack"
          description="An Mobile App for Energy Consumption Tracking using React Native."
          imageUrl="/enertrack2.jpg"
          //demoUrl="#"
          githubUrl="https://github.com/Asparaaa/Project-EnerTrack"
        />
      </div>
    </section>
  );
}
