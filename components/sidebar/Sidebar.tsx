"use client";
import { NAVLINKS } from "@/constants/navigation";
import { X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dispatch, SetStateAction } from "react";

function Sidebar({
  closeSidebar,
}: {
  closeSidebar: Dispatch<SetStateAction<boolean>>;
}) {
  function toggleSidebar() {
    closeSidebar(false);
  }
  const pathname = usePathname();
  return (
    <aside className="bg-gray-800 h-[50dvh] md:hidden absolute top-0 left-0 right-0">
      <button
        onClick={toggleSidebar}
        className="absolute top-4 right-4 cursor-pointer"
      >
        <X size={48} />
      </button>
      <div className="mt-18 ">
        {NAVLINKS.map(({ lable, Icon, href }) => (
          <Link
            href={href}
            key={lable}
            onClick={toggleSidebar}
            className={`${
              pathname === href
                ? "bg-blue-900"
                : "hover:bg-gray-700/30 text-gray-300"
            } flex items-center gap-2 px-4 py-2 my-2 mx-auto  w-4/5 rounded `}
          >
            <Icon size={24} className="" />
            <span>{lable}</span>
          </Link>
        ))}
      </div>
    </aside>
  );
}

export default Sidebar;
