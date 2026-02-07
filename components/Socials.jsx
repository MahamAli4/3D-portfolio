import Link from "next/link";

import {
  RiYoutubeLine,
  RiInstagramLine,
  RiFacebookLine,
  RiDribbbleLine,
  RiGithubLine,
  RiPinterestLine,
  RiLinkedinLine,
} from "react-icons/ri";
import { SiUpwork, SiFiverr, SiBehance } from "react-icons/si";

export const socialData = [
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/maham-naeem-3675b8345/",
    Icon: RiLinkedinLine,
  },
  {
    name: "Github",
    link: "https://github.com/MahamAli4",
    Icon: RiGithubLine,
  },
  {
    name: "Upwork",
    link: "https://www.upwork.com/freelancers/~014bf5fdbc5cf65229?viewMode=1",
    Icon: SiUpwork,
  },
  {
    name: "Fiverr",
    link: "https://www.fiverr.com/mahamali126",
    Icon: SiFiverr,
  },
  {
    name: "Behance",
    link: "https://www.behance.net/mahamalifa",
    Icon: SiBehance,
  },
  {
    name: "Instagram",
    link: "https://www.instagram.com/mahamalifa/",
    Icon: RiInstagramLine,
  },
  {
    name: "Facebook",
    link: "https://www.facebook.com/profile.php?id=100085718102955",
    Icon: RiFacebookLine,
  },
];

const Socials = () => {
  return (
    <div className="flex items-center gap-x-5 text-lg">
      {socialData.map((social, i) => (
        <Link
          key={i}
          title={social.name}
          href={social.link}
          target="_blank"
          rel="noreferrer noopener"
          className={`${social.name === "Github"
              ? "bg-accent rounded-full p-[5px] hover:text-white"
              : social.name === "Fiverr"
                ? "text-2xl hover:text-accent"
                : "hover:text-accent"
            } transition-all duration-300`}
        >
          <social.Icon aria-hidden />
          <span className="sr-only">{social.name}</span>
        </Link>
      ))}
    </div>
  );
};

export default Socials;
