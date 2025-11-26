"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

interface TiltedCardProps {
  title: string;
  description: string;
  imageUrl: string;
  demoUrl?: string;
  githubUrl: string;
}

export const TiltedCard: React.FC<TiltedCardProps> = ({
  title,
  description,
  imageUrl,
  demoUrl,
  githubUrl,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const rotateX = y * 30 - 15;
    const rotateY = x * -30 + 15;

    ref.current.style.setProperty("--rotateX", `${rotateX}deg`);
    ref.current.style.setProperty("--rotateY", `${rotateY}deg`);
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.setProperty("--rotateX", "0deg");
    ref.current.style.setProperty("--rotateY", "0deg");
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[400px] h-[450px] rounded-[30px] border border-gray-700 bg-gray-800/60 shadow-xl transition-all duration-300 ease-out"
      style={{
        transformStyle: "preserve-3d",
        // @ts-ignore
        transform:
          "rotateX(var(--rotateX, 0deg)) rotateY(var(--rotateY, 0deg))",
        perspective: "1000px",
      }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true, amount: 0.3 }}
    >
      <div
        className="absolute inset-6 rounded-[20px] bg-gray-900 shadow-inner overflow-hidden"
        style={{ transform: "translateZ(30px)" }}
      >
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover object-top"
          sizes="(max-width: 768px) 100vw, 300px"
          onError={(e) =>
            ((
              e.target as HTMLImageElement
            ).src = `https://placehold.co/300x550/111827/4F46E5?text=${title.replace(
              " ",
              "+"
            )}`)
          }
        />
      </div>

      <div
        className="absolute bottom-8 left-8 right-8 flex flex-col p-4 bg-gray-900/90 backdrop-blur-md rounded-xl border border-gray-700/50"
        style={{ transform: "translateZ(50px)", zIndex: 10 }}
      >
        <h3 className="text-xl font-bold text-white mb-1">{title}</h3>
        <p className="text-xs text-gray-400 line-clamp-2">{description}</p>

        <div className="mt-3 flex gap-2">
          {demoUrl && (
            <Link
              href={demoUrl}
              target="_blank"
              className="text-xs px-3 py-1 bg-blue-600 rounded-full hover:bg-blue-500 transition-colors text-white font-medium"
            >
              Demo
            </Link>
          )}

          <Link
            href={githubUrl}
            target="_blank"
            className="text-xs px-3 py-1 bg-gray-700 rounded-full hover:bg-gray-600 transition-colors text-white font-medium"
          >
            GitHub
          </Link>
        </div>
      </div>
    </motion.div>
  );
};
