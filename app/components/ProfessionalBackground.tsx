"use client";
import { useState } from "react";

const backgroundItems = [
    {
        title: "Education",
        content: [
            "Psy.D. in Clinical Psychology, Pepperdine University",
            "M.A. in Psychology, Pepperdine University",
            "B.A. in Psychology, UCLA"
        ]
    },
    {
        title: "Licensure",
        content: [
            "Licensed Psychologist in California (PSY12345)"
        ]
    },
    {
        title: "Certifications",
        content: [
            "Certified in EMDR Therapy",
            "Certified Clinical Trauma Professional (CCTP)",
            "Mindfulness-Based Stress Reduction (MBSR) Teacher"
        ]
    }
];

export default function ProfessionalBackground() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section className="bg-[#EAE6E1] py-24 px-6">
            <div className="max-w-3xl mx-auto text-center">
                <h2 className="text-3xl md:text-5xl font-serif text-primary mb-12">
                    My Professional Background
                </h2>

                <div className="space-y-0 border-t border-primary">
                    {backgroundItems.map((item, index) => (
                        <div key={index} className="border-b border-primary">
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full flex items-center justify-between py-6 text-left hover:bg-black/5 transition-colors px-4"
                            >
                                <span className="text-lg md:text-xl font-medium text-primary">
                                    {item.title}
                                </span>
                                <span className="text-xl text-primary">
                                    {openIndex === index ? "−" : "+"}
                                </span>
                            </button>
                            <div
                                className={`grid transition-all duration-300 ease-in-out ${openIndex === index ? "grid-rows-[1fr] opacity-100 pb-6" : "grid-rows-[0fr] opacity-0"
                                    }`}
                            >
                                <div className="overflow-hidden text-left px-4">
                                    <ul className="space-y-2 text-primary/80">
                                        {item.content.map((line, i) => (
                                            <li key={i}>• {line}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
