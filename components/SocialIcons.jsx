export default function SocialIcons({ social = {}, className = "" }) {
  const items = [
    {
      name: "Facebook",
      url: social.facebook || "#",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5" aria-hidden="true">
          <path d="M13.5 9H16l-.5 3h-2v9h-3v-9H9V9h1.5V7.3C10.5 5.2 11.7 4 14 4c.9 0 1.7.1 2 .1v2.6h-1.4c-1 0-1.1.5-1.1 1.2V9z" />
        </svg>
      ),
    },
    {
      name: "Instagram",
      url: social.instagram || "#",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ),
    },
    {
      name: "X (Twitter)",
      url: social.twitter || "#",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      name: "YouTube",
      url: social.youtube || "#",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
          <path d="M23.498 6.186a2.996 2.996 0 0 0-2.108-2.12C19.53 3.5 12 3.5 12 3.5s-7.53 0-9.39.566a2.996 2.996 0 0 0-2.108 2.12C0 8.055 0 12 0 12s0 3.945.502 5.814a2.996 2.996 0 0 0 2.108 2.12C4.47 20.5 12 20.5 12 20.5s7.53 0 9.39-.566a2.996 2.996 0 0 0 2.108-2.12C24 15.945 24 12 24 12s0-3.945-.502-5.814zM9.75 15.568V8.432L15.818 12 9.75 15.568z" />
        </svg>
      ),
    },
  ];

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {items.map((item) => (
        <a
          key={item.name}
          href={item.url}
          target="_blank"
          rel="noreferrer"
          aria-label={item.name}
          title={item.name}
          className="w-8 h-8 rounded-full bg-black hover:bg-[#ec3535] text-white inline-flex items-center justify-center transition-colors"
        >
          {item.icon}
        </a>
      ))}
    </div>
  );
}
