
import React from "react";
import Image from "next/image";
import {
  MaskStaggerItem,
  StaggerGroup,
  TextReveal,
} from "@/components/motion/DairyMotion";

interface CertificateItem {
  id: string;
  title: string;
  image: string;
}

const certificates: CertificateItem[] = [
  {
    id: "halal",
    title: "International Halal Certification",
    image: "/images/certificate-halal.webp",
  },
  {
    id: "iso",
    title: "Food Safety Management System ISO 22000:2018",
    image: "/images/certificate-iso.webp",
  },
];

export const CertificationSection: React.FC = () => {
  return (
    <section className="py-14 sm:py-20 bg-gradient-to-b from-[#FFFDF8] via-amber-50/20 to-[#FAF6EE] border-t border-amber-100/80 overflow-hidden">

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <TextReveal className="text-center mb-10 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 font-serif tracking-tight">
            Certifications
          </h2>
        </TextReveal>

        {/* Two Certification Cards in One Line */}
        <StaggerGroup
          staggerDelay={0.14}
          className="grid grid-cols-2 gap-3 sm:gap-6 lg:gap-8 max-w-3xl mx-auto"
        >

          {certificates.map((cert) => (
            <MaskStaggerItem key={cert.id}>
              <div
                className="
                  group
                  relative
                  aspect-square
                  bg-white
                  rounded-xl sm:rounded-3xl
                  border border-amber-200/80
                  shadow-md hover:shadow-xl hover:border-amber-300
                  hover:-translate-y-1
                  transition-[transform,box-shadow,border-color] duration-400 ease-out
                  p-2 sm:p-4
                  flex items-center justify-center
                  overflow-hidden
                "
              >
                <div className="relative w-full h-full">
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    sizes="(max-width: 640px) 50vw, 400px"
                    className="object-contain p-1 sm:p-2 group-hover:scale-103 transition-transform duration-500 ease-out"
                    unoptimized
                  />
                </div>
              </div>
            </MaskStaggerItem>
          ))}

        </StaggerGroup>
      </div>
    </section>
  );
};
