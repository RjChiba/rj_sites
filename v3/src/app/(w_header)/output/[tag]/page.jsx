'use client';
import React from 'react';
import HorList from 'src/app/(w_header)/components/HorList';
import dataset from 'src/app/(w_header)/data/output.json';
import Separator from 'src/app/components/Separator';

export default function Output({params}) {

	const list = [
		"すべて",
		"IT・開発",
		"物理学",
		"移民政策",
		"MISC",
	];

	const { tag } = React.use(params);
	const decodedTag = decodeURI(tag);
	const filtered = decodedTag == "すべて" ? dataset : dataset.filter(data => data.subject.includes(decodedTag));
	
	return (
		<div className="grid grid-cols-12 mt-4">
			<div className="col-start-2 col-span-10 mt-4">
				<h1 className="text-4xl">Outputs</h1>
				<Separator sx="border-2 border-black my-4"/>
				<HorList list={list}/>
			</div>
			<div className="col-start-2 sm:col-start-3 col-span-10 sm:col-span-8 my-8 flex flex-col gap-4">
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