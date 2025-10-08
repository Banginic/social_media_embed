import { Logo, Navlinks } from "@/components/index";
import Link from "next/link";

function Navbar() {
  return (
    <nav className="h-[10dvh] bg-gray-800 text-white  flex items-center justify-between px-4">
      <Link href={"/"}>
        <Logo />
      </Link>
        <div className="hidden md:block">
          <Navlinks />
        </div>
        <button className="px-4 py-2 rounded-lg bg-gray-500 cursor-pointer ">Get to Us</button>
    </nav>
  );
}

export default Navbar;
