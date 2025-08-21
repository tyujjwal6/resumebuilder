import React from 'react';
import { ArrowUpRight, Rocket, LightbulbIcon, Users } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="bg-gradient-to-br from-primary-500 to-primary-700 text-white">
      <div className="container mx-auto py-20 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h1 className="text-5xl font-bold">About ATS Resume Builder 🚀</h1>
          <p className="text-lg">
            Simplifying the job search, empowering job seekers.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/10 rounded-xl p-6 space-y-4 text-left flex flex-col">
              <div className="flex items-center space-x-4">
                <div className="bg-primary-400 rounded-full p-2">
                  <Rocket className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-semibold">Our Mission</h3>
              </div>
              <p>
                As a full-stack developer, I've created ATS Resume Builder to help job seekers navigate the complex world of Applicant Tracking Systems and land their dream jobs.
              </p>
            </div>

            <div className="bg-white/10 rounded-xl p-6 space-y-4 text-left flex flex-col">
              <div className="flex items-center space-x-4">
                <div className="bg-primary-400 rounded-full p-2">
                  <ArrowUpRight className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-semibold">Designed for Success</h3>
              </div>
              <p>
                ATS Resume Builder is crafted to create resumes that not only look great, but also pass through the ATS gauntlet with flying colors.
              </p>
            </div>

            <div className="bg-white/10 rounded-xl p-6 space-y-4 text-left flex flex-col">
              <div className="flex items-center space-x-4">
                <div className="bg-primary-400 rounded-full p-2">
                  <LightbulbIcon className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-semibold">Empowering Job Seekers</h3>
              </div>
              <p>
                Our mission is to empower job seekers, giving them the confidence and tools they need to land the job they deserve.
              </p>
            </div>
          </div>

          <div className="flex justify-center">
            <a href="#" className="bg-white text-primary-600 px-6 py-3 rounded-full font-semibold hover:bg-primary-400 hover:text-white transition-colors">
              Get Started <Users className="ml-2 w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;