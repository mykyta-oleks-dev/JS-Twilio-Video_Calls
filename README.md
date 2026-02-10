# Twilio Video Chat

## Description

The serverless Twilio fullstack application for simple video chats by the rooms and usernames. Connect to your friends in a few clicks!

## Technologies used

- JavaScript - a high-level, interpreted programming language used primarily to create interactive and dynamic web pages.

- Node.JS - free, open-source, cross-platform JavaScript runtime environment.

- npm - package manager for the JavaScript programming language maintained by npm, Inc., a subsidiary of GitHub.

- Twilio - a cloud-based Customer Engagement Platform (CPaaS) that provides APIs to programmatically embed voice, text (SMS/WhatsApp), email, and video capabilities into applications.

- React - a free and open-source front-end JavaScript library for building user interfaces.

## Structure

The project consists of `video-call` directory with Twilio Serverless application and `frontend` directory with React SPA.

The `video-call` deploys built `frontend` app in `assets/` folder and a token generating function.

The `client` is a React SPA with single purpose of providing UI for joining the Twilio Video chat by the room-specific token.

## Workflow

User inputs their name and the room they wish to join/create, which makes a request to the function for the JWT token for TwilioVideo connection. The JWT is generated with the provided in `POST` request's body `identity` and `room` attributes and the video access grant.

## Installation

The project's `video-call` app uses Twilio CLI and requires to create a profile on Twilio, set up the API Key values in the `.env` (as shown in `.env.example`).

The apps use `npm` as the package manager.

```shell
npm install
```

## Running the project

The `frontend` app's built contents are to be copied into `video-call/assets` / replace the directory's contents with newer contents if the `video-call`'s npm command fails to finish the copy process:

```shell
npm run build:twilio
```

The `video-call` is deployed using the Twilio CLI command:

```shell
twilio serverless:deploy
```
