import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import AddAgent from "../components/AddAgent";
import UploadFile from "../components/UploadFile";
import TaskList from "../components/TaskList";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const token = localStorage.getItem("token");
  
  const fetchTasks = useCallback(async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/tasks",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTasks(res.data);
    } catch (err) {
      console.log(err);
    }
  }, [token]);

  useEffect(() => {
    if (!token) {
      window.location = "/";
      return;
    }

    fetchTasks();
  }, [token, fetchTasks]);

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <div className="row">
          <div className="col-md-6 mb-3">
            <AddAgent />
          </div>

          <div className="col-md-6 mb-3">
            <UploadFile refresh={fetchTasks} />
          </div>
        </div>

        <TaskList tasks={tasks} />
      </div>
    </>
  );
}
