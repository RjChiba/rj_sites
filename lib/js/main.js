function header_show(class_){
	var key = "";
	if (class_ !== undefined){
		key = `class=${class_}`;
	};
	document.querySelector("header").innerHTML = `
		<h1>Rj.Chiba</h1>
		<ul>
			<li ${key}><a href="/">Home</a></li>
			<li ${key}><a href="/profile/">Profile</a></li>
			<li ${key}><a href="/physics/">Physics</a></li>
			<li ${key}><a href="/tech/">Tech.</a></li>
			<li ${key}><a href="/news/">News</a></li>
		</ul>
	`;
}