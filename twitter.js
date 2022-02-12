// JavaScript Document
function do_twitter_like(){

	state = _STATE_WAIT_TO_CLOSE;
	wait_time = 6;

	var xPathLike = document.evaluate ('//*[@id="layers"]/div[2]/div/div/div/div/div/div[2]/div[2]/div[2]/div[1]/div/span', document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null);
	xPathLike.singleNodeValue.click();
	wait_time = 6;
	return false;
}

function do_twitter_follow(){

	state = _STATE_WAIT_TO_CLOSE;
	wait_time = 6;

	var div = document.querySelector('div[data-testid="confirmationSheetConfirm"]');
	if(!div){
		div = document.querySelector('div[aria-label^="Takip et @"]');
	}
	
	var tc = '';
	if(div){
		tc = div.textContent;
		if(tc === "Takip et"){
			div.click();
		} else {
			console.log("invalid confirmation sheet")
		}
		
		return true;
	}
	
	return false;
}

var twitter_done = false;

function do_twitter(){
	
	// wait for 5 seconds
	if(tick_count < 2) { return; }
	
	if(tick_count > _TIMEOUT_IN_SECS) {
		// timeout
		window.close();
	}

	if(twitter_done) { return; }
	
	twitter_done = true;
	console.log("config.actionType = "+config.actionType);
	
	if (config.actionType === _ACTION_TYPE_TWITTER_LIKE) {
		
		do_twitter_like();
		return;
	}
	
	if (config.actionType === _ACTION_TYPE_TWITTER_FOLLOW) {
		do_twitter_follow();
		return;
	}
}