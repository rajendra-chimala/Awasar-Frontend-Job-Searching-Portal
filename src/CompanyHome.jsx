import React, { useEffect, useState } from "react";
import { FiPlus, FiEye } from "react-icons/fi";
import axios from "axios";
import CompanyHeader from "./Components/CompanyHeader";
import { Link, useNavigate } from "react-router-dom";

const baseURL = "http://localhost:5000";

const CompanyHome = () => {
  const navigate = useNavigate();

  const [company, setCompany] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    jobTitle: "",
    description: "",
    contact: "",
    salary: "",
    location: "",
    type: "",
    requirement: [],
    responsibility: [],
    deadline: "",
    tags: [],
  });

  // ✅ Fetch Company + Jobs
  const fetchCompany = async () => {
    try {
      const companyId = localStorage.getItem("CompanyId");

      const res = await axios.get(
        `${baseURL}/api/recruiter/company/profile/${companyId}`
      );
      setCompany(res.data);

      const jobRes = await axios.get(
        `${baseURL}/api/jobs/get-job-by-id/${companyId}`
      );
      setJobs(jobRes.data.jobs || []);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  // ✅ Auth + Initial Load
  useEffect(() => {
    const token = localStorage.getItem("CompanyToken");
    const companyId = localStorage.getItem("CompanyId");

    if (!token || !companyId) {
      navigate("/login-company", { replace: true });
      return;
    }

    fetchCompany();
  }, []);

  // ✅ Delete Job
  const handleDeleteJob = async (jobId) => {
    if (!window.confirm("Delete this job?")) return;

    try {
      await axios.delete(`${baseURL}/api/jobs/${jobId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("CompanyToken")}`,
        },
      });

      setJobs((prev) => prev.filter((job) => job._id !== jobId));
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  // ✅ Input Handler
  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Create Job
  const handleJobSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("CompanyToken");

      await axios.post(`${baseURL}/api/jobs/jobs`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      await fetchCompany(); // refresh jobs

      setShowModal(false);

      // reset form
      setFormData({
        jobTitle: "",
        description: "",
        contact: "",
        salary: "",
        location: "",
        type: "",
        requirement: [],
        responsibility: [],
        deadline: "",
        tags: [],
      });
    } catch (err) {
      console.error("Job creation failed:", err);
    }
  };

  if (!company) {
    return (
      <div className="text-center mt-10 text-gray-600">
        Loading company profile...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <CompanyHeader />

      {/* Create Job */}
      <div className="m-4">
        <button
          onClick={() => setShowModal(true)}
          className="w-full bg-[#6952ff] text-white py-3 rounded flex justify-center items-center gap-2"
        >
          <FiPlus /> Create Job
        </button>
      </div>

      {/* Job List */}
      <div className="space-y-4 mx-4 pb-10">
        {jobs.map((job) => (
          <div
            key={job._id}
            className="bg-white p-4 rounded shadow flex justify-between items-center"
          >
            <div className="flex items-center gap-4">
              <img
                src={
                  company?.profileUrl
                    ? baseURL + company.profileUrl
                    : "/default.png"
                }
                alt="Company"
                className="w-12 h-12 rounded-full"
              />

              <div>
                <h2 className="font-semibold">{job.jobTitle}</h2>
                <p className="text-sm text-gray-500">
                  {new Date(job.postedAt).toLocaleDateString()}
                </p>
              </div>
            </div>

            <div className="flex gap-2">
              <Link to={`/applicatnts/${job._id}`}>
                <button className="bg-green-500 text-white px-3 py-2 rounded flex gap-1 items-center">
                  <FiEye /> View
                </button>
              </Link>

              <button
                onClick={() => handleDeleteJob(job._id)}
                className="bg-red-500 text-white px-3 py-2 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 flex justify-center items-center backdrop-blur-sm">
          <div className="bg-white p-6 rounded w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">Create Job</h2>

            <form
              onSubmit={handleJobSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <input name="jobTitle" placeholder="Job Title" onChange={handleInputChange} required className="input" />
              <textarea name="description" placeholder="Description" onChange={handleInputChange} required className="input" />
              <input name="contact" type="email" placeholder="Contact" onChange={handleInputChange} required className="input" />
             <input
  name="salary"
  type="number"
  min="0"               // ✅ non-negative
  step="any"            // optional: allows decimal
  placeholder="Salary"
  onChange={handleInputChange}
  className="input"
/>
              <input name="location" placeholder="Location" onChange={handleInputChange} className="input" />

              <select name="type" onChange={handleInputChange} required className="input">
                <option value="">Type</option>
                <option value="full-time">Full-time</option>
                <option value="part-time">Part-time</option>
                <option value="remote">Remote</option>
              </select>
<input
  type="date"
  name="deadline"
  min={new Date().toISOString().split("T")[0]} // ✅ prevents past dates
  onChange={handleInputChange}
  className="input"
/>

              <input
                placeholder="Tags (comma separated)"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    tags: e.target.value.split(",").map((t) => t.trim()),
                  })
                }
                className="input"
              />

              <textarea
                placeholder="Requirements"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    requirement: e.target.value.split(","),
                  })
                }
                className="input"
              />

              <textarea
                placeholder="Responsibilities"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    responsibility: e.target.value.split(","),
                  })
                }
                className="input"
              />

              <div className="col-span-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="bg-gray-300 px-4 py-2 rounded"
                >
                  Cancel
                </button>

                <button className="bg-blue-600 text-white px-4 py-2 rounded">
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompanyHome;