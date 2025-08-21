import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Check, Sparkles } from 'lucide-react';

const CompanyLogos = () => {
  const companies = [
    {
      name: "Google",
      logo: (
        <svg className="w-24 h-8" viewBox="0 0 272 92" xmlns="http://www.w3.org/2000/svg">
          <path fill="#4285F4" d="M115.75 47.18c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18C71.25 34.32 81.24 25 93.5 25s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44S80.99 39.2 80.99 47.18c0 7.9 5.79 13.44 12.51 13.44s12.51-5.55 12.51-13.44z"/>
          <path fill="#EA4335" d="M163.75 47.18c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18c0-12.85 9.99-22.18 22.25-22.18s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44s-12.51 5.46-12.51 13.44c0 7.9 5.79 13.44 12.51 13.44s12.51-5.55 12.51-13.44z"/>
          <path fill="#FBBC05" d="M209.75 26.34v39.82c0 16.38-9.66 23.07-21.08 23.07-10.75 0-17.22-7.19-19.66-13.07l8.48-3.53c1.51 3.61 5.21 7.87 11.17 7.87 7.31 0 11.84-4.51 11.84-13v-3.19h-.34c-2.18 2.69-6.38 5.04-11.68 5.04-11.09 0-21.25-9.66-21.25-22.09 0-12.52 10.16-22.26 21.25-22.26 5.29 0 9.49 2.35 11.68 4.96h.34v-3.61h9.25zm-8.56 20.92c0-7.81-5.21-13.52-11.84-13.52-6.72 0-12.35 5.71-12.35 13.52 0 7.73 5.63 13.36 12.35 13.36 6.63 0 11.84-5.63 11.84-13.36z"/>
          <path fill="#4285F4" d="M225 3v65h-9.5V3h9.5z"/>
          <path fill="#34A853" d="M262.02 54.48l7.56 5.04c-2.44 3.61-8.32 9.83-18.48 9.83-12.6 0-22.01-9.74-22.01-22.18 0-13.19 9.49-22.18 20.92-22.18 11.51 0 17.14 9.16 18.98 14.11l1.01 2.52-29.65 12.28c2.27 4.45 5.8 6.72 10.75 6.72 4.96 0 8.4-2.44 10.92-6.14zm-23.27-7.98l19.82-8.23c-1.09-2.77-4.37-4.7-8.23-4.7-4.95 0-11.84 4.37-11.59 12.93z"/>
          <path fill="#EA4335" d="M35.29 41.41V32H67c.31 1.64.47 3.58.47 5.68 0 7.06-1.93 15.79-8.15 22.01-6.05 6.3-13.78 9.66-24.02 9.66C16.32 69.35.36 53.89.36 34.91.36 15.93 16.32.47 35.3.47c10.5 0 17.98 4.12 23.6 9.49l-6.64 6.64c-4.03-3.78-9.49-6.72-16.97-6.72-13.86 0-24.7 11.17-24.7 25.03 0 13.86 10.84 25.03 24.7 25.03 8.99 0 14.11-3.61 17.39-6.89 2.66-2.66 4.41-6.46 5.1-11.65l-22.49.01z"/>
        </svg>
      )
    },
    {
      name: "Microsoft",
      logo: (
        <svg className="w-24 h-8" viewBox="0 0 23 23" xmlns="http://www.w3.org/2000/svg">
          <path fill="#f25022" d="M1 1h9v9H1z"/>
          <path fill="#00a4ef" d="M1 11h9v9H1z"/>
          <path fill="#7fba00" d="M11 1h9v9h-9z"/>
          <path fill="#ffb900" d="M11 11h9v9h-9z"/>
        </svg>
      )
    },
    {
      name: "Apple",
      logo: (
        <svg className="w-24 h-8 dark:invert" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
          <path d="M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516.024.034 1.52.087 2.475-1.258.955-1.345.762-2.391.728-2.43zm3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422.212-2.189 1.675-2.789 1.698-2.854.023-.065-.597-.79-1.254-1.157a3.692 3.692 0 0 0-1.563-.434c-.108-.003-.483-.095-1.254.116-.508.139-1.653.589-1.968.607-.316.018-1.256-.522-2.267-.665-.647-.125-1.333.131-1.824.328-.49.196-1.422.754-2.074 2.237-.652 1.482-.311 3.83-.067 4.56.244.729.625 1.924 1.273 2.796.576.984 1.34 1.667 1.659 1.899.319.232 1.219.386 1.843.067.502-.308 1.408-.485 1.766-.472.357.013 1.061.154 1.782.539.571.197 1.111.115 1.652-.105.541-.221 1.324-1.059 2.238-2.758.347-.79.505-1.217.473-1.282z" fill="currentColor"/>
        </svg>
      )
    },
    {
      name: "Meta",
      logo: (
        <svg className="w-24 h-8" viewBox="0 0 320 80" xmlns="http://www.w3.org/2000/svg">
          <path className="dark:fill-blue-400" d="M284.9 24.1c-3.8 0-6.9-3.1-6.9-6.9s3.1-6.9 6.9-6.9 6.9 3.1 6.9 6.9c0 3.8-3.1 6.9-6.9 6.9zm-231.7-7c0-3.8-3.1-6.9-6.9-6.9s-6.9 3.1-6.9 6.9 3.1 6.9 6.9 6.9c3.8.1 6.9-3 6.9-6.9zm231.7 14.9c-3.8 0-6.9 3.1-6.9 6.9 0 3.8 3.1 6.9 6.9 6.9s6.9-3.1 6.9-6.9c0-3.8-3.1-6.9-6.9-6.9zm-231.7 7c0 3.8-3.1 6.9-6.9 6.9s-6.9-3.1-6.9-6.9 3.1-6.9 6.9-6.9c3.8-.1 6.9 3 6.9 6.9zm142.5-29.8h-53.2c-3.8 0-6.9 3.1-6.9 6.9v53.2c0 3.8 3.1 6.9 6.9 6.9h53.2c3.8 0 6.9-3.1 6.9-6.9V16.1c0-3.8-3.1-6.9-6.9-6.9zm-89.3 0H53.2c-3.8 0-6.9 3.1-6.9 6.9v53.2c0 3.8 3.1 6.9 6.9 6.9h53.2c3.8 0 6.9-3.1 6.9-6.9V16.1c0-3.8-3.1-6.9-6.9-6.9zm178.6 0h-53.2c-3.8 0-6.9 3.1-6.9 6.9v53.2c0 3.8 3.1 6.9 6.9 6.9h53.2c3.8 0 6.9-3.1 6.9-6.9V16.1c0-3.8-3.1-6.9-6.9-6.9z" fill="#0668E1"/>
        </svg>
      )
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % companies.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [companies.length]);

  return (
    <div className="relative h-16 overflow-hidden">
      <div className="absolute w-full flex justify-center items-center">
        {companies.map((company, index) => (
          <div
            key={company.name}
            className="absolute transition-all duration-700 mt-10 transform"
            style={{
              opacity: index === activeIndex ? 1 : 0,
              transform: `translateY(${index === activeIndex ? 0 : '20px'}) scale(${index === activeIndex ? 1 : 0.8})`,
              zIndex: index === activeIndex ? 1 : 0
            }}
          >
            {company.logo}
          </div>
        ))}
      </div>
    </div>
  );
};

const Hero = () => {
  const features = [
    'ATS-Friendly Templates',
    '90+ Success Rate',
    'Professional Formats',
    'Easy to Use Builder'
  ];

  return (
    <div className="relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsl(var(--primary))_0%,transparent_60%)] opacity-[0.03]" />
      
      <div className="container mx-auto px-4 py-24 relative">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-card rounded-full shadow-sm mb-8">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-card-foreground">
              Intelligent Resume Builder
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground">
            Create Your Professional Resume
            <span className="block text-2xl md:text-3xl mt-4 font-normal text-muted-foreground">
              Optimized for Modern ATS Systems
            </span>
          </h1>
          
          <p className="text-lg text-muted-foreground mb-12 leading-relaxed max-w-2xl mx-auto">
            Build an ATS-friendly resume that maintains a 
            <span className="text-primary font-medium"> 90% success rate</span>. 
            Our intelligent system ensures your experience shines through.
          </p>
          
          <div className="mt-20">
            <p className="text-sm text-muted-foreground mb-6">
              Trusted by professionals for leading companies
            </p>
            <CompanyLogos />
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto mt-16">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-2 p-4 rounded-lg bg-card shadow-sm border border-border"
              >
                <div className="bg-primary/10 p-1.5 rounded-full">
                  <Check className="h-4 w-4 text-primary" />
                </div>
                <span className="text-sm text-card-foreground font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;