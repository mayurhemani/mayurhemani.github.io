class Blog {
	constructor(pageList) {
		this.pages = pageList;
		this.curPage = 0;
		this.
	}
}


document.onready = (function() {
	
	function dispatch(item
	

	fetch("/pages.json").then(async (response) => {
		const pages = await response.json();
		dispatch(pages["menu"], "menu");
		dispatch(pages["feed"], "feed");
	});
})();
