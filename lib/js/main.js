

function bottom_extention(id_){
	document.getElementById(id_).classList.add('bottom_extention');
}

function scroll_triger(id_,corr,...class_){
	var inputElement = document.getElementById(id_);
	var triger_height = inputElement.getBoundingClientRect().bottom + corr;
	var hasclass = inputElement.classList.contains(class_);

	window.onscroll = function(){
		var bottom = window.innerHeight + window.pageYOffset;
		if( triger_height <= bottom){
			inputElement.classList.add(...class_);
		};
	};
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