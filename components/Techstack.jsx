'use client';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';

function Techstack() {
  const router = useRouter();
  const techData = {
    frontend: {
      buttonText: "Know More About Our Frontend Development", link: "/frontend-design-development",
      items: [
        { name: "React.js", icon: "/images/react.svg" },
        { name: "Angular", icon: "/images/angular.svg" },
        { name: "Vue.js", icon: "/images/vue.svg" },
        { name: "Next.js", icon: "/images/next.svg" },
        { name: "HTML5", icon: "/images/html.svg" },
        { name: "CSS3", icon: "/images/css.svg" },
        { name: "Tailwind CSS", icon: "/images/tailwind.svg" },
      ],
    },

    backend: {
      buttonText: "Know More About Our Backend Development", link: "/backend-development",
      items: [
        { name: "Node.js", icon: "/images/node.svg" },
        { name: "Express.js", icon: "/images/express.svg" },
        { name: "Java", icon: "/images/java.svg" },
        { name: "Python", icon: "/images/python.svg" },
        { name: "PHP", icon: "/images/php.svg" },
        { name: "Django", icon: "/images/django.svg" },
        { name: "Go", icon: "/images/go.svg" },
      ],
    },

    mobile: {
      buttonText: "Know More About Our Mobile App", link: "/mobile-app-development",
      items: [
        { name: "Swift", icon: "/images/swift.svg" },
        { name: "Objective-C", icon: "/images/objectc.svg" },
        { name: "Kotlin", icon: "/images/kotlin.svg" },
        { name: "Java", icon: "/images/java.svg" },
        { name: "Flutter", icon: "/images/flutter.svg" },
        { name: "React Native", icon: "/images/reactnative.svg" },
      ],
    },

    cloud: {
      buttonText: "Know More About Our DevOps", link: "/devops",
      items: [
        { name: "AWS", icon: "/images/aws.svg" },
        { name: "Kubernetes", icon: "/images/kubernetes.svg" },
        { name: "Terraform", icon: "/images/terraform.svg" },
        { name: "Jenkins", icon: "/images/jenkins.svg" },
        { name: "GitHub Actions", icon: "/images/githubactions.svg" },
        { name: "GitLab CI/CD", icon: "/images/gitlab.svg" },
      ],
    },

    database: {
      buttonText: "Know More About Our Databases", link: "#",
      items: [
        { name: "MySQL", icon: "/images/mysql.svg" },
        { name: "PostgreSQL", icon: "/images/postgresql.svg" },
        { name: "MongoDB", icon: "/images/mongodb.svg" },
        { name: "SQL Server", icon: "/images/sqlserver.svg" },
        { name: "DynamoDB", icon: "/images/dynamodb.svg" },
      ],
    },
  };

  const tabs = [
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'mobile', label: 'Mobile' },
    { id: 'cloud', label: 'Cloud' },
    { id: 'database', label: 'Databases' },
  ];

  const [activeTab, setActiveTab] = useState('frontend');

  return (
    <section className="bg-[#0f172a] text-white py-16">
        <h1 className='text-white text-4xl font-bold text-center'>Technology Stack</h1>
        <p className='text-white text-2xl font-medium text-center mt-8 px-10'>
            Our development stack includes the best tools and frameworks to deliver fast, secure, and scalable applications.
        </p>
      {/* Tabs */}
      <div className="flex justify-center gap-10 border-b border-gray-600 mt-12">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`pb-3 text-sm font-semibold relative transition
              ${
                activeTab === tab.id
                  ? "text-white after:absolute after:left-0 after:-bottom-px after:w-full after:h-0.5 after:bg-blue-500"
                  : "text-gray-400 hover:text-white"
              }
            `}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto mt-10 sm:mt-12">
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 xl:grid-cols-6 gap-6 sm:gap-8 md:gap-10 place-items-center">
          {techData[activeTab]?.items.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center gap-2 text-gray-300 hover:text-white transition"
            >
              <img src={item.icon} alt={item.name} className='h-12 ' loading="lazy" decoding="async"/>
              <p className="text-sm">{item.name}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="flex justify-center mt-12">
          <button onClick={() => {
            const linkk = techData[activeTab]?.link;
            if (linkk) router.push(linkk);
          }} className="group bg-blue-500 hover:bg-blue-600 transition px-6 py-3 rounded-lg font-semibold flex items-center gap-2">
            {techData[activeTab]?.buttonText}
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}

export default Techstack;