function do_instagram_like(){

	state = _STATE_WAIT_TO_CLOSE;
	wait_time = 6;

	var xPathLike = document.evaluate ('//*[@id="react-root"]/section/main/div/div[1]/article/div/div[2]/div/div[2]/section[1]/span[1]/button/div[2]/span/svg', document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null);
	xPathLike.singleNodeValue.click();
	wait_time = 6;
	return false;
}

function do_instagram_follow(){

	state = _STATE_WAIT_TO_CLOSE;
	wait_time = 6;

	var xPathFollow = document.evaluate ('//*[@id="react-root"]/section/main/div/header/section/div[1]/div[1]/div/div/div/span/span[1]/button', document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null);
	xPathFollow.singleNodeValue.click();
	wait_time = 6;
	return false;
}

var instagram_done = false;

function do_instagram(){
	
	// wait for 5 seconds
	if(tick_count < 5) { return; }
	
	if(tick_count > _TIMEOUT_IN_SECS) {
		// timeout
		window.close();
	}

	if(instagram_done) { return; }
	instagram_done = true;
	
	console.log("do_instagram");
	console.log("config.actionType = "+config.actionType);
	
	if (config.actionType === _ACTION_TYPE_INSTAGRAM_LIKE) {
		
		console.log("do_instagram_like");
		do_instagram_like();
		return;
	}
	
	if (config.actionType === _ACTION_TYPE_INSTAGRAM_FOLLOW) {
		console.log("do_instagram_follow");
		do_instagram_follow();
		return;
	}
}