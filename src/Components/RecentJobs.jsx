import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const baseURL = import.meta.env.VITE_BASE_URL || "http://localhost:5000";

const RecentJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true); // ✅ added

  const getRandomColor = () => {
  const r = Math.floor(Math.random() * 156) + 100; // 100-255 for pastel
  const g = Math.floor(Math.random() * 156) + 100;
  const b = Math.floor(Math.random() * 156) + 100;
  return `rgb(${r},${g},${b})`;
};
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await axios.get(`${baseURL}/api/jobs/all-jobs`);

        // ✅ FIX: handle both possible API formats
        const jobData = Array.isArray(res.data) ? res.data : res.data.jobs;

        const sortedJobs = jobData
          ?.sort((a, b) => new Date(b.postedAt) - new Date(a.postedAt))
          .slice(0, 10);

        setJobs(sortedJobs || []);
      } catch (err) {
        console.error("Error fetching jobs:", err);
      } finally {
        setLoading(false); // ✅ stop loading
      }
    };

    fetchJobs();
  }, []);

  if (loading) {
    return <p className="text-center py-10">Loading jobs...</p>;
  }

  return (
    <section className="text-gray-600 body-font">
      <div className="container px-5 py-24 mx-auto">
        
        <div className="flex flex-col text-left w-full mb-10">
          <h1 className="sm:text-3xl text-2xl font-bold title-font mb-4 text-gray-900">
            Recent Jobs
          </h1>
          <p className="lg:w-2/3 leading-relaxed text-base">
            Explore the latest job opportunities tailored for you.
          </p>
        </div>

        <div className="flex flex-wrap -m-4">
          {jobs.length === 0 ? (
            <p>No jobs found</p>
          ) : (
            jobs.map((job) => (
              <div className="p-4 w-full" key={job._id}>
                <div className="h-full border border-gray-200 flex rounded-lg overflow-hidden">

                  {/* ✅ Image Fix */}
                  <div className="w-[200px] flex items-center justify-center bg-gray-200 rounded-t-10 h-full" style={{ backgroundColor: getRandomColor() }}>
  <p className="text-5xl font-bold">
    {job.jobTitle ? job.jobTitle.charAt(0).toUpperCase() : ""}
  </p>
</div>

                  <div className="p-6 w-full">
                    <h2 className="text-lg font-medium mb-2 text-gray-900">
                      {job.jobTitle}
                    </h2>

                    {/* ✅ Short description */}
                    <p className="mb-3">
                      {job.description?.slice(0, 120)}...
                    </p>

                    <div className="flex justify-between items-center flex-wrap">

                      <span className="text-gray-500 flex items-center">
                        {job.type}
                      </span>

                      <Link
                        to={`/job/${job._id}`}
                        className="text-[#6954ff] font-bold flex items-center"
                      >
                        Job Details →
                      </Link>

                    </div>
                  </div>

                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </section>
  );
};

export default RecentJobs;