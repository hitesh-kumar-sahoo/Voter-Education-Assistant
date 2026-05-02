# Voter Education Assistant

An interactive, AI-powered web application designed to guide citizens through the democratic voting process, from registration to election day.

## Chosen Vertical
**Civic Technology / Voter Education**

This project aims to demystify the electoral process, providing clear, accessible, and interactive guidance to encourage informed voter participation.

## Approach and Logic
Our development approach focused heavily on **Performance, Security, and Accessibility**. 

1. **Modular Architecture:** We avoided monolithic structures by breaking the application down into distinct HTML, CSS (`styles.css`), and JavaScript modules (`app.js`, `bot.js`, `firebase-config.js`). This ensures the codebase is maintainable and scalable.
2. **Robust AI Integration:** To ensure maximum stability and bypass common browser-bundler limitations, we integrated the Google Gemini AI using a direct REST API approach via native `fetch()`. This guarantees the chatbot is highly responsive and reliable.
3. **Security First:** We implemented a strict Content Security Policy (CSP) to mitigate Cross-Site Scripting (XSS) vulnerabilities. All user inputs are sanitized using `.textContent` rather than `.innerHTML`.
4. **Cloud-Native Deployment:** The application is containerized using Docker (via an Nginx alpine image) and deployed on **Google Cloud Run** for scalable, serverless hosting.
5. **Quality Assurance:** We implemented a suite of automated unit tests using **Jest** to ensure the core logic and fallback mechanisms of the AI chatbot function correctly under varying conditions.

## How the Solution Works
The Voter Education Assistant operates as a responsive Single Page Application (SPA) with three core interactive pillars:

- **Step-by-Step Election Timeline:** Users can explore the voting lifecycle (Registration, Primaries, Campaigning, Election Day, Counting, Results) through an interactive, expanding stepper component.
- **AI Election Assistant:** A floating chat interface powered by **Google's Gemini 1.5 Flash** model. Users can type questions directly or use quick-action preset buttons. The bot maintains context of the conversation and intelligently answers questions regarding voting procedures, defaulting to safe fallback responses if network issues occur.
- **Secure Backend Tracking:** The application connects to a **Google Firebase Firestore** database. It is configured with strict security rules (`firestore.rules`) designed to securely track user interactions and progress through the educational steps without compromising privacy.

## Assumptions Made
During the development of this solution, the following assumptions were made:

1. **Modern Browser Availability:** The application assumes the user is accessing the site via a modern web browser that supports ES6 Modules and native Javascript `fetch()` APIs.
2. **Generalization of Election Laws:** Because voting regulations (like ID requirements and absentee deadlines) vary drastically by state and county, we assume the AI should act as a *general* educational guide. The prompt logic is designed to advise users on general processes while encouraging them to verify hyper-local specifics with their official municipal government portals.
3. **Privacy First (No PII):** We assume that voter privacy is paramount. Therefore, the application does not require a traditional login/password authentication flow to access the educational materials, and no Personally Identifiable Information (PII) is stored in the database.
