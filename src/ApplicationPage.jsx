import React, { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom'; // or useParams if you're using route params
import CompanyHeader from './Components/CompanyHeader';
import axios from 'axios';
import { FaRegArrowAltCircleLeft } from "react-icons/fa";


const baseURL = import.meta.env.VITE_BASE_URL || "http://localhost:5000";

const ApplicationPage = () => {

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const {id} = useParams(); // e.g., /application?jobId=xxxxx
  

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const res = await axios.get(`${baseURL}/api/applications/get-application-by-jobid/${id}`);
        setApplications(res.data);
        
      } catch (err) {
        console.error('Failed to fetch applications:', err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchApplications();
    }
  }, [id]);

  console.log(applications);

  return (  
    <div>
      <CompanyHeader />

      <div className="p-4">
        <div className=' flex justify-between items-center'>
        <h2 className="text-xl font-bold mb-4">Applicants for Job ID: {id}</h2>

        <div className='flex items-center'><a href='/company' className="text-blue-600 flex items-center mb-4 border-2 border-blue-600 px-3 py-1 rounded gap-3">
          <FaRegArrowAltCircleLeft /> <span>Dashboard</span>
        </a></div>
        </div>

        {loading ? (
          <p>Loading applications...</p>
        ) : applications.length === 0 ? (
          <p>No applications found.</p>
        ) : (
          <table className="w-full border text-sm">
            <thead className="bg-gray-200">
              <tr>
                <th className="border px-4 py-2">#</th>
                <th className="border px-4 py-2">Applicant Name</th>
                <th className="border px-4 py-2">CV</th>
                <th className="border px-4 py-2">Applied At</th>
                <th className="border px-4 py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app, index) => (
                <tr key={app._id} className="text-center">
                  <td className="border px-4 py-2">{index + 1}</td>
                  <td className="border px-4 py-2">{app.applicantId.name}</td>
                  <td className="border px-4 py-2">
                    <a
                      href={`${baseURL+app.cvUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 underline"
                    >
                      View CV
                    </a>
                  </td>
                  <td className="border px-4 py-2">{new Date(app.appliedAt).toLocaleString()}</td>
                  <td className="border px-4 py-2 capitalize">{app.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default ApplicationPage;
