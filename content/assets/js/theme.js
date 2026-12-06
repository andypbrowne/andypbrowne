/**
 * Saved color theme: light, dark, or system.
 * A blocking script in the document head applies data-theme before CSS.
 * This module keeps the control, theme-color, and later OS changes in sync.
 */

const THEME_KEY = "theme";
const THEME_COLORS = {
	light: "#FFFAF6",
	dark: "#101C27",
};

const THEME_VALUES = ["light", "dark", "system"];

export function getPreference() {
	try {
		const value = localStorage.getItem(THEME_KEY);
		if (THEME_VALUES.includes(value)) return value;
	} catch {
		/* private mode or blocked storage */
	}
	return "system";
}

export function applyPreference(preference) {
	const root = document.documentElement;
	if (preference === "light" || preference === "dark") {
		root.setAttribute("data-theme", preference);
	} else {
		root.removeAttribute("data-theme");
	}
	syncThemeColor(preference);
	syncRadios(preference);
}

export function setPreference(preference) {
	if (!THEME_VALUES.includes(preference)) return;
	try {
		localStorage.setItem(THEME_KEY, preference);
	} catch {
		/* still apply for this page */
	}
	applyPreference(preference);
}

function syncThemeColor(preference) {
	document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
		if (preference === "light" || preference === "dark") {
			meta.setAttribute("content", THEME_COLORS[preference]);
			return;
		}
		const media = meta.getAttribute("media") || "";
		meta.setAttribute(
			"content",
			media.includes("dark") ? THEME_COLORS.dark : THEME_COLORS.light,
		);
	});
}

const THEME_LABELS = {
	light: "Light",
	dark: "Dark",
	system: "System",
};

function syncRadios(preference) {
	const input = document.querySelector(
		`.theme-switch input[value="${preference}"]`,
	);
	if (input) input.checked = true;
	const trigger = document.querySelector(".theme-trigger");
	if (trigger && THEME_LABELS[preference]) {
		trigger.setAttribute("aria-label", `Color theme, ${THEME_LABELS[preference]}`);
	}
}

function watchSystemScheme() {
	const query = window.matchMedia("(prefers-color-scheme: dark)");
	const onChange = () => {
		if (getPreference() === "system") applyPreference("system");
	};
	if (typeof query.addEventListener === "function") {
		query.addEventListener("change", onChange);
	} else if (typeof query.addListener === "function") {
		query.addListener(onChange);
	}
}

function init() {
	applyPreference(getPreference());
	const field = document.querySelector(".theme-switch");
	if (field) {
		field.addEventListener("change", (event) => {
			const value = event.target && event.target.value;
			if (value) setPreference(value);
			const menu = document.getElementById("theme-menu");
			if (menu && typeof menu.hidePopover === "function") menu.hidePopover();
		});
	}
	watchSystemScheme();
}

init();
