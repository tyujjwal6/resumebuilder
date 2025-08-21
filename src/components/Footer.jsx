import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t py-6">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex space-x-4">
          <a href="https://github.com/tyujjwal6" className="text-gray-600 hover:text-primary">
            <Github className="h-5 w-5" />
          </a>
         
          <a href="https://www.linkedin.com/in/ujjwal-singh-me/

" className="text-gray-600 hover:text-primary">
            <Linkedin className="h-5 w-5" />
          </a>
        </div>
        <p className="text-gray-600 text-sm">
          © {new Date().getFullYear()} ATS Resume. 
        </p>
      </div>
    </footer>
  );
};

export default Footer;

