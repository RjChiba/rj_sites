function header_show(class_){
	var key = "";
	if (class_ !== undefined){
		key = `class=${class_}`;
	};
	document.querySelector("header").innerHTML = `
		<div class="titlebox">
			<span>千葉 隆司 / Ryuji Chiba</span>
		</div>
		<div class="breadcrumb">
			<ol>
				<li><a href="/">ホーム</a></li>
				<li><a href="/academia/">学術（物理）</a></li>
				<li><a href="/tech/">IT</a></li>
				<li><a href="/media/">メディア</a></li>
				<li><a href="/misc/">MISC</a></li>
			</ol>
		</div>
	`;
}