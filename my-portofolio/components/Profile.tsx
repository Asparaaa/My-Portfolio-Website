"use client";

import Image from "next/image";
import GradientText from "./GradientText";

export default function Profile() {
  return (
    <section
      id="profile"
      className="w-full min-h-screen flex flex-col justify-start px-8 pt-100 pb-16"
    >
      <div className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16 max-w-4xl mx-auto">
        {/* Photo */}
        <div className="flex-shrink-0">
          <Image
            src="/profile-photo5.jpg"
            alt="Profile-Photo"
            width={300}
            height={300}
            className="w-[400px] h-[400px] object-[50%_40%] rounded-full object-cover border-4 border-blue-700 shadow-xl"
            priority
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                "https://placehold.co/280x280/111827/4F46E5?text=Foto+Kamu";
            }}
          />
        </div>

        {/* Text*/}
        <div className="text-center md:text-left">
          <GradientText
            colors={["#ffffff", "#1F51FF", "#ffffff", "#1F51FF", "#ffffff"]}
            animationSpeed={7}
            showBorder={false}
            className="custom-class"
          >
            <h1 className="text-5xl font-bold mb-4">
              Sulthan Saladin Ramadhana Sulun
            </h1>
          </GradientText>
          {/* Buttons */}
          <div className="mt-8 flex flex-wrap justify-center md:justify-start gap-4">
            {/* CV Buttton*/}
            <a
              href="/api/download-cv"
              className="border-2 border-blue-700 text-blue-400 hover:bg-blue-700 hover:text-white font-bold py-3 px-6 rounded-lg transition-colors flex items-center gap-2"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
              Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
