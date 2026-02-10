exports.handler = (context, event, callback) => {
	const TWILIO_ACCOUNT_SID = context.ACCOUNT_SID;
	const TWILIO_API_KEY = context.API_KEY;
	const TWILIO_API_SECRET = context.API_SECRET;

	const { identity, room } = event;

	if (!identity) {
		return callback(new Error('Identity is required'));
	}
	if (!room) {
		return callback(new Error('Room is required'));
	}

	const { AccessToken } = Twilio.jwt;

	const accessToken = new AccessToken(
		TWILIO_ACCOUNT_SID,
		TWILIO_API_KEY,
		TWILIO_API_SECRET,
		{ identity },
	);

	const videoGrant = new AccessToken.VideoGrant({ room });
	accessToken.addGrant(videoGrant);

	callback(null, { token: accessToken.toJwt() });
};
