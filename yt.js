function do_yt_like(){

	state = _STATE_WAIT_TO_CLOSE;
	wait_time = 6;

	var xPathLike = document.evaluate ('//*[@id="top-level-buttons-computed"]/ytd-toggle-button-renderer[1]/a', document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null);
	xPathLike.singleNodeValue.click();
	wait_time = 6;
	return false;
}

function do_yt_sub(){

	state = _STATE_WAIT_TO_CLOSE;
	wait_time = 6;

	var xPathSub = document.evaluate ('//*[@id="subscribe-button"]/ytd-subscribe-button-renderer/tp-yt-paper-button', document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null);
	xPathSub.singleNodeValue.click();
	wait_time = 6;
	return false;
}

var youtube_done = false;

function do_youtube(){
	
	// wait for 5 seconds
	if(tick_count < 5) { return; }
	
	if(tick_count > _TIMEOUT_IN_SECS) {
		// timeout
		window.close();
	}

	if(youtube_done) { return; }
	youtube_done = true;
	
	console.log("youtube_done");
	console.log("config.actionType = "+config.actionType);
	
	if (config.actionType === _ACTION_TYPE_YT_SUB) {
		
		console.log("do_yt_sub");
		do_yt_sub();
		return;
	}
	
	if (config.actionType === _ACTION_TYPE_YT_LIKE) {
		console.log("do_yt_like");
		do_yt_like();
		return;
	}
}