function show(platform, enabled) {
    document.body.classList.add(`platform-${platform === "ipad" ? "ios" : platform}`);
    if (platform === "ipad") document.body.classList.add("platform-ipad");

    if (typeof enabled === "boolean") {
        document.body.classList.toggle("state-on", enabled);
        document.body.classList.toggle("state-off", !enabled);
    } else {
        document.body.classList.remove("state-on");
        document.body.classList.remove("state-off");
    }
}

function openPreferences() {
    webkit.messageHandlers.controller.postMessage("open-preferences");
}

for (const button of document.querySelectorAll("button.open-preferences")) button.addEventListener("click", openPreferences);
