"use client";
import React from 'react';
import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  return (
   <footer className="bottom-0 left-0 w-full bg-gray-800 text-white p-4 text-center z-50">
    <h2 className="text-lg font-semibold mb-2">Stay Connected with QuizSetu!</h2>
    <div className="flex justify-center space-x-4 mb-2">
        <a href='#'>
        <Facebook className="w-5 h-5 hover:text-blue-400 transition " />
        </a>
        <a href='#'>
        <Instagram className="w-5 h-5 hover:text-pink-400 transition" />
        </a>
        <a href='#'>
        <Twitter className="w-5 h-5 hover:text-blue-400 transition" />
        </a>
        <a href='#'>
        <Linkedin className="w-5 h-5 hover:text-blue-600 transition" />
      </a>
    </div>  
    <p className=" ">© 2025 QuizSetu. All rights reserved. | Developed by Vedanta Core</p>
   </footer>
  );
}
