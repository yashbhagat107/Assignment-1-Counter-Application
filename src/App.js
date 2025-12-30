import logo from './logo.svg';
import './App.css';
import React from 'react';
import ClassCounter from './ClassCounter';
import FunctionCounter from './FunctionCounter';

function App() {
  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1 style={{ textAlign: "center", color: "#2c3e50" }}>
        Assignment-1 Counter Application
      </h1>
      <div style={{
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        gap: "3rem",
        marginTop: "2rem"
      }}>
        <ClassCounter />
        <FunctionCounter />
      </div>
      <style>{`
        .counter-box {
          background: #f6f7fb;
          border-radius: 10px;
          padding: 2rem;
          box-shadow: 0 2px 8px #e0e0e0;
          display: flex;
          flex-direction: column;
          align-items: center;
          min-width: 220px;
        }
        .counter-box h2 { margin-bottom: 1.5rem; color: #34495e }
        .counter-box button {
          background: #5dade2;
          border: none;
          color: white;
          font-size: 1.5rem;
          padding: 0.5rem 1rem;
          margin: 0 1rem;
          border-radius: 5px;
          cursor: pointer;
        }
        .counter-box button:disabled {
          background: #b2bec3;
          cursor: not-allowed;
        }
        .counter-box .count {
          min-width: 2rem;
          text-align: center;
          font-size: 1.5rem;
        }
      `}</style>
    </div>
  );
}

export default App;