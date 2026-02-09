// import React from 'react';

// const Navbar = () => {
//   return (
//     <nav className="absolute top-0 w-full z-20 flex justify-between items-center px-10 py-6 text-white">
//       <div className="text-2xl font-bold">FurniShop</div>
//       <ul className="hidden md:flex gap-8 font-medium">
//         <li className="cursor-pointer">Home</li>
//         <li className="cursor-pointer">About</li>
//         <li className="cursor-pointer">Features</li>
//         <li className="cursor-pointer">Contact</li>
//       </ul>
//     </nav>
//   );
// };

// export default Navbar;

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react'; 

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="absolute top-0 w-full z-50 px-6 md:px-10 py-6 text-white">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        <div className="text-2xl font-bold">FurniShop</div>
        
        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 font-medium">
          <li className="cursor-pointer hover:text-primary transition-colors">Home</li>
          <li className="cursor-pointer hover:text-primary transition-colors">About</li>
          <li className="cursor-pointer hover:text-primary transition-colors">Features</li>
          <li className="cursor-pointer hover:text-primary transition-colors">Contact</li>
        </ul>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <ul className="md:hidden absolute top-full left-0 w-full bg-[#232631] p-6 flex flex-col gap-6 shadow-xl animate-in slide-in-from-top">
          <li className="cursor-pointer" onClick={() => setIsOpen(false)}>Home</li>
          <li className="cursor-pointer" onClick={() => setIsOpen(false)}>About</li>
          <li className="cursor-pointer" onClick={() => setIsOpen(false)}>Features</li>
          <li className="cursor-pointer" onClick={() => setIsOpen(false)}>Contact</li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;