import React, { useState } from "react";
import axios from "axios";

export default function App() {
  const [columns, setColumns] = useState([]);
  const [rows, setRows] = useState(0);
  const [file, setFile] = useState(null);

  const handleUpload = async () => {
    const formData = new FormData();
    formData.append("file", file);
    const res = await axios.post("https://sales-backend-xxxx.onrender.com/ingest", formData);
    setColumns(res.data.columns);
    setRows(res.data.rows);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>תחזית מכירות</h1>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={handleUpload}>העלה</button>
      <div>
        <h2>תוצאות</h2>
        <p>מספר שורות: {rows}</p>
        <p>עמודות: {columns.join(", ")}</p>
      </div>
    </div>
  );
}
