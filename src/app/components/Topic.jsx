'use client';
import React from 'react';
import Separator from 'src/app/components/Separator.jsx';

// Single reusable Topic component
function TopicItem({ title, subtitle, items }) {
  // Determine column start and padding direction based on alignment

  return (
    <div className="p-4 sm:p-10 bg-athena-800/50 my-6 rounded-lg shadow-lg">
      <h3 className="text-4xl font-serif font-normal mb-4">
        {title}
        <span className="text-sm text-gray-400 font-serif"> ({subtitle})</span>
      </h3>
      <Separator sx="border-b border-gray-400 my-4"/>

      <div className="space-y-4 pl-6">
        {items.map((item, index) => (
          <div className="timeline-item" key={index}>
            <p className="py-2 sm:py-0 sm:leading-9 flex flex-col sm:flex-row sm:items-center font-serif">
              {item.heading}
            </p>
            <p className="text-gray-400 font-serif">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Topic() {
  // Data for each topic
  const topicData = [
    {
      title: "ウェブ・システム開発",
      subtitle: "Web / System Development",
      items: [
        {
          heading: "ウェブアプリケーション",
          description: "HTML、CSS (& tailwind.css, SCSS)、JavaScript (& React.js、Material UI)"
        },
        {
          heading: "コンピューティング",
          description: "Julia、C++、Python、Perl"
        },
        {
          heading: "データ基盤",
          description: "PostgreSQL、MySQL、NoSQL (SPARQL)、Prisma"
        },
        {
          heading: "コンピューティング基盤",
          description: "Apache Server、Google Cloud、AWS"
        }
      ]
    },
    {
      title: "歴史・社会学",
      subtitle: "History and Sociology",
      items: [
        {
          heading: "日中近現代史",
          description: "日中戦争、大東亜共栄圏構想"
        },
        {
          heading: "満蒙開拓・戦後恩給事業",
          description: "農山漁村厚生運動、人ロ政策確立要綱、中国残留孤児、国家賠償訴訟"
        },
        {
          heading: "共生社会",
          description: "移民の社会統合、排除と包摂、オーラルヒストリー"
        }
      ]
    },
    {
      title: "デジタルアーカイブ",
      subtitle: "Digital Archives",
      items: [
        {
          heading: "プラットフォーム",
          description: "満洲開拓資料館、ChronoLink"
        },
        {
          heading: "管理技術",
          description: "メタデータ、RDF (Resource Description Framework)"
        },
        {
          heading: "可視化・表現",
          description: "3D都市モデル"
        }
      ]
    }
  ];

  return (
    <>
      <h2 className="text-4xl font-serif font-normal pt-10">Interests & Skills</h2>
      <Separator sx="border-b border-gray-400 my-4"/>
      {topicData.map((topic, index) => (
        <TopicItem
          key={index}
          title={topic.title}
          subtitle={topic.subtitle}
          items={topic.items}
        />
      ))}
    </>
  );
}
