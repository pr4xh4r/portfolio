import React from 'react';

export const About: React.FC = () => {
  return (
    <section id="about" className="relative py-14 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-left">
      {/* Section Header */}
      <div className="flex items-center gap-4 mb-10">
        <h2 className="text-2xl sm:text-3xl font-pixel-head font-bold tracking-tight text-[var(--text-heading)] whitespace-nowrap">
          About
        </h2>
        <div className="h-[1px] bg-[var(--border-subtle)] flex-grow max-w-md"></div>
      </div>

      {/* Editorial About Sheet */}
      <div className="cred-card rounded-none p-6 sm:p-8 space-y-4">
        <h3 className="text-lg sm:text-xl font-bold text-[var(--text-heading)] leading-snug">
          Hi, I&apos;m Prakhar Sharma — curious about how everything works.
        </h3>
        <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
          When I run into a problem, I don&apos;t just copy how someone else patched it. I apply first-principles thinking — breaking things down to the basics until I see what&apos;s actually going on — and then build a solution that works.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
          Outside hardware and code, I spend a lot of time reading and thinking about rockets, spaceflight, and how the universe works. To me, it is all the same curiosity: understand the physics, respect the constraints, and build things that genuinely help people.
        </p>
      </div>
    </section>
  );
};
