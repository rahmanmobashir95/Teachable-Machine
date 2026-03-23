# Teachable Machine Model & Implementation

## GitHub Link: 

![image](HumanDetect.png)
![image](Phone_Detect.png)
![image](PhoneHolder_Detect.png)


## 🔗 Model Link
- **URL**: [https://teachablemachine.withgoogle.com/models/6Co6hDwRt/](https://teachablemachine.withgoogle.com/models/6Co6hDwRt/)

## 📋 Task Information
The objective of this task was to create a professional, real-time testing interface for a specific Teachable Machine model. The model is an **Image Model** trained to recognize three distinct classes:
1. **Mobashir_Human**
2. **Phone**
3. **Holder_phone**

## 🏗️ Implementation Plan
To achieve a premium testing experience, the following steps were implemented:

1.  **UI/UX Design**: 
    - Implemented a **Glassmorphic Design** using translucent backgrounds and high-quality blurs.
    - Used a **Dark Mode** color palette (`#0f172a`) with neon blue accents (`#38bdf8`) for a modern AI feel.
    - Integrated **Dynamic Classification Bars** that update in real-time with smooth CSS transitions.

2.  **Core Technology**:
    - **TensorFlow.js**: Used for client-side machine learning execution.
    - **Teachable Machine Image Library**: Utilized to load the model metadata and weights directly from Google's servers.
    - **Webcam API**: Implemented a secure webcam stream mapped to a mirrored canvas for user feedback.

3.  **Real-time Logic**:
    - Created an asynchronous loop that captures frames from the webcam.
    - Processes each frame through the model to get probability scores.
    - Updates the DOM elements dynamically to reflect detection confidence.

## 📸 Screenshots
### Teachable Machine Model Interface
![Teachable Machine Model Interface](file:///C:/Users/Asus/.gemini/antigravity/brain/f50a0bfb-d6ae-47f2-85be-fc12556623c9/model_screenshot_1774302606527.png)

*Note: The screenshot above shows the trained classes and the model structure on the Teachable Machine platform.*
