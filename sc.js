function do_sc_like(){

	state = _STATE_WAIT_TO_CLOSE;
	wait_time = 6;

	var xPathLike = document.evaluate ('//*[@id="content"]/div/div[3]/div[1]/div/div[1]/div/div/div[2]/div/div/button[1]', document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null);
	xPathLike.singleNodeValue.click();
	wait_time = 6;
	return false;
}

function do_sc_follow(){

	state = _STATE_WAIT_TO_CLOSE;
	wait_time = 6;

	var xPathFollow = document.evaluate ('//*[@id="content"]/div/div[3]/div/div[2]/div/button[1]', document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null);
	xPathFollow.singleNodeValue.click();
	wait_time = 6;
	return false;
}

var soundcloud_done = false;

function do_soundcloud(){
	
	// wait for 5 seconds
	if(tick_count < 5) { return; }
	
	if(tick_count > _TIMEOUT_IN_SECS) {
		// timeout
		window.close();
	}

	if(soundcloud_done) { return; }
	soundcloud_done = true;
	
	console.log("soundcloud_done");
	console.log("config.actionType = "+config.actionType);
	
	if (config.actionType === _ACTION_TYPE_SC_FOLLOW) {
		
		console.log("do_sc_follow");
		do_sc_follow();
		return;
	}
	
	if (config.actionType === _ACTION_TYPE_SC_LIKE) {
		console.log("do_sc_like");
		do_sc_like();
		return;
	}
}