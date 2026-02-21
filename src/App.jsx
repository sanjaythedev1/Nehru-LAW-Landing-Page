import React, { lazy, Suspense, useState } from "react";
import "./App.css";
import { Route, Routes } from "react-router-dom";

const LandingPage = lazy(() => import("./Pages/LandingPage/LandingPage"));
const ThankYouPage = lazy(() => import("./Pages/ThankYouPage/ThankYouPage"));
const App = () => {
  return (
    <div>
      <Suspense >
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/ThankYouPage" element={<ThankYouPage />} />
        </Routes>
      </Suspense>
    </div>
  )
}

export default App
