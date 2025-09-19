"use client";
import { ThreeDMarquee } from "@/components/ui/3d-marquee";

export default function ThreeDMarqueeDemo() {
  const images = [
  "public/images/india3.jpg",
  "public/images/india3.jpg",
  "public/images/india3.jpg",
  "public/images/india3.jpg",
  "public/images/india3.jpg",
  "public/images/india3.jpg",
  "public/images/india3.jpg",
  "public/images/india3.jpg",
   "public/images/india2.jpeg",
    "public/images/india2.jpeg",
      "public/images/india3.jpg",
    "public/images/india2.jpeg",
    "public/images/india2.jpeg",
      "public/images/india3.jpg",
    "public/images/india4.jpeg",
     "public/images/india2.jpeg",
     "public/images/india4.jpeg",
       "public/images/india3.jpg",
      "public/images/india2.jpeg",
      "public/images/india4.jpeg",
      "public/images/india.png",
       "public/images/india2.jpeg",
       "public/images/india4.jpeg",
       "public/images/india.png",
        "public/images/india2.jpeg",
        "public/images/india4.jpeg",
        "public/images/india.png",
        "public/images/india.png",
         "public/images/india.png",
          "public/images/india.png",
           "public/images/india.png",
            "public/images/india.png",
    "/images/india.png",
    "https://assets.aceternity.com/world-map.webp",
  ];
  
  return (
    <div className="mx-auto my-10 max-w-7xl rounded-3xl bg-gray-950/5 p-2 ring-1 ring-neutral-700/10 dark:bg-neutral-800">
      <ThreeDMarquee images={images} />
    </div>
  );
}