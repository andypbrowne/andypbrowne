const fs = require("fs");
const path = require("path");

module.exports = function () {
	const file = path.join(__dirname, "playlists.json");
	const items = JSON.parse(fs.readFileSync(file, "utf8"));
	const count = (kind) => items.filter((item) => item && item.kind === kind).length;
	return {
		all: items.length,
		weekly: count("weekly"),
		soundtrack: count("soundtrack"),
	};
};
