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

function errorDisplay(errorThrown) {
	switch (errorThrown) {
		case "File not found":
			document.getElementsByTagName('main')[0].innerHTML = `<h1>指定されたページは存在しません...</h1><p style="display:block; text-align:center;"><a href="/">トップページ</a>に戻る</p>`;
			break;
		case "Invalid Query":
			document.getElementsByTagName('main')[0].innerHTML = `<h1>指定されたURLが不正です...</h1><p style="display:block; text-align:center;">満蒙開拓資料館 manchuria.museum [at] gmail.comまでご連絡ください。<a href="/">トップページ</a>に戻る</p>`
			break;
	}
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
    errorDisplay(errorThrown);
  })
}

function listPageLoad(category){
	var category_name = {
		"physics": "物理関連",
		"tech": "IT関連",
		"manchuria": "満蒙開拓関連",
		"news": "お知らせ"
	};
	$.ajax({
		url: `/article/articleList.json`,
		type: 'GET',
		cache: false,
		async: false,
		dataType: `json`
	})
	.done(function(json){
		if(!category_name[category]){
			errorDisplay("File not found");
			return 0;
		}
		if(!json[category]){
			document.getElementsByTagName('main')[0].innerHTML = `<h1>${category_name[category]}</h1><p style='text-align:center;'>登録された記事がありません。<br><a href='/'>トップページ</a>に戻る</p>`;
			document.getElementsByTagName('title')[0].innerHTML = "登録された記事がありません | Rj.Chiba's Site";
			return 0;
		}
		var feedHTML = ``;
		var articles = json[category];
		articles.forEach(function(article, index){
			var articleOptions = "";
			if(article["type"] == "internal"){
				var articleURI = `/article/article.html?category=${category}&page=${article["id"]}`;
			}else{
				var articleURI = article["link"];
				articleOptions += `target="blank" class="external"`;
			}
			feedHTML += `
				<div class="articleCard__Card">
					<a href="${articleURI}" ${articleOptions}>
						<div class="articleCard__Container">
							<h3 class="articleCard__Title">${article["title"]}</h3>
							<p class="articleCard__Timestamp">${article["modefied"]}</p>
							<p class="articleCard__Description">${article["description"]}</p>
						</div>
					</a>
				</div>
			`;
			document.getElementsByTagName("main")[0].innerHTML = `<h1>${category_name[category]}</h1><div class="articleCard">${feedHTML}</div>`;
			document.getElementsByTagName('title')[0].innerHTML = `${category_name[category]} | Rj.Chiba's Site`;
		})
	})
	.fail(function(jqXHR, textStatus, errorThrown){
    console.log(errorThrown);
    errorDisplay(errorThrown);
  })
}
