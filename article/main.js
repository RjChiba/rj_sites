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
		url : `/article/articleSet/${pageID}.html`,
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
    document.getElementsByTagName("main")[0].innerHTML = `<h1>${errorThrown}</h1> <p style="display:block; text-align:center;"><a href="/">トップページ</a>に戻る</p>`;
  })
}

function listPageLoad(key_){
	$.ajax({
		url: `/article/articleSet/${key_}.json`,
		type: 'GET',
		cache: false,
		async: false,
		dataType: `json`
	})
	.done(function(json){

	})
	.fail(function(jqXHR, textStatus, errorThrown){
    console.log(errorThrown);
    document.getElementsByTagName("main")[0].innerHTML = `<h1>${errorThrown}</h1> <p style="display:block; text-align:center;"><a href="/">トップページ</a>に戻る</p>`;
  })
}
