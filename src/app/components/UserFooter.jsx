'use client';
import React from 'react';

export default function Footer() {
	return (
		<div className="font-serif w-full flex flex-col justify-center item-center p-4 sm:p-8 bg-athena-900">
			<h1 className="text-center text-white text-2xl py-4">Ryuji Chiba</h1>
			<h2 className="text-center text-white text-xl">Empower Through Technology</h2>
			<p className="text-center text-white">社会全体の課題をITで解決し
			<br/>一人ひとりの尊厳が守られる持続可能な社会を作る</p>
			<p className="text-center text-white text-sm my-4">※記載内容は所属組織を代表するものではありません</p>
		</div>
	)
}