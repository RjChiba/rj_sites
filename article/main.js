function getUrlQueries() {
  var queryStr = window.location.search.slice(1);
  var queries = {};

  if (!queryStr) {
    return queries;
  }

  queryStr.split('&').forEach(function(queryStr) {
    var queryArr = queryStr.split('=');
    queries[queryArr[0]] = queryArr[1];
  });

  return queries;
}

function articleLoad(pageID){
	$.ajax({
		url : `/article/${pageID}.html`,
		type: 'GET',
    cache: false,
    async: false,
    dataType: 'html'
	})
	.done(function(html){
		document.getElementsByTagName("title")[0].innerHTML = "";
		document.getElementsByTagName("main")[0].innerHTML = html;
	})
	.fail(function(jqXHR, textStatus, errorThrown){
    console.log(errorThrown);
    alert(errorThrown);
  })
}

function listPageLoad(key_){
	$.ajax({
		url: `/article/${key_}.json`,
		type: 'GET',
		cache: false,
		async: false,
		dataType: `json`
	})
	.done(function(json){

	})
	.fail(function(jqXHR, textStatus, errorThrown){
    console.log(errorThrown);
    alert(errorThrown);
  })
}

function listpage(){
	var que = getUrlQueries();
	if("id" in que){
    var key_ = que["id"];
    articleLoad(key_);
  }else{
    alert("Invarid Query");
  }
}