'use client';
import React from 'react';

export default function LinkChip({href, target, imgSrc, imgAlt, text}) {
	return (
		<div className="rounded-lg w-auto md:w-36 py-1 bg-gradient-to-r from-athena-100 to-athena-200 hover:from-teal-100 hover:to-blue-100 shadow-md transition-all duration-300 hover:shadow-lg">
			<a 
				href={href} 
				className="flex flex-row px-3 py-1 w-auto md:w-36 gap-2 items-center" 
				target={target}
				rel="noopener noreferrer"
			>
				<img 
					src={imgSrc} 
					alt={imgAlt} 
					className="h-6 transition-transform duration-300 group-hover:scale-110 w-auto"
				/>
				<span className="font-medium text-athena-900 hidden md:inline">{text}</span>
			</a>
		</div>
	)
}
