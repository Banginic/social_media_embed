'use client'
import { Logo, Navlinks, Sidebar } from "@/components/index";
import { Menu } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

function Navbar() {
  const [ showSidebar, setSidebar ] = useState(false)
  return (
    <nav className="fixed top-0 left-0 right-0 h-[10dvh] bg-gray-800 text-white  flex items-center justify-between px-4">
      <Link href={"/"}>
        <Logo />
      </Link>
      <div className="hidden md:block">
        <Navlinks />
      </div>
      <div className="flex items-center gap-4">
        <button className="px-4 py-2 rounded-lg  bg-blue-800 cursor-pointer ">
          Get to Us
        </button>
        <button 
        onClick={() => setSidebar(true)}
        className="md:hidden cursor-pointer">
          <Menu size={48} />
        </button>
      </div>
      <>
      {
        showSidebar && <Sidebar closeSidebar={setSidebar} />
      }
      </>
    </nav>
  );
}

export default Navbar;
