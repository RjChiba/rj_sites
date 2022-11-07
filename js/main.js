

function bottom_extention(id_){
	document.getElementById(id_).classList.add('bottom_extention');
}

function scroll_triger(id_,...class_){
	var inputElement = document.getElementById(id_);
	var outputElement = document.getElementById("output");

	var triger_height = inputElement.getBoundingClientRect().bottom + 80;

	window.onscroll = function() {
		if (!inputElement.classList.contains(class_)){
			var bottom = window.innerHeight + window.pageYOffset;
			if( triger_height <= bottom){
				inputElement.classList.add(...class_);
			};
		};
	};
}