'use client';
import React from 'react';

export default function Header() {
	const [popup, setPopup] = React.useState(false);

	const togglePopup = () => {
		setPopup(!popup);
	}

	return (
		<>
			<div className="sticky top-0 left-0 w-full max-h-[4rem]">
				<div className="flex flex-row justify-between items-center px-4 py-2 bg-athena-900 text-white">
					<div className="flex flex-row">
						<a href="/">
							<img src="/img/face.jpg" alt="" className="clip--circle w-[40px] aspect-square object-cover"/>
						</a>
						<h2 className="hidden sm:block text-2xl leading-[40px] px-4">Ryuji Chiba</h2>
					</div>
					<div className="hidden sm:block flex flex-row gap-4">
						<a href="/" className="mx-2">トップページ</a>
						<a href="/output/すべて" className="mx-2">アウトプット</a>
						<a href="/outreach/すべて" className="mx-2">アウトリーチ</a>
					</div>
					<div className="block sm:hidden">
						<button
							onClick={togglePopup}>
							<svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
								<path d="M4 6H20M4 12H20M4 18H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
							</svg>
						</button>
					</div>
				</div>
				<div className={`${popup ? "block" : "hidden"} sm:hidden relative top-0 right-0 opacity-80`}>
					<ul className="flex flex-col gap-4 bg-athena-900 text-white p-2">
						<li><a href="/" className="block text-end mx-2">トップページ</a></li>
						<li><a href="/output/すべて" className="block text-end mx-2">アウトプット</a></li>
						<li><a href="/outreach/すべて" className="block text-end mx-2">アウトリーチ</a></li>
					</ul>
				</div>
			</div>
		</>
	)
}