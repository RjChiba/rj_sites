'use client';
import React from 'react';
import UserHeader from 'src/app/components/UserHeader.jsx';
import LinkChip from 'src/app/components/LinkChip.jsx';
import Separator from 'src/app/components/Separator.jsx';
import Topic from 'src/app/components/Topic.jsx';

export default function Home() {
  return (
    <>
      <div className="w-full h-[100vh] p-4 bg-gray-100 flex flex-col gap-8 items-center justify-center bg-[url('/img/hero2.jpg')] bg-cover bg-center text-white">
        <div className="w-full grid grid-cols-12">
          <h1 className="text-6xl sm:text-7xl col-start-2 sm:col-start-3 leading-normal tracking-wider opacity-[0.6]">
            Empower
            <br/>Through
            <br/>Technology
          </h1>
        </div>
        <div className="w-full">
          <h2 className="text-xl sm:text-2xl text-center opacity-[0.6]">
            社会全体の課題をITで解決し
            <br/>一人ひとりの尊厳が守られる持続可能な社会を作る
          </h2>
        </div>
        <div className="w-full flex flex-col items-center justify-center">
          <img src="/img/face.jpg" alt="" className="clip--circle w-[80px] sm:w-[160px] aspect-square object-cover"/>
        </div>
        <div className="w-full col-start-2 col-span-10 flex flex-col py-4 item-center justify-center gap-4">
          <h1 className="text-6xl text-center">Ryuji Chiba</h1>
          <h2 className="text-xl text-center">System Engineer / Web Creator</h2>
        </div>
      </div>
      <UserHeader />
      <div className="w-full grid grid-cols-12 bg-athena-900">
        <div className="w-full col-start-2 col-span-10 pt-8 pb-4">
          {/*<ul className="flex flex-row justify-center item-center gap-8">*/}
          <ul className="m-auto grid place-items-center grid-cols-2 grid-rows-3 sm:grid-cols-6 sm:grid-rows-1 gap-8">
            <LinkChip 
              href="http://github.com/rjChiba" 
              target="_blank"
              imgSrc="/img/icons/github.png"
              imgAlt="GitHub"
              text="GitHub"
            />
            <LinkChip 
              href="http://qiita.com/RjChiba" 
              target="_blank"
              imgSrc="/img/icons/qiita.png"
              imgAlt="Qiita"
              text="Qiita"
            />
            <LinkChip 
              href="https://www.linkedin.com/in/chiba-ryuji-78119428a/" 
              target="_blank"
              imgSrc="/img/icons/linkedin.png"
              imgAlt="LinkedIn"
              text="LinkedIn"
            />
            <LinkChip 
              href="https://x.com/rj_phys" 
              target="_blank"
              imgSrc="/img/icons/twitter.png"
              imgAlt="Twitter"
              text="Twitter"
            />
            <LinkChip 
              href="https://orcid.org/0009-0000-4354-9544" 
              target="_blank"
              imgSrc="/img/icons/orcid.png"
              imgAlt="ORCID"
              text="ORCID"
            />
            <LinkChip 
              href="mailto:"
              target="_blank"
              imgSrc="/img/icons/email.png"
              imgAlt="Email"
              text="Email"
            />
          </ul>
        </div>
        <div className="col-start-2 col-span-10 py-4 text-white">
          <Separator sx="border-2 border-white"/>
          <div className="p-2 sm:p-8">
            <h3 className="text-2xl py-2 tracking-wider">Current Position</h3>
            <p className="py-2 sm:py-0 sm:leading-9">
              2024.04〜
              <span className="hidden sm:inline"> : </span>
              <span className="inline sm:hidden"><br/></span>
              ■■■ Co., Ltd. システムエンジニア
            </p>
            <p className="py-2 sm:py-0 sm:leading-9">
              2021.12〜
              <span className="hidden sm:inline"> : </span>
              <span className="inline sm:hidden"><br/></span>
              満洲開拓資料館 ディレクター
            </p>
          </div>
          <Separator sx="border-2 border-white"/>
          <div className="p-2 sm:p-8">
            <h3 className="text-2xl py-2 tracking-wider">Career Highlight</h3>
            <p className="py-2 sm:py-0 sm:leading-9">2022.04 ~ 2024.03
              <span className="hidden sm:inline"> : </span>
              <span className="inline sm:hidden"><br/></span>
              東北大学大学院理学研究科・理学部<wbr/>キャンパスライフ支援室 TA
            </p>
            <p className="py-2 sm:py-0 sm:leading-9">2018.04 ~ 2024.03
              <span className="hidden sm:inline"> : </span>
              <span className="inline sm:hidden"><br/></span>
              東北大学課外・ボランティア活動支援センター<wbr/>（学生スタッフ・准職員）
            </p>
            <p className="py-2 sm:py-0 sm:leading-9">2024.03
              <span className="hidden sm:inline"> : </span>
              <span className="inline sm:hidden"><br/></span>
              東北大学理学研究科 物理学専攻 修士（理学）
            </p>
            <p className="py-2 sm:py-0 sm:leading-9">2022.03
              <span className="hidden sm:inline"> : </span>
              <span className="inline sm:hidden"><br/></span>
              東北大学理学部 物理学科 卒業
            </p>
            <p className="py-2 sm:py-0 sm:leading-9">2018.03
              <span className="hidden sm:inline"> : </span>
              <span className="inline sm:hidden"><br/></span>
              富山県立高岡高等学校 理数科学科 卒業
            </p>
          </div>
          <Separator sx="border-2 border-white"/>
        </div>
      </div>
      <div className="w-full grid grid-cols-12 bg-athena-900">
        <Topic />
        <div className="col-start-2 col-span-10 py-4">
          <Separator sx="border-2 border-white"/>
        </div>
      </div>
    </>
  );
}
