async function processImage() {
    const fileInput = document.getElementById('imageInput');
    const status = document.getElementById('status');
    const outputImage = document.getElementById('outputImage');

    if (!fileInput.files[0]) {
        alert("Please upload an image first!");
        return;
    }

    status.innerText = "Processing... please wait.";
    
    const formData = new FormData();
    formData.append('imageFile', fileInput.files[0]);
    // Note: Parameters vary by API (e.g., Photoroom, Claid, or Deep-Image)
    formData.append('uncrop.mode', 'ai.auto'); 

    try {
        const response = await fetch('https://image-api.photoroom.com/v2/edit', {
            method: 'POST',
            headers: {
                'x-api-key': 'YOUR_API_KEY_HERE' // Replace with your actual key
            },
            body: formData
        });

        if (response.ok) {
            const blob = await response.blob();
            outputImage.src = URL.createObjectURL(blob);
            outputImage.style.display = 'block';
            status.innerText = "Done!";
        } else {
            status.innerText = "Error: " + response.statusText;
        }
    } catch (error) {
        status.innerText = "Failed to connect to AI service.";
        console.error(error);
    }
}