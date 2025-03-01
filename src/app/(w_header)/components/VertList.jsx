'use client';
import React from 'react';

export default function VertList({list}) {
	// Get the current tag from the URL
	const currentTag = typeof window !== 'undefined' ? 
		decodeURI(window.location.pathname.split('/').pop()) : '';
	const [popup, setPopup] = React.useState(false);

	const openPopup = () => {
		setPopup(true);
	}

	const closePopup = () => {
		setPopup(false)
	}

	return (
		<>
			<div className="hidden sm:block w-full">
				<h3 className="text-lg font-semibold mb-4">Categories</h3>
				<ul className="flex flex-col gap-3">
					{Object.keys(list).map((item, index) => {
						const isActive = item === currentTag;
						return (
							<li className="pointer" key={index}>
								<a 
									href={`./${item}/`}
									className={`${isActive ? 'font-bold text-blue-600' : 'hover:text-blue-500'}`}
								>
									{item} ({list[item]})
								</a>
							</li>
						);
					})}
				</ul>
			</div>
			{/* filter popups for mobile */}
			<div className="w-auto">
				<button 
					className="block sm:hidden bg-athena-800 rounded-xl text-white p-2"
					onClick={openPopup}
				>
					フィルタ
				</button>
			</div>
			<div className={`${popup ? "block" : "hidden"}` + " sm:hidden w-full h-full"}>
				<div 
					className="w-full h-full bg-black bg-opacity-50 fixed top-0 left-0 z-10"
					onClick={closePopup}
				>
					<div className="w-[90%] bg-white fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-xl shadow-lg p-2">
						<p className="text-xl">フィルタ</p>
						<ul className="px-4">
							{Object.keys(list).map((item, index) => {
								return (
									<li key={index} className="underline underline-offset-4 py-1">
										<a href={`./${item}/`}>{item} ({list[item]})</a>
									</li>
								);
							})}
						</ul>
					</div>
				</div>
			</div>
		</>		
	);
}
