'use client';
import React from 'react';
import VertList from 'src/app/(w_header)/components/VertList';
import dataset from 'src/app/(w_header)/data/output.json';
import Separator from 'src/app/components/Separator';

export default function Output({params}) {

	const count = {};
	dataset.forEach(data => {
		data.subject.forEach(tag => {
			if (count[tag]) {
				count[tag]++;
			} else {
				count[tag] = 1;
			}
		}
	)});
	count["すべて"] = dataset.length;

	const { tag } = React.use(params);
	const decodedTag = decodeURI(tag);
	const filtered = decodedTag == "すべて" ? dataset : dataset.filter(data => data.subject.includes(decodedTag));
	
	return (
		<div className="grid grid-cols-12 mt-4">
			<div className="col-start-2 col-span-10 mt-4">
				<h1 className="text-4xl font-serif font-normal">Outputs</h1>
				<Separator sx="border-b border-gray-400 my-4"/>
			</div>
			<div className="col-start-2 col-span-10 sm:col-start-2 sm:col-span-2 my-8">
				<VertList list={count}/>
			</div>
			<div className="col-start-2 col-span-10 sm:col-start-4 sm:col-span-8 my-8 flex flex-col">
				{filtered.map((data, i) => (
					<div key={i} className="w-full px-4 sm:px-8 py-6 border-b border-gray-300">
						<p className="mb-1 text-sm font-serif text-gray-600">{data.subject.join(" / ")}</p>
						<p className="mb-2 text-xl font-serif font-semibold">{data.title}</p>
						<p className="mb-3 text-base font-serif text-gray-800">{data.creator.join(", ")}</p>
						<div className="pl-4 border-l-2 border-gray-200">
							{data.seeAlso.map((see, j) => (
								<p key={j} className="mb-1">
									<a 
										className="text-base font-serif text-gray-700 hover:text-black" 
										href={see.resource}
										target="_blank"
									>
										{see.literal}
									</a>
								</p>
							))}
						</div>
					</div>
				))}
			</div>
		</div>
	)
}
