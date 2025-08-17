/**
 * Welcome to Cloudflare Workers! This is your first worker.
 *
 * - Run `npm run dev` in your terminal to start a development server
 * - Open a browser tab at http://localhost:8787/ to see your worker in action
 * - Run `npm run deploy` to publish your worker
 *
 * Learn more at https://developers.cloudflare.com/workers/
 */

addEventListener("fetch", event => {
	event.respondWith(doRedirects(event.request));
})
const newLocationHost = "developers.cloudflare.com/workers/about";
async function doRedirects(request) {
	let noRedir = false;
	const cookieHeader = request.headers.get('cookie');
	const reqUA = request.headers.get('user-agent');
	if (cookieHeader) {
		// Split the string into an array of individual cookies
		const cookies = cookieHeader.split(';');

		// Find a specific cookie and get its value
		const cfNoRedir = cookies.find(cookie => cookie.trim().startsWith("cf-noredir"));

		if (cfNoRedir) {
			// Extract the value after the '='
			// Convert string to bool
			noRedir = cfNoRedir.split('=')[1] == "true" ? true : false;
		}
	}
	if (reqUA.includes('curl') && !noRedir) {
		let newLocation = "https://" + newLocationHost;
		return Response.redirect(newLocation, 302);
	}
	return fetch(request);
}
