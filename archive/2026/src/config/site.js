const ANALYTICS_ID = process.env.NEXT_PUBLIC_GA_ID;

export const SITE_CONFIG = {
  urls: {
    base: "https://connect.karthikshetty.info",
    source: "https://github.com/karthikshetty26/connect",
    analyticsScript: `https://www.googletagmanager.com/gtag/js?id=${ANALYTICS_ID}`,
    sharingImage: "/images/sharing/connect-og-image.jpg",
  },

  profile: {
    name: "Karthik Shetty",
    bio: "Curious by nature. Always building something. I build things, chase ideas, and write about what I learn along the way.",
  },

  analytics: {
    id: ANALYTICS_ID,
  },

  uiText: {
    appTitle: "Connect with Karthik Shetty",
    appDescription: "Personal link hub for Karthik Shetty — curious by nature, always building something. Find my personal site, work, writing, GitHub, LinkedIn, YouTube, and socials.",
    openGraphDescription: "Curious by nature. Always building something. All my links in one place.",
    siteName: "Karthik Shetty | Connect",
    sharingImageAlt: "Karthik Shetty - Connect with Me",
    keywords: "Karthik Shetty, personal website, builder, software developer, writing, social links, connect, GitHub, LinkedIn, YouTube, India, Mangaluru, Tulunadu",
    copyToast: "Link copied! Connect with me anytime...",
    toggleThemeAriaLabel: "Toggle Theme",
    copyUrlAriaLabel: "Copy Page URL",
    sourceLabel: "Source",
  },

  blogModal: {
    heading: "Read Writing On",
    ctaLabel: "Read Writing",
    platforms: [
      {
        title: "Hashnode",
        href: "https://karthikshetty.hashnode.dev/",
      },
      {
        title: "Medium",
        href: "https://medium.com/@Karthikshetty26",
      },
    ],
  },

  notFound: {
    code: "404",
    title: "Page not found",
    message: "The page you are looking for might have been moved or doesn't exist.",
    homeHref: "/",
    homeLabel: "Return Home",
  },

  twitter: {
    card: "summary_large_image",
    creator: "@KarthikShettyyy",
    description: "Curious by nature. Always building something. Find all my links in one place.",
  },

  socialLinks: [
    {
      href: "https://karthikshetty.info/",
      name: "Personal Site",
      type: "Website",
      description: "Stories, experiments, and things I've built along the way.",
      linkText: "Explore my work",
    },
    {
      href: "https://www.linkedin.com/in/karthikshetty26/",
      name: "LinkedIn",
      type: "LinkedIn",
      description: "Where I share what I'm building and learning in real-time.",
      linkText: "Connect",
    },
    {
      href: "https://github.com/karthikshetty26",
      name: "GitHub",
      type: "GitHub",
      description: "Experiments, side projects, and the code behind them.",
      linkText: "View Code",
    },
    {
      href: "https://x.com/KarthikShettyyy",
      name: "Twitter / X",
      type: "X",
      description: "Short-form thoughts and real-time updates.",
      linkText: "Follow",
    },
    {
      isModal: true,
      name: "Writing",
      type: "Blog",
      description: "Thoughts, notes, and lessons learned along the way.",
      linkText: "Read Writing",
    },
    {
      href: "https://www.youtube.com/@karthiksinfo2020",
      name: "YouTube",
      type: "YouTube",
      description: "Casual vlogs and trying out different ideas to see what sticks.",
      linkText: "Subscribe",
    },
    {
      href: "https://www.instagram.com/karthikshettysocial/",
      name: "Instagram",
      type: "Instagram",
      description: "Life outside code — places, moments, and everyday things.",
      linkText: "Follow",
    },
    {
      href: `mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL}`,
      name: "Gmail",
      type: "Mail",
      description: "Say hello, share an idea, or just start a conversation.",
      linkText: "Send Email",
      isHighlight: true,
    },
  ],
};
