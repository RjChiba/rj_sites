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
				<h3 className="text-lg font-serif mb-4 border-b border-gray-300 pb-2">Categories</h3>
				<ul className="flex flex-col">
					{Object.keys(list).map((item, index) => {
						const isActive = item === currentTag;
						return (
							<li className="pointer py-2 border-b border-gray-100" key={index}>
								<a 
									href={`./${item}/`}
									className={`font-serif ${isActive ? 'font-semibold text-black' : 'text-gray-700 hover:text-black'}`}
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
					className="block sm:hidden bg-gray-800 border border-gray-600 text-white p-2 font-serif"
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
					<div className="w-[90%] bg-white fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 border border-gray-300 p-4">
						<p className="text-xl font-serif border-b border-gray-300 pb-2 mb-2">フィルタ</p>
						<ul className="px-2">
							{Object.keys(list).map((item, index) => {
								return (
									<li key={index} className="py-2 border-b border-gray-100">
										<a href={`./${item}/`} className="font-serif text-gray-700">{item} ({list[item]})</a>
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
