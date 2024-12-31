'use clinet';
import React from 'react';

function Topic1() {
	return (
		<div className="col-start-2 col-span-11 bg-teal-950 my-4 py-4 text-white">
			<div className="w-full flex flex-col sm:flex-row justify-top item-center pr-[calc(100vw/12)]">
				<div className="mb-4 m-4 w-[100%] sm:w-[50%]">
					<p className="text-2xl sm:text-3xl">ウェブ・システム開発</p>
					<p>Web / System Development</p>
				</div>
				<div className="p-4 w-[100%] sm:w-[50%] flex flex-col gap-4">
					<div>
						<p className="text-xl">ウェブアプリケーション</p>
						<p>HTML、CSS (& tailwind.css, SCSS)、JavaScript (& React.js、Material UI)</p>
					</div>
					<div>
						<p className="text-xl">コンピューティング</p>
						<p>Julia、C++、Python、Perl</p>
					</div>
					<div>
						<p className="text-xl">データ基盤</p>
						<p>PostgreSQL、MySQL、NoSQL (SPARQL)、Prisma</p>
					</div>
					<div>
						<p className="text-xl">コンピューティング基盤</p>
						<p>Apache Server、Google Cloud、AWS</p>
					</div>
				</div>
			</div>
		</div>
	)
}

function Topic2() {
	return (
		<div className="col-start-1 col-span-11 bg-teal-950 my-4 py-4 text-white">
			<div className="w-full flex flex-col sm:flex-row justify-top item-center pl-[calc(100vw/12)]">
				<div className="mb-4 m-4 w-[100%] sm:w-[50%]">
					<p className="text-2xl sm:text-3xl">歴史・社会学</p>
					<p>History and Sociology</p>
				</div>
				<div className="p-4 w-[100%] sm:w-[50%] flex flex-col gap-4">
					<div>
						<p className="text-xl">日中近現代史</p>
						<p>日中戦争、大東亜共栄圏構想</p>
					</div>
					<div>
						<p className="text-xl">満蒙開拓・戦後恩給事業</p>
						<p>農山漁村厚生運動、人ロ政策確立要綱、中国残留孤児、国家賠償訴訟</p>
					</div>
					<div>
						<p className="text-xl">共生社会</p>
						<p>移民の社会統合、排除と包摂、オーラルヒストリー</p>
					</div>
				</div>
			</div>
		</div>
	)
}

function Topic3() {
	return (
		<div className="col-start-2 col-span-11 bg-teal-950 my-4 py-4 text-white">
			<div className="w-full flex flex-col sm:flex-row justify-top item-center pr-[calc(100vw/12)]">
				<div className="mb-4 m-4 w-[100%] sm:w-[50%]">
					<p className="text-2xl sm:text-3xl">デジタルアーカイブ</p>
					<p>Digital Archives</p>
				</div>
				<div className="p-4 w-[100%] sm:w-[50%] flex flex-col gap-4">
					<div>
						<p className="text-xl">プラットフォーム</p>
						<p>満洲開拓資料館、ChronoLink</p>
					</div>
					<div>
						<p className="text-xl">管理技術</p>
						<p>メタデータ、RDF (Resource Description Framework)</p>
					</div>
					<div>
						<p className="text-xl">可視化・表現</p>
						<p>3D都市モデル</p>
					</div>
				</div>
			</div>
		</div>
	)
}

export default function Topic() {
	return (
		<>
			<Topic1 />
			<Topic2 />
			<Topic3 />
		</>
	)
}