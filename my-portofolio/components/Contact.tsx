"use client";

import FlowingMenu from "./FlowingMenu";

export default function Contact() {
  const contactItems = [
    {
      text: "Email",
      link: "mailto:sulthansulun04@gmail.com",
      image: "/envelope.svg",
    },
    {
      text: "LinkedIn",
      link: "https://www.linkedin.com/in/sulthan-saladin-ramadhana-sulun-465205294/",
      image: "/linkedin.svg",
      imageSize: "w-[100px] h-[100px]",
    },
    {
      text: "GitHub",
      link: "https://github.com/Asparaaa",
      image: "/github.svg",
      imageSize: "w-[100px] h-[100px]",
    },
  ];

  return (
    <section
      id="contact"
      className="w-full h-screen flex flex-col items-center justify-center py-20 overflow-hidden"
    >
      <h2 className="text-5xl font-bold mb-20 text-white">Contact Me</h2>

      <div className="w-full h-[60vh] border-t border-white/20">
        <FlowingMenu items={contactItems} />
      </div>
    </section>
  );
}
