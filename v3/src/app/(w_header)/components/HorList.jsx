'use client';
import React from 'react';

export default function HorList({list}) {
	return (
		<div className="w-full">
			<ul className="flex flex-row justify-center item-center gap-8">
				{list.map((item, index) => {
					return (
						<li key={index}>{item}</li>
					);
				})}
			</ul>
		</div>
	);
}