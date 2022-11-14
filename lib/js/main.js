var _createClass = function () { function defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } } return function (Constructor, protoProps, staticProps) { if (protoProps) defineProperties(Constructor.prototype, protoProps); if (staticProps) defineProperties(Constructor, staticProps); return Constructor; }; }();

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function header_show(class_) {
	var key = "";
	if (class_ !== undefined) {
		key = "class=" + class_;
	}
	document.getElementsByTagName("header")[0].innerHTML = "\n\t\t<h1>Rj.Chiba</h1>\n\t\t<ul>\n\t\t\t<li " + key + "><a href=\"/index.html\">Home</a></li>\n\t\t\t<li " + key + "><a href=\"/profile/index.html\">Profile</a></li>\n\t\t\t<li " + key + "><a href=\"#\">Physics</a></li>\n\t\t\t<li " + key + "><a href=\"#\">Tech.</a></li>\n\t\t\t<li " + key + "><a href=\"#\">News</a></li>\n\t\t</ul>\n\t";
}

var PositionTriger = function () {
	function PositionTriger(id_, corr) {
		_classCallCheck(this, PositionTriger);

		this.id = id_;
		this.corr = corr;

		for (var _len = arguments.length, class_ = Array(_len > 2 ? _len - 2 : 0), _key = 2; _key < _len; _key++) {
			class_[_key - 2] = arguments[_key];
		}

		this.classes = class_;
		this.height = document.getElementById(this.id).getBoundingClientRect().bottom + corr;
	}

	_createClass(PositionTriger, [{
		key: "addList",
		value: function addList() {
			var _this = this;

			this.classes.forEach(function (class_) {
				document.getElementById(_this.id).classList.add(class_);
			});
		}
	}, {
		key: "triger",
		get: function get() {
			var windowBottom = window.innerHeight + window.pageYOffset;
			return this.height <= windowBottom;
		}
	}]);

	return PositionTriger;
}();

function scroll_triger_v2() {
	for (var _len2 = arguments.length, pt = Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
		pt[_key2] = arguments[_key2];
	}

	var im = pt.length;
	var i = 0;
	window.onscroll = function () {
		if (i < im && pt[i].triger) {
			pt[i].addList();
			i += 1;
		};
	};
}