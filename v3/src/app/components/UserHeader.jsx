'use client';
import React from 'react';

export default function Header() {
	return (
		<div className="flex flex-row justify-between items-center px-4 py-2 bg-athena-900 text-white h-[4rem]">
			<div className="flex flex-row">
				<img src="/img/face.jpg" alt="" className="clip--circle w-[40px] aspect-square object-cover"/>
				<h2 className="text-2xl leading-[40px] px-4">Ryuji Chiba</h2>
			</div>
			<div className="flex flex-row gap-4">
				<a href="/" className="mx-2">トップページ</a>
				<a href="/output/all" className="mx-2">アウトプット</a>
				<a href="/outreach/" className="mx-2">アウトリーチ</a>
			</div>
		</div>
	)
}