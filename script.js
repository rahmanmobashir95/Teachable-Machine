// URL of the Teachable Machine model
const URL = "https://teachablemachine.withgoogle.com/models/6Co6hDwRt/";

let model, webcam, labelContainer, maxPredictions;

// Load the image model and setup the webcam
async function init() {
    const modelURL = URL + "model.json";
    const metadataURL = URL + "metadata.json";

    // Show loader
    document.getElementById("loader").style.display = "block";
    document.getElementById("webcam-fallback-text").innerText = "Loading Model...";
    
    // Load the model and metadata
    // Refer to tmImage.loadFromFiles() in the API if you want to support local files
    try {
        model = await tmImage.load(modelURL, metadataURL);
        maxPredictions = model.getTotalClasses();

        // Convenience function to setup a webcam
        const flip = true; // whether to flip the webcam
        webcam = new tmImage.Webcam(400, 300, flip); // width, height, flip
        await webcam.setup(); // request access to the webcam
        await webcam.play();
        window.requestAnimationFrame(loop);

        // Hide loader and fallback text
        document.getElementById("loader").style.display = "none";
        document.getElementById("webcam-fallback-text").style.display = "none";
        document.getElementById("start-btn").disabled = true;
        document.getElementById("start-btn").innerText = "Monitoring...";

        // Update status UI
        document.getElementById("status-dot").classList.add("active");
        document.getElementById("status-text").innerText = "Model Running";
        document.getElementById("status-text").style.color = "#10b981";

        // Append canvas to DOM
        const canvas = webcam.canvas;
        canvas.id = "webcam-canvas";
        document.getElementById("webcam-container").appendChild(canvas);

        // Generate prediction results UI if not already present
        // (Removing existing hardcoded ones and recreating dynamically to match model)
        const resContainer = document.getElementById("results-container");
        resContainer.innerHTML = "";
        for (let i = 0; i < maxPredictions; i++) {
            const class_name = model.getClassLabels()[i];
            const div = document.createElement("div");
            div.className = "prediction-item";
            div.id = `class-${class_name.replace(/\s+/g, "-")}`;
            div.innerHTML = `
                <div class="prediction-label">
                    <span>${class_name}</span>
                    <span class="percentage">0%</span>
                </div>
                <div class="bar-container">
                    <div class="bar-fill" style="width: 0%"></div>
                </div>
            `;
            resContainer.appendChild(div);
        }
    } catch (error) {
        console.error("Error initializing model:", error);
        document.getElementById("loader").style.display = "none";
        document.getElementById("webcam-fallback-text").innerText = "Failed to load webcam or model. Please check permissions.";
        document.getElementById("webcam-fallback-text").style.color = "#ef4444";
    }
}

async function loop() {
    webcam.update(); // update the webcam frame
    await predict();
    window.requestAnimationFrame(loop);
}

// run the webcam image through the image model
async function predict() {
    // predict can take in an image, video or canvas html element
    const prediction = await model.predict(webcam.canvas);
    for (let i = 0; i < maxPredictions; i++) {
        const class_name = prediction[i].className;
        const probability = (prediction[i].probability * 100).toFixed(0);
        
        const classElementId = `class-${class_name.replace(/\s+/g, "-")}`;
        const item = document.getElementById(classElementId);
        
        if (item) {
            const percentageText = item.querySelector(".percentage");
            const barFill = item.querySelector(".bar-fill");
            
            percentageText.innerText = `${probability}%`;
            barFill.style.width = `${probability}%`;
            
            // Highlight bar if over 80%
            if (probability > 80) {
                barFill.style.filter = "drop-shadow(0 0 8px rgba(56, 189, 248, 0.6))";
            } else {
                barFill.style.filter = "none";
            }
        }
    }
}

// Event Listeners
document.getElementById("start-btn").addEventListener("click", init);
