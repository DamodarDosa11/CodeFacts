export const metadata = {
  title: "Contact CodeFacts — Hyderabad & USA",
  description:
    "Get in touch with CodeFacts. We respond within 24 hours. Offices in Hyderabad, India and Sheridan, WY. Discuss AI agents, software development, mobile apps, and more.",
  alternates: { canonical: "/contact" },
  icons: { icon: "/codefactslogo.png" },
  openGraph: {
    title: "Contact CodeFacts",
    description:
      "Discuss your project with our team. We respond within 24 hours.",
    url: "/contact",
    type: "website",
    images: [
      {
        url: "/images/CodeFacts.png",
        width: 1200,
        height: 630,
        alt: "CodeFacts — AI-Native Software Development",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact CodeFacts",
    description:
      "Discuss your project with our team. We respond within 24 hours.",
    images: ["/images/CodeFacts.png"],
  },
};

export default function Layout({ children }) {
  return children;
}