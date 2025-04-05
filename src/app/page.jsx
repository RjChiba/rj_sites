'use client';
import React, { useEffect } from 'react';
import UserHeader from 'src/app/components/UserHeader.jsx';
import LinkChip from 'src/app/components/LinkChip.jsx';
import Separator from 'src/app/components/Separator.jsx';
import Topic from 'src/app/components/Topic.jsx';

export default function Home() {
  // Add fade-in animation effect on page load
  useEffect(() => {
    const animateElements = document.querySelectorAll('.animate-on-load');
    animateElements.forEach((element, index) => {
      setTimeout(() => {
        element.classList.add('animate-fade-in');
      }, 100 * index);
    });
  }, []);

  return (
    <>
      <div className="relative w-full min-h-[100vh] p-4 flex flex-col gap-8 items-center justify-center bg-[url('/img/hero2.jpg')] bg-cover bg-center text-white">
        {/* Gradient overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60 z-0"></div>
        
        <div className="relative z-10 w-full grid grid-cols-12 animate-on-load opacity-0 transition-all duration-700">
          <h1 className="text-6xl sm:text-7xl col-start-2 sm:col-start-3 leading-normal tracking-wider font-bold text-shadow">
            <span className="block hover:text-teal-300 transition-colors duration-300">Empower</span>
            <span className="block hover:text-teal-300 transition-colors duration-300">Through</span>
            <span className="block hover:text-teal-300 transition-colors duration-300">Technology</span>
          </h1>
        </div>
        
        <div className="relative z-10 w-full animate-on-load opacity-0 transition-all duration-700">
          <h2 className="text-xl sm:text-2xl text-center font-light tracking-wide">
            社会全体の課題をITで解決し
            <br/>一人ひとりの尊厳が守られる持続可能な社会を作る
          </h2>
        </div>
        
        <div className="relative z-10 w-full flex flex-col items-center justify-center animate-on-load opacity-0 transition-all duration-700">
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-teal-500 to-blue-500 rounded-full blur opacity-60 group-hover:opacity-100 transition duration-500"></div>
            <img 
              src="/img/face.jpg" 
              alt="Ryuji Chiba" 
              className="relative clip--circle w-[100px] sm:w-[180px] aspect-square object-cover border-2 border-white/50 shadow-lg"
            />
          </div>
        </div>
        
        <div className="relative z-10 w-full flex flex-col py-4 items-center justify-center gap-4 animate-on-load opacity-0 transition-all duration-700">
          <h1 className="text-5xl sm:text-6xl text-center font-bold">Ryuji Chiba</h1>
          <h2 className="text-xl sm:text-2xl text-center font-light tracking-wider">System Engineer / Web Creator</h2>
        </div>
      </div>
      <style jsx global>{`
        .animate-on-load {
          opacity: 0;
        }
        .animate-fade-in {
          opacity: 1;
        }
        .text-shadow {
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
        }
      `}</style>

      <UserHeader />
      <div className="w-full grid grid-cols-12 bg-athena-900">
        <div className="w-full col-start-2 col-span-10 pt-12 pb-8">
          <ul className="m-auto grid place-items-center grid-cols-6 grid-rows-1 gap-8">
            {[
              { href: "http://github.com/rjChiba", imgSrc: "/img/icons/github.png", imgAlt: "GitHub", text: "GitHub" },
              { href: "http://qiita.com/RjChiba", imgSrc: "/img/icons/qiita.png", imgAlt: "Qiita", text: "Qiita" },
              { href: "https://www.linkedin.com/in/chiba-ryuji-78119428a/", imgSrc: "/img/icons/linkedin.png", imgAlt: "LinkedIn", text: "LinkedIn" },
              { href: "https://x.com/rj_phys", imgSrc: "/img/icons/twitter.png", imgAlt: "Twitter", text: "Twitter" },
              { href: "https://orcid.org/0009-0000-4354-9544", imgSrc: "/img/icons/orcid.png", imgAlt: "ORCID", text: "ORCID" },
              { href: "mailto:", imgSrc: "/img/icons/email.png", imgAlt: "Email", text: "Email" }
            ].map((link, index) => (
              <div key={index} className="transform hover:scale-105 transition-transform duration-300">
                <LinkChip 
                  href={link.href} 
                  target="_blank"
                  imgSrc={link.imgSrc}
                  imgAlt={link.imgAlt}
                  text={link.text}
                />
              </div>
            ))}
          </ul>
        </div>
        <div className="col-start-2 col-span-10 py-8 text-white">
          <Separator sx="border-2 border-white"/>
          <div className="p-4 sm:p-10 bg-athena-800/50 my-6 rounded-lg shadow-lg">
            <h3 className="text-2xl sm:text-3xl py-2 tracking-wider font-bold mb-4 border-b border-teal-500/30 pb-2">Current Position</h3>
            <div className="space-y-4 pl-6">
              <div className="timeline-item">
                <p className="py-2 sm:py-0 sm:leading-9 flex flex-col sm:flex-row sm:items-center">
                  <span className="font-semibold text-teal-300 mr-4">2024.04〜</span>
                  <span className="flex-1">■■■ Co., Ltd. システムエンジニア</span>
                </p>
              </div>
              <div className="timeline-item">
                <p className="py-2 sm:py-0 sm:leading-9 flex flex-col sm:flex-row sm:items-center">
                  <span className="font-semibold text-teal-300 mr-4">2021.12〜</span>
                  <span className="flex-1">満洲開拓資料館 ディレクター</span>
                </p>
              </div>
            </div>
          </div>
          
          <Separator sx="border-2 border-white"/>
          
          <div className="p-4 sm:p-10 bg-athena-800/50 my-6 rounded-lg shadow-lg">
            <h3 className="text-2xl sm:text-3xl py-2 tracking-wider font-bold mb-4 border-b border-teal-500/30 pb-2">Career Highlight</h3>
            <div className="space-y-4 pl-6">
              <div className="timeline-item">
                <p className="py-2 sm:py-0 sm:leading-9 flex flex-col sm:flex-row sm:items-center">
                  <span className="font-semibold text-teal-300 mr-4">2024.03</span>
                  <span className="flex-1">東北大学理学研究科 物理学専攻 修士（理学）</span>
                </p>
              </div>
              <div className="timeline-item">
                <p className="py-2 sm:py-0 sm:leading-9 flex flex-col sm:flex-row sm:items-center">
                  <span className="font-semibold text-teal-300 mr-4">2022.04 ~ 2024.03</span>
                  <span className="flex-1">東北大学大学院理学研究科・理学部<wbr/>キャンパスライフ支援室 TA</span>
                </p>
              </div>
              <div className="timeline-item">
                <p className="py-2 sm:py-0 sm:leading-9 flex flex-col sm:flex-row sm:items-center">
                  <span className="font-semibold text-teal-300 mr-4">2022.03</span>
                  <span className="flex-1">東北大学理学部 物理学科 卒業</span>
                </p>
              </div>
              <div className="timeline-item">
                <p className="py-2 sm:py-0 sm:leading-9 flex flex-col sm:flex-row sm:items-center">
                  <span className="font-semibold text-teal-300 mr-4">2018.04 ~ 2024.03</span>
                  <span className="flex-1">東北大学課外・ボランティア活動支援センター<wbr/>（学生スタッフ・准職員）</span>
                </p>
              </div>
              <div className="timeline-item">
                <p className="py-2 sm:py-0 sm:leading-9 flex flex-col sm:flex-row sm:items-center">
                  <span className="font-semibold text-teal-300 mr-4">2018.03</span>
                  <span className="flex-1">富山県立高岡高等学校 理数科学科 卒業</span>
                </p>
              </div>
            </div>
          </div>
          
          <Separator sx="border-2 border-white"/>

          <Topic />
        </div>
      </div>
    </>
  );
}
