import { useState } from "react";
import axios from "axios";

export default function UploadFile({ refresh }) {
  const [file, setFile] = useState(null);
  const token = localStorage.getItem("token");

  const upload = async () => {
    if (!file) return alert("Select file");

    const formData = new FormData();
    formData.append("file", file);

    try {
      await axios.post(
        "http://localhost:5000/api/upload",
        formData,
        {
          headers: {
            Authorization: token,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      alert("Distributed Successfully");
      refresh();
    } catch {
      alert("Upload Failed");
    }
  };

  return (
    <div className="card shadow p-4">
      <h5 className="mb-3">Upload CSV / XLSX</h5>
      <input type="file" className="form-control mb-3"
        accept=".csv,.xlsx,.xls"
        onChange={(e)=>setFile(e.target.files[0])}
      />
      <button className="btn btn-primary w-100" onClick={upload}>
        Upload & Distribute
      </button>
    </div>
  );
}

