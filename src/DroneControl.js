import React, { useState, useEffect, useRef } from "react";
import "./DroneControl.css";

function DroneControl() {

  // ── Setup State ──
  const [droneName, setDroneName] = useState("");
  const [pilotName, setPilotName] = useState("");
  const [started, setStarted]     = useState(false);

  // ── Dashboard State ──
  const [isFlying, setIsFlying] = useState(false);
  const [battery, setBattery]   = useState(100);
  const [altitude, setAltitude] = useState(0);
  const [cameraOn, setCameraOn] = useState(false);

  // useRef – focus first input on load
  const inputRef = useRef();
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // useEffect – battery drain when flying
  useEffect(() => {
    if (!isFlying) return;
    const interval = setInterval(() => {
      setBattery((prev) => {
        if (prev <= 1) { setIsFlying(false); setAltitude(0); return 0; }
        return prev - 1;
      });
      setAltitude((prev) => prev + 2);
    }, 1000);
    return () => clearInterval(interval);
  }, [isFlying]);

  const handleBegin = () => {
    if (droneName.trim() && pilotName.trim()) setStarted(true);
  };

  const startDrone = () => { if (battery > 0) setIsFlying(true); };
  const stopDrone  = () => { setIsFlying(false); setAltitude(0); };

  const battColor = battery > 50 ? "#16a34a" : battery > 20 ? "#d97706" : "#dc2626";

  /* ─────────────────────────────
     SCREEN 1 — Setup / Name Form
  ───────────────────────────── */
  if (!started) {
    return (
      <div className="page">
        <div className="card" style={{ maxWidth: 400 }}>
          <div style={{ textAlign: "center", marginBottom: 24 }}>
            <div style={{ fontSize: 56 }}>🚁</div>
            <h2 style={{ margin: "8px 0 4px" }}>Drone Setup</h2>
            <p style={{ color: "#6b7280", fontSize: 14 }}>Fill in details to continue</p>
          </div>

          <div className="form-group">
            <label>Drone Name</label>
            <input
              ref={inputRef}
              type="text"
              placeholder=""
              value={droneName}
              onChange={(e) => setDroneName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleBegin()}
            />
          </div>

          <div className="form-group">
            <label>Pilot Name</label>
            <input
              type="text"
              placeholder=""
              value={pilotName}
              onChange={(e) => setPilotName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleBegin()}
            />
          </div>

          <button
            className="btn btn-blue full"
            onClick={handleBegin}
            disabled={!droneName.trim() || !pilotName.trim()}
          >
            Start Dashboard →
          </button>
        </div>
      </div>
    );
  }

  /* ─────────────────────────────
     SCREEN 2 — Dashboard
  ───────────────────────────── */
  return (
    <div className="page">
      <div className="card" style={{ maxWidth: 500 }}>

        {/* Header */}
        <div className="row-between" style={{ marginBottom: 16 }}>
          <div>
            <h2 style={{ margin: 0 }}>🚁 {droneName}</h2>
            <p style={{ margin: "2px 0 0", color: "#6b7280", fontSize: 14 }}>Pilot: {pilotName}</p>
          </div>
          <span className={isFlying ? "badge green" : "badge red"}>
            {isFlying ? "● Flying" : "● Grounded"}
          </span>
        </div>

        <hr className="divider" />

        {/* Stats */}
        <div className="stats-row">

          <div className="stat-box">
            <p className="stat-label">Battery</p>
            <p className="stat-num" style={{ color: battColor }}>{battery}%</p>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: battery + "%", background: battColor }} />
            </div>
          </div>

          <div className="stat-box">
            <p className="stat-label">Altitude</p>
            <p className="stat-num">{altitude} m</p>
          </div>

          <div className="stat-box">
            <p className="stat-label">Camera</p>
            <p className="stat-num" style={{ color: cameraOn ? "#7c3aed" : "#9ca3af" }}>
              {cameraOn ? "ON 📷" : "OFF"}
            </p>
          </div>

        </div>

        <hr className="divider" />

        {/* Buttons */}
        <div className="btn-row">
          <button className="btn btn-green" onClick={startDrone} disabled={isFlying}>
            ▶ Launch
          </button>
          <button className="btn btn-red" onClick={stopDrone} disabled={!isFlying}>
            ■ Land
          </button>
          <button className="btn btn-purple" onClick={() => setCameraOn(!cameraOn)}>
            📷 Camera
          </button>
        </div>

        <button
          className="btn btn-gray full"
          style={{ marginTop: 10 }}
          onClick={() => {
            setStarted(false);
            setIsFlying(false);
            setBattery(100);
            setAltitude(0);
            setCameraOn(false);
            setDroneName("");
            setPilotName("");
          }}
        >
          ← Back to Setup
        </button>

      </div>
    </div>
  );
}

export default DroneControl;