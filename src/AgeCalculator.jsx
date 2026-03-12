import { useState, useEffect, useRef } from "react";
import "./index.css";

export default function AgeCalculator() {
  const [day, setDay] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");

  const [dayError, setDayError] = useState("");
  const [monthError, setMonthError] = useState("");
  const [yearError, setYearError] = useState("");

  const [resultYear, setResultYear] = useState("- -");
  const [resultMonth, setResultMonth] = useState("- -");
  const [resultDay, setResultDay] = useState("- -");

//   const canvasRef = useRef(null);
//   const containerRef = useRef(null);

  const InputRequiredError = "This field is required";
  const InputDayError = "Must be a valid day";
  const InputMonthError = "Must be a valid month";
  const InputYearError = "Must be in the past";

  const [showConfetti, setShowConfetti] = useState(false);
  const canvasRef = useRef(null);

  // ---------------- Validation ----------------

  const checkDayInput = () => {
    if (day === "") {
      setDayError(InputRequiredError);
      return false;
    } else if (day < 1 || day > 31) {
      setDayError(InputDayError);
      return false;
    }
    setDayError("");
    return true;
  };

  const checkMonthInput = () => {
    if (month === "") {
      setMonthError(InputRequiredError);
      return false;
    } else if (month < 1 || month > 12) {
      setMonthError(InputMonthError);
      return false;
    }
    setMonthError("");
    return true;
  };

  const checkYearInput = () => {
    const currentYear = new Date().getFullYear();

    if (year === "") {
      setYearError(InputRequiredError);
      return false;
    } else if (year > currentYear) {
      setYearError(InputYearError);
      return false;
    }
    setYearError("");
    return true;
  };

  // ---------------- Age Calculation ----------------

  const calculateAge = () => {
    const birthdate = new Date(`${month}/${day}/${year}`);
    const today = new Date();

    let years = today.getFullYear() - birthdate.getFullYear();
    let months = today.getMonth() - birthdate.getMonth();
    let days = today.getDate() - birthdate.getDate();

    if (months < 0 || (months === 0 && days < 0)) {
      years--;
      if (months === 0) {
        months = 11;
      } else {
        months = 12 + months;
      }
      days = 30 + days;
    }

    setResultYear(years);
    setResultMonth(months);
    setResultDay(days);
  };

  const handleSubmit = () => {
    const validDay = checkDayInput();
    const validMonth = checkMonthInput();
    const validYear = checkYearInput();

    if (!validDay || !validMonth || !validYear) return;

    calculateAge();
    
    setShowConfetti(true);
    setTimeout(() => {
        setShowConfetti(false);
    }, 8000);
  };

  // ---------------- Confetti ----------------

 useEffect(() => {
  if (!showConfetti) return;

  const canvas = canvasRef.current;
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  let confetti = [];
  const confettiCount = 300;
  const gravity = 0.5;
  const terminalVelocity = 5;
  const drag = 0.075;

  const colors = [
    { front: "red", back: "darkred" },
    { front: "green", back: "darkgreen" },
    { front: "blue", back: "darkblue" },
    { front: "yellow", back: "gold" },
    { front: "orange", back: "darkorange" },
    { front: "pink", back: "deeppink" },
    { front: "purple", back: "indigo" },
    { front: "turquoise", back: "teal" }
  ];

  const randomRange = (min, max) =>
    Math.random() * (max - min) + min;

  const initConfetti = () => {
    confetti = [];
    for (let i = 0; i < confettiCount; i++) {
      confetti.push({
        color: colors[Math.floor(randomRange(0, colors.length))],
        dimensions: {
          x: randomRange(10, 20),
          y: randomRange(10, 30)
        },
        position: {
          x: randomRange(0, canvas.width),
          y: canvas.height - 20
        },
        rotation: randomRange(0, 2 * Math.PI),
        scale: { x: 1, y: 1 },
        velocity: {
          x: randomRange(-15, 15),
          y: randomRange(-50, -10)
        }
      });
    }
  };

  const render = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    confetti.forEach((confetto, index) => {
      const width = confetto.dimensions.x * confetto.scale.x;
      const height = confetto.dimensions.y * confetto.scale.y;

      ctx.save();
      ctx.translate(confetto.position.x, confetto.position.y);
      ctx.rotate(confetto.rotation);

      confetto.velocity.x -= confetto.velocity.x * drag;
      confetto.velocity.y = Math.min(
        confetto.velocity.y + gravity,
        terminalVelocity
      );

      confetto.position.x += confetto.velocity.x;
      confetto.position.y += confetto.velocity.y;

      if (confetto.position.y >= canvas.height) {
        confetti.splice(index, 1);
      }

      confetto.scale.y = Math.cos(confetto.position.y * 0.1);
      ctx.fillStyle =
        confetto.scale.y > 0
          ? confetto.color.front
          : confetto.color.back;

      ctx.fillRect(-width / 2, -height / 2, width, height);

      ctx.restore();
    });

    if (confetti.length > 0) {
      requestAnimationFrame(render);
    }
  };

  initConfetti();
  render();

}, [showConfetti]);
  // ---------------- JSX ----------------

  return (
    <div>
      <div className="can" style={{ display: showConfetti ? "block " : "none" }}>
        <canvas rel={canvasRef} className="confetti" ref={canvasRef}></canvas>
      </div>

      <main>
        <div className="container">
          <div className="form">
            <div className="form-group">
              <label>DAY</label>
              <input
                type="text"
                placeholder="DD"
                value={day}
                onChange={(e) => setDay(e.target.value)}
              />
              <span className="error">{dayError}</span>
            </div>

            <div className="form-group">
              <label>MONTH</label>
              <input
                type="text"
                placeholder="MM"
                value={month}
                onChange={(e) => setMonth(e.target.value)}
              />
              <span className="error">{monthError}</span>
            </div>

            <div className="form-group">
              <label>YEAR</label>
              <input
                type="text"
                placeholder="YYYY"
                value={year}
                onChange={(e) => setYear(e.target.value)}
              />
              <span className="error">{yearError}</span>
            </div>
          </div>

          <div className="btn" onClick={handleSubmit}>
            <span></span>
          </div>

          <div className="result">
            <h1>
              <span className="year-result">{resultYear}</span>years
            </h1>
            <h1>
              <span className="month-result">{resultMonth}</span>months
            </h1>
            <h1>
              <span className="day-result">{resultDay}</span>days
            </h1>
          </div>
        </div>
      </main>
    </div>
  );
}