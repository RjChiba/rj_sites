'use client';
import React from 'react';

export default function LinkChip({href, target, imgSrc, imgAlt, text}) {
	return (
		<div className={"rounded rounded-4 w-36 h-9 bg-athena-100"}>
			<a href={href} className="flex flex-row px-2 h-9 w-36 gap-1 justify-start content-center" target={target}>
				<img src={imgSrc} alt={imgAlt} className="my-auto h-8"/>
	              <span className="align-middle leading-9">{text}</span>
			</a>
		</div>
	)
}