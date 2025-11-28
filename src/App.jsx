import { useEffect, useState } from "react";

export default function App() {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [birthdays, setBirthdays] = useState(() => {
    return JSON.parse(localStorage.getItem("birthdays") || "[]");
  });

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("birthdays", JSON.stringify(birthdays));
  }, [birthdays]);

  // Request Notification Permission
  useEffect(() => {
    if (Notification.permission !== "granted") {
      Notification.requestPermission();
    }
  }, []);

  // Check birthdays daily
  useEffect(() => {
    const checkBirthdays = () => {
      const today = new Date().toISOString().slice(5, 10); // "MM-DD"

      birthdays.forEach((b) => {
        if (b.date.slice(5, 10) === today) {
          new Notification("🎉 Birthday Reminder!", {
            body: `Today is ${b.name}'s Birthday!`,
          });
        }
      });
    };

    checkBirthdays();

    // check once every 12 hours
    const interval = setInterval(checkBirthdays, 1000 * 60 * 60 * 12);

    return () => clearInterval(interval);
  }, [birthdays]);

  const addBirthday = () => {
    if (!name || !date) return alert("Please enter all fields");
    setBirthdays([...birthdays, { name, date }]);
    setName("");
    setDate("");
  };

  return (
    <div style={styles.container}>
      <h1>🎂 Birthday Reminder</h1>

      <div style={styles.form}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={styles.input}
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          style={styles.input}
        />

        <button onClick={addBirthday} style={styles.button}>
          Add Birthday
        </button>
      </div>

      <h3>Saved Birthdays</h3>
      {birthdays.length === 0 && <p>No birthdays added.</p>}

      <ul>
        {birthdays.map((b, index) => (
          <li key={index} style={styles.item}>
            {b.name} — {b.date}
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  container: {
    width: "400px",
    margin: "50px auto",
    fontFamily: "Arial",
    textAlign: "center",
  },
  form: {
    marginBottom: "20px",
  },
  input: {
    width: "90%",
    padding: "10px",
    margin: "5px 0",
    borderRadius: "6px",
    border: "1px solid gray",
  },
  button: {
    width: "95%",
    padding: "10px",
    background: "blue",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  item: {
    margin: "8px 0",
  },
};
