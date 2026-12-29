import Image from "next/image";
import Link from "next/link";

const socialLinks = [
  {
    href: "https://www.linkedin.com/company/jeunes-developpeurs-africains/posts/",
    label: "LinkedIn",
    path: "M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.44-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.32 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.54V9H7.1v11.45ZM22.22 0H1.77C.8 0 0 .77 0 1.72v20.56C0 23.23.8 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z",
  },
  {
    href: "https://web.facebook.com/profile.php?id=61594529681443",
    label: "Facebook",
    path: "M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07c0 6.02 4.39 11.02 10.13 11.93v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.09 24 18.09 24 12.07Z",
  },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <Link aria-label="JDA, accueil" href="/">
            <Image
              alt="JDA — Jeunes Développeurs Africains"
              className="h-16 w-20 object-contain object-left"
              height={620}
              src="/images/logo-jda-cropped.webp"
              width={760}
            />
          </Link>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-slate-600">
            Suivez-nous
          </span>
          {socialLinks.map((link) => (
            <a
              aria-label={`JDA sur ${link.label}`}
              className="grid size-10 place-items-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-blue-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              href={link.href}
              key={link.label}
              rel="noopener noreferrer"
              target="_blank"
            >
              <svg
                aria-hidden="true"
                className="size-5 fill-current"
                viewBox="0 0 24 24"
              >
                <path d={link.path} />
              </svg>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
