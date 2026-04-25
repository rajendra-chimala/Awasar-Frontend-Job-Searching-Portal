import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const baseURL = import.meta.env.VITE_BASE_URL || "http://localhost:5000";

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  // Extract keyword from URL
  const getQuery = () => {
    const params = new URLSearchParams(location.search);
    return params.get('keyword') || '';
  };

  // Sync input with URL on page load
  useEffect(() => {
    setSearch(getQuery());
  }, []);

  // 🔥 Auto Search with Debounce
  useEffect(() => {
    const delay = setTimeout(() => {

      const fetchJobs = async () => {
        try {
          const res = await axios.get(
            `${baseURL}/api/jobs/search`,  // ✅ Correct endpoint
            {
              params: search ? { keyword: search } : {}
            }
          );

          setJobs(res.data.jobs || []);
        } catch (err) {
          console.error('Error fetching jobs:', err);
        }
      };

      // Update URL without reload
      navigate(`/jobs?keyword=${search}`, { replace: true });

      fetchJobs();

    }, 500); // 500ms debounce

    return () => clearTimeout(delay);

  }, [search]);

  return (
    <div className="max-w-5xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Job Listings</h1>

      {/* 🔥 No form, No button */}
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search jobs..."
        className="border px-3 py-2 w-full rounded mb-6"
      />

      {jobs.length === 0 ? (
        <p>No jobs found.</p>
      ) : (
        <ul className="space-y-4">
          {jobs.map((job) => (
            <li
              key={job._id}
              className="p-4 my-2 border rounded shadow-sm flex justify-between items-center hover:shadow-md transition-shadow"
            >
              <Link to={`/job/${job._id}`} className="flex items-center gap-4 flex-1">
                <img
                  src={`${baseURL}${job.companyProfile}`}
                  alt="Company Logo"
                  className="w-16 h-16 object-cover rounded-md"
                />
                <div>
                  <h2 className="text-xl font-semibold">{job.jobTitle}</h2>
                  <p className="text-gray-600">
                    {job.description.length > 100
                      ? job.description.substring(0, 100) + '...'
                      : job.description}
                  </p>
                   <p className="text-sm text-gray-500">{job.companyId.companyName}
                  </p>
                  <p className="text-sm text-gray-500">📍 {job.location}</p>
                  <p className="mt-2">{job.salary}</p>
                </div>
              </Link>

              <Link to={`/job/${job._id}`}>
                <button className="bg-[#6954ff] text-white font-medium p-2 rounded-md hover:bg-indigo-700">
                  Apply Now
                </button>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Jobs;