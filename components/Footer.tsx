import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <>
      {/* Upgraded Border to Slate-800 to match the dark aesthetic */}
      <div className="w-full max-w-5xl mx-auto flex min-h-[72px] items-center justify-between border-t border-slate-800/60 px-5 pb-3 pt-5 lg:min-h-[72px] lg:py-5">
        
        {/* Brand Section */}
        <a href="/" className="group flex items-center gap-2.5">
          <Image
            unoptimized
            src="/img/logo.svg"
            alt="DevSeek Logo"
            width={28}
            height={28}
            // CSS filter trick: Inverts the black logo to white, dims it, and brightens on hover
            className="brightness-0 invert opacity-70 transition-opacity group-hover:opacity-100" 
            style={{ height: "auto" }}
          />
          {/* Rebranded to DevSeek with Monospace tech font */}
          <span className="text-sm font-bold tracking-wider uppercase font-mono text-slate-400 group-hover:text-violet-400 transition-colors duration-300">
            DevSeek
          </span>
        </a>

        {/* Social Links Section */}
        <div className="flex items-center gap-5">
          {/* Replace these links with your actual portfolio/GitHub links! */}
          <Link href={"https://x.com"} target="_blank" className="group">
            <Image
              unoptimized
              src="/img/x.svg"
              alt="Twitter/X"
              width={16}
              height={16}
              className="brightness-0 invert opacity-50 transition-all duration-300 group-hover:opacity-100 group-hover:scale-110"
            />
          </Link>
          <Link href={"https://github.com"} target="_blank" className="group">
            <Image
              unoptimized
              src={"/img/github-footer.svg"}
              alt="GitHub"
              width={18}
              height={18}
              className="brightness-0 invert opacity-50 transition-all duration-300 group-hover:opacity-100 group-hover:scale-110"
            />
          </Link>
        </div>
      </div>
    </>
  );
};

export default Footer;