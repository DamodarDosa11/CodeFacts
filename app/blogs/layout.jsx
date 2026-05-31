export const metadata = {
  title: "CodeFacts Blog — Field Notes from Production Software",
  description:
    "Deep-dives, case write-ups, and honest takes from the CodeFacts team — covering AI agents, ERP, CRM, IoT, and the realities of building production software for startups and enterprises.",
  alternates: { canonical: "/blogs" },
  openGraph: {
    title: "CodeFacts Blog — Field Notes",
    description:
      "Deep-dives, case write-ups, and honest takes from the CodeFacts team.",
    url: "/blogs",
    type: "website",
  },
  twitter: {
    title: "CodeFacts Blog",
    description:
      "Field notes and deep-dives from the CodeFacts team.",
  },
};

export default function Layout({ children }) {
  return children;
}
