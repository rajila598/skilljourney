import { useState } from "react";
import Home from "./pages/Home";
import { Route, Routes } from "react-router-dom";
import Task2 from "./pages/Task2";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/task2" element={<Task2 />}/>
      </Routes>
    </>
  );
}

export default App;
