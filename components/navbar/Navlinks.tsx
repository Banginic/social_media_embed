import { Home } from "lucide-react";
import Link from "next/link";
const NAVLINKS = [
  { lable: "Youtube", href: "/youtube", Icon: Home },
  { lable: "Facebook", href: "/facebook", Icon: Home },
  { lable: "Instagram", href: "/instagram", Icon: Home },
  { lable: "Tiktok", href: "/tiktok", Icon: Home },
  { lable: "WhatsApp", href: "/whatsapp", Icon: Home },
];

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
