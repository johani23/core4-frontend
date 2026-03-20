import { useEffect, useState } from "react";

export default function CountdownTimer({ endTime }) {

  const calculateTimeLeft = () => {
    const diff = new Date(endTime) - new Date();

    if (diff <= 0) return "00:00:00";

    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    return `${String(hours).padStart(2,"0")}:${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}`;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {

    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(interval);

  }, [endTime]);

  return (
    <div style={{ marginTop: 20 }}>
      <p>⏳ Time remaining</p>
      <h2>{timeLeft}</h2>
    </div>
  );
}