// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyDihQle4OFz-4wbFz17WEGJzy-3N-_mmSc",
    authDomain: "greenproject-42e60.firebaseapp.com",
    projectId: "greenproject-42e60",
    storageBucket: "greenproject-42e60.appspot.com",
    messagingSenderId: "736981864171",
    appId: "1:736981864171:web:f6f8ff28771d47cf3678ae",
    measurementId: "G-SBK8L8W39R"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);