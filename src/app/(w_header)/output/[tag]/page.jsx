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
				<h1 className="text-4xl">Outputs</h1>
				<Separator sx="border-2 border-black my-4"/>
			</div>
			<div className="col-start-2 col-span-10 sm:col-start-2 sm:col-span-2 my-8">
				<VertList list={count}/>
			</div>
			<div className="col-start-2 col-span-10 sm:col-start-4 sm:col-span-8 my-8 flex flex-col gap-4">
				{filtered.map((data, i) => (
					<div key={i} className="w-full px-4 sm:px-8 py-4 bg-white rounded-xl shadow-md">
						<p className="my-1 text-base text-teal-800">{data.subject.join(" / ")}</p>
						<p className="my-1 text-xl font-bold">{data.title}</p>
						<p className="my-1 text-base">{data.creator.join(", ")}</p>
						{data.seeAlso.map((see, j) => (
							<p key={j}>
								<a 
									className="my-1 text-base underline underline-offset-4" 
									href={see.resource}
									target="_blank"
								>
									{see.literal}
								</a>
							</p>
						))}
					</div>
				))}
			</div>
		</div>
	)
}
