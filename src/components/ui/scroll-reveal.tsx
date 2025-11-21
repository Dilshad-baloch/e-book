// src/app/ui/sticky-scroll-reveal.tsx
"use client";
import React from "react";

export function StickyScroll({ content }: { content: any[] }) {
  return (
    <div className="space-y-20">
      {content.map((item, index) => (
        <div key={index} className="flex flex-col md:flex-row items-center gap-10">
          <div className="md:w-1/2">
            <h3 className="text-2xl font-bold mb-4 text-[#8B0000]">{item.title}</h3>
            <p className="text-gray-700">{item.description}</p>
          </div>
          <div className="md:w-1/2 h-96 rounded-xl overflow-hidden">
            {item.content}
          </div>
        </div>
      ))}
    </div>
  );
}