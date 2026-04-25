import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const [recruiters, setRecruiters] = useState([]);
  const [jobSeekers, setJobSeekers] = useState([]);
  const [jobs, setJobs] = useState([]);

  const navigate = useNavigate();
  const API = "http://localhost:5000/api";

  // Fetch Recruiters
  const fetchRecruiters = async () => {
    try {
      const res = await axios.get(`${API}/recruiter/recruiters`);
      setRecruiters(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Fetch Job Seekers
  const fetchJobSeekers = async () => {
    try {
      const res = await axios.get(`${API}/users`);
      setJobSeekers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Fetch Jobs
  const fetchAllJobs = async () => {
    try {
      const res = await axios.get(`${API}/jobs/all-jobs`);
      console.log("Jobs Response:", res.data);

      // Handle both cases
      if (res.data.jobs) {
        setJobs(res.data.jobs);
      } else {
        setJobs(res.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Delete Recruiter
  const deleteRecruiter = async (id) => {
      localStorage.removeItem("CompanyToken");
      localStorage.removeItem("CompanyId");
    if (!window.confirm("Delete this recruiter?")) return;
    try {
      await axios.delete(`${API}/recruiter/${id}`);
  
      setRecruiters((prev) => prev.filter((r) => r._id !== id));
      
    } catch (err) {
      console.error(err);
    }
  };

  // Delete Job Seeker
  const deleteJobSeeker = async (id) => {
    if (!window.confirm("Delete this job seeker?")) return;
    try {
      await axios.delete(`${API}/user/${id}`);
      setJobSeekers((prev) => prev.filter((j) => j._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // Delete Job
  const deleteJob = async (id) => {
    if (!window.confirm("Delete this job?")) return;
    try {
      await axios.delete(`${API}/jobs/${id}`);
      setJobs((prev) => prev.filter((job) => job._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin/login");
  };

  useEffect(() => {
    const token = localStorage.getItem("adminToken");

    if (!token) {
      navigate("/admin/login");
      return;
    }

    fetchRecruiters();
    fetchJobSeekers();
    fetchAllJobs();
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <button
          onClick={handleLogout}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Logout
        </button>
      </div>

      {/* Recruiters */}
      <div className="mb-10">
        <h2 className="text-xl font-semibold mb-4">Recruiters</h2>
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-3">Company</th>
                <th className="p-3">Email</th>
                <th className="p-3">Address</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {recruiters.map((r) => (
                <tr key={r._id} className="border-b">
                  <td className="p-3">{r.companyName}</td>
                  <td className="p-3">{r.email}</td>
                  <td className="p-3">{r.address}</td>
                  <td className="p-3">
                    <button
                      onClick={() => {
                        deleteRecruiter(r._id);
                        localStorage.removeItem("CompanyToken");
                        localStorage.removeItem("CompanyId");
                      }}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Job Seekers */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Job Seekers</h2>
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {jobSeekers.map((j) => (
                <tr key={j._id} className="border-b">
                  <td className="p-3">{j.name}</td>
                  <td className="p-3">{j.email}</td>
                  <td className="p-3">
                    <button
                      onClick={
                        () => {
                          deleteJobSeeker(j._id);
                          localStorage.removeItem("authToken");
                          localStorage.removeItem("userId");
                        }
                      }
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Jobs */}
      <div className="mt-10">
        <h2 className="text-xl font-semibold mb-4">All Jobs</h2>
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-3">Title</th>
                <th className="p-3">Company</th>
                <th className="p-3">Salary</th>
                <th className="p-3">Location</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job) => (
                <tr key={job._id} className="border-b">
                  <td className="p-3">{job.jobTitle}</td>
                  <td className="p-3">
                    {job.companyId?.companyName || "N/A"}
                  </td>
                  <td className="p-3">
                    {job.salary ? job.salary.toLocaleString() : "N/A"}
                  </td>
                  <td className="p-3">{job.location}</td>
                  <td className="p-3">
                    <button
                      onClick={() => deleteJob(job._id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
