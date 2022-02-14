function do_fb_like(){

	state = _STATE_WAIT_TO_CLOSE;
	wait_time = 6;

	var xPathLike = document.evaluate ('//*[@id="u_0_1p_FN"]', document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null);
	xPathLike.singleNodeValue.click();
	wait_time = 6;
	return false;
}

function do_fb_post_like(){

	state = _STATE_WAIT_TO_CLOSE;
	wait_time = 6;

	var xPathPostLike = document.evaluate ('//*[@id="mount_0_0_RQ"]/div/div[1]/div/div[3]/div/div/div[1]/div[1]/div/div/div/div/div/div/div/div/div/div/div/div/div/div[2]/div/div[4]/div/div/div[1]/div/div[2]/div/div[1]/div[1]', document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null);
	xPathPostLike.singleNodeValue.click();
	wait_time = 6;
	return false;
}

var facebook_done = false;

function do_facebook(){
	
	// wait for 5 seconds
	if(tick_count < 5) { return; }
	
	if(tick_count > _TIMEOUT_IN_SECS) {
		// timeout
		window.close();
	}

	if(facebook_done) { return; }
	facebook_done = true;
	
	console.log("do_facebook");
	console.log("config.actionType = "+config.actionType);
	
	if (config.actionType === _ACTION_TYPE_FACEBOOK_POST_LIKE) {
		
		console.log("do_fb_post_like");
		do_fb_post_like();
		return;
	}
	
	if (config.actionType === _ACTION_TYPE_FACEBOOK_LIKE) {
		console.log("do_fb_like");
		do_fb_like();
		return;
	}
}