import { NAVLINKS } from "@/constants/navigation";
import Link from "next/link";


function Navlinks() {
  return (
    <ul className="flex items-center gap-4">
      {NAVLINKS.map(({ lable, href }) => (
        <li key={lable}>
          <Link href={href}>{lable}</Link>
        </li>
      ))}
    </ul>
  );
}

export default Navlinks;
