import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import '../style/signUp.css'
import Header from '../components/signUp/header.jsx'
import CardOne from '../components/signUp/cardOne.jsx'
import CardTwo from '../components/signUp/cardTwo.jsx'
import CardThree from '../components/signUp/cardThree.jsx'
import CardFour from '../components/signUp/cardFour.jsx'
import CardFive from '../components/signUp/cardFive.jsx'
import { useState } from 'react';

function SignUp() {
    const [step, setStep] = useState(1);
    return (
        <div className="w-full h-screen flex justify-center items-center bg-gray-100">
            <Header step={step} />
            <div className="signUpCard">
                {step === 1 && <CardOne nextStep={() => setStep(2)} />}
                {step === 2 && <CardTwo nextStep={() => setStep(3)}/>}
                {step === 3 && <CardThree nextStep={() => setStep(4)}/>}
                {step === 4 && <CardFour nextStep={() => setStep(5)}/>}
                {step === 5 && <CardFive />}
            </div>
        </div>
    )
}

export default SignUp;