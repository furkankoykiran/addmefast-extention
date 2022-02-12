function do_tiktok_like(){

	state = _STATE_WAIT_TO_CLOSE;
	wait_time = 6;

	var xPathLike = document.evaluate ('//*[@id="app"]/div[2]/div[2]/div[1]/div[1]/div/div[2]/div[2]/button[1]/span', document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null);
	xPathLike.singleNodeValue.click();
	wait_time = 6;
	return false;
}

function do_tiktok_follow(){

	state = _STATE_WAIT_TO_CLOSE;
	wait_time = 6;

	var xPathFollow = document.evaluate ('//*[@id="app"]/div[2]/div[2]/div/div[1]/div[1]/div[2]/div/div[1]/button', document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null);
	xPathFollow.singleNodeValue.click();
	wait_time = 6;
	return false;
}	

var tiktok_done = false;

function do_tiktok(){
	
	// wait for 5 seconds
	if(tick_count < 5) { return; }
	
	if(tick_count > _TIMEOUT_IN_SECS) {
		// timeout
		window.close();
	}

	if(tiktok_done) { return; }
	
	tiktok_done = true;
	console.log("config.actionType = "+config.actionType);
	
	if (config.actionType === _ACTION_TYPE_TWITTER_LIKE) {
		
		do_tiktok_like();
		return;
	}
	
	if (config.actionType === _ACTION_TYPE_TWITTER_FOLLOW) {
		do_tiktok_follow();
		return;
	}
}