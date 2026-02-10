import React, { useEffect, useRef } from 'react';
import TwilioVideo from 'twilio-video';
function TwilioVideos({ token, room: roomName }) {
	const localVideoRef = useRef();
	const remoteVideoRef = useRef();

	function appendNewParticipant(track, identity) {
		const chat = document.createElement('div');
		chat.setAttribute('id', identity);
		chat.appendChild(track.attach());
		remoteVideoRef.current.appendChild(chat);
	}

	function removeParticipant(participant) {
		console.log('Removing participant with identity', participant.identity);

		const elem = document.getElementById(participant.identity);
		elem.parentNode.removeChild(elem);
	}

	function addParticipant(participant) {
		console.log('Adding a new Participant');

		participant.tracks.forEach((publication) => {
			if (publication.isSubscribed) {
				const track = publication.track;
				appendNewParticipant(track, participant.identity);
				console.log('Attached a track');
			}
		});
		participant.on('trackSubscribed', (track) => {
			appendNewParticipant(track, participant.identity);
		});
	}

	useEffect(() => {
		console.log('Trying to connect to Twilio with token', token);

		const room = TwilioVideo.connect(token, {
			video: true,
			audio: true,
			name: roomName,
		})
			.then((room) => {
				console.log('connected to Twilio');

				TwilioVideo.createLocalVideoTrack().then((track) => {
					localVideoRef.current.appendChild(track.attach());
				});

				room.participants.forEach(addParticipant);
				room.on('participantConnected', addParticipant);
				room.on('participantDisconnected', removeParticipant);

				return room;
			})
			.catch((e) => {
				console.log('An error happened', e);
			});

		return () => {
			room.then((room) => {
				if (!room) return;

				room.localParticipant.tracks.forEach((publication) => {
					const attachedElements = publication.track.detach();
					attachedElements.forEach((element) => element.remove());
				});
				room.disconnect();
			});
		};
	}, [token, roomName]);

	return (
		<div>
			<h1>Your are in room: {roomName}</h1>
			<div ref={localVideoRef}></div>
			<div ref={remoteVideoRef}></div>
		</div>
	);
}

export default TwilioVideos;
