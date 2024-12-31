'use client';
import React from 'react';

export default function HorList({list}) {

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
				<ul className="flex flex-row justify-center item-center gap-8">
					{list.map((item, index) => {
						return (
							<li className="pointer" key={index}>
								<a href={`./${item}/`}>{item}</a>
							</li>
						);
					})}
				</ul>
			</div>
			{/* filter popups */}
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
							{list.map((item, index) => {
								return (
									<li key={index} className="underline underline-offset-4">{item}</li>
								);
							})}
						</ul>
					</div>
				</div>
			</div>
		</>		
	);
}