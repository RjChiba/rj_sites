
function header_show(class_){
	var key = "";
	if (class_ !== undefined){
		key = `class=${class_}`;
	}
	document.getElementsByTagName("header")[0].innerHTML = `
		<h1>Rj.Chiba</h1>
		<ul>
			<li ${key}><a href="/index.html">Home</a></li>
			<li ${key}><a href="/profile/index.html">Profile</a></li>
			<li ${key}><a href="#">Physics</a></li>
			<li ${key}><a href="#">Tech.</a></li>
			<li ${key}><a href="#">News</a></li>
		</ul>
	`;
}

class PositionTriger{
	constructor(id_,corr,...class_){
		this.id = id_;
		this.corr = corr;
		this.classes = class_;
		this.height = document.getElementById(this.id).getBoundingClientRect().bottom + corr;
	}

	get triger(){
		var windowBottom = window.innerHeight + window.pageYOffset;
		return (this.height <= windowBottom);
	}

	addList(){
		this.classes.forEach( (class_) => {
			document.getElementById(this.id).classList.add(class_);
		})
	}
}


function scroll_triger_v2(...pt){
	var im = pt.length;
	var i = 0;
	window.onscroll = function(){
		if(i<im && pt[i].triger){
			pt[i].addList();
			i += 1;
		};
	}
}