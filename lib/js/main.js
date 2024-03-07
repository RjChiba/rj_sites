const header_show = (class_) => {
	var key = "";
	if (class_ !== undefined){
		key = `class=${class_}`;
	};
	document.getElementById("header").innerHTML = `
		<div class="titlebox">
			<span>千葉 隆司 / Ryuji Chiba</span>
		</div>
		<div class="breadcrumb">
			<ol>
				<li id="-"><a href="/">ホーム</a></li>
				<li id="-academia-physics-"><a href="/academia/physics/">学術（物理学）</a></li>
				<li id="-academia-immigration-"><a href="/academia/immigration/">学術（移民政策）</a></li>
				<li id="-tech-"><a href="/tech/">IT</a></li>
				<li id="-media-"><a href="/media/">メディア</a></li>
				<li id="-misc-"><a href="/misc/">MISC</a></li>
			</ol>
		</div>
	`;
}

const header_color = () => {
	const location = document.location.toString();
	const pathname = new URL(location).pathname;
	
	const dom_header = document.querySelector("header");
	const dom_a = dom_header.querySelectorAll("a");
	
	Array.from(dom_a).forEach((dom) => {
		let root_href = dom.getAttribute("href");

		if(pathname.startsWith(root_href)){
			try{
				document.querySelector(`li#${root_href.replaceAll("/","-")}`).classList.add("current");
			}catch(e){
				console.log(e);
			}
		}
	})
}

header_show();
header_color();