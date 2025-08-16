// script.js
const video = document.getElementById('camera-feed');
const canvas = document.getElementById('hidden-canvas');
const button = document.getElementById('capture-button');
const outputCode = document.getElementById('output-code');
const ctx = canvas.getContext('2d');

// 1. Get camera access
navigator.mediaDevices.getUserMedia({ video: true })
    .then(stream => {
        video.srcObject = stream;
    })
    .catch(err => {
        console.error("Error accessing camera: ", err);
        alert("Camera access was denied or failed.");
    });

// 2. Capture and convert on button click
button.addEventListener('click', () => {
    // Set canvas dimensions to match the video
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // Draw the current video frame to the canvas
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Get the Base64-encoded data URL from the canvas
    const imageDataURL = canvas.toDataURL('image/png');

    // 3. Create the final HTML code
    // The data URL is placed directly inside the <img> src attribute
    const htmlCode = `<img src="${imageDataURL}" alt="Captured Image" />`;

    // 4. Display the code for the user to copy
    outputCode.value = htmlCode;
    outputCode.select(); // Selects the text for easy copying
});

// Improved copy functionality for full code
document.getElementById('copy-code-button').onclick = function() {
    const textarea = document.getElementById('output-code');
    // Use Clipboard API for better reliability
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(textarea.value)
            .catch(() => {
                // Fallback for older browsers
                textarea.select();
                textarea.setSelectionRange(0, 99999);
                document.execCommand('copy');
            });
    } else {
        // Fallback for non-secure context or unsupported browsers
        textarea.select();
        textarea.setSelectionRange(0, 99999);
        document.execCommand('copy');
    }
};