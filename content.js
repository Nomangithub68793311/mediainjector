// detect clicks on file input
document.addEventListener("click", async (e) => {
    if (e.target.tagName === "INPUT" && e.target.type === "file") {
        console.log("Upload button clicked!");

        // choose file type you want to inject
        const injectVideo = false; // set true to inject video instead

        const fileUrl = chrome.runtime.getURL(injectVideo ? "test.mp4" : "test.jpg");

        const response = await fetch(fileUrl);
        const blob = await response.blob();

        const file = new File(
            [blob],
            injectVideo ? "test.mp4" : "test.jpg",
            { type: injectVideo ? "video/mp4" : "image/jpeg" }
        );

        const dataTransfer = new DataTransfer();
        dataTransfer.items.add(file);

        e.target.files = dataTransfer.files;

        // trigger event for the website to detect upload
        e.target.dispatchEvent(new Event("change", { bubbles: true }));

        console.log("Injected file into upload input!");
    }
});
