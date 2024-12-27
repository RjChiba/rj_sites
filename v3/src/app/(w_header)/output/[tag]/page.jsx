'use client';
import React from 'react';
import HorList from 'src/app/(w_header)/components/HorList';
import dataset from 'src/app/(w_header)/data/output.json';
import Separator from 'src/app/components/Separator';

export default function Output({params}) {

	const list = [
		<a className="w-[128px] text-center block" href="/output/tech/">IT・開発</a>,
		<a className="w-[128px] text-center block" href="/output/physics/">物理学</a>,
		<a className="w-[128px] text-center block" href="/output/immigration/">移民政策</a>,
		<a className="w-[128px] text-center block" href="/output/misc/">MISC</a>,
	];

	const tag2subject = {
		"tech": "IT・開発",
		"physics": "物理学",
		"immigration": "移民政策",
		"misc": "MISC"
	}

	return (
		<div className="grid grid-cols-12 mt-4">
			<div className="col-start-2 col-span-10 mt-4">
				<h1 className="text-4xl">Outputs</h1>
				<Separator sx="border-2 border-black my-4"/>
				<HorList list={list}/>
			</div>
			<div className="col-start-3 col-span-8 my-8 flex flex-col gap-4">
				{dataset.map((data, i) => (
					<div key={i} className="w-full px-8 py-4 bg-white rounded-xl shadow-md">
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