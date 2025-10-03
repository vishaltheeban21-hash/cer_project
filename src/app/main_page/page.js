"use client";

import { useState } from "react";
import Head from "next/head";

// ✅ Navbar Component
const Navbar = () => (
  <nav className="bg-white shadow-md p-4 sticky top-0 z-50">
    <div className="container mx-auto flex justify-between items-center">
      <a href="/" className="text-2xl font-bold text-indigo-600">
        University Dashboard
      </a>
      <div className="flex items-center space-x-4">
        <a href="/" className="text-gray-700 hover:text-indigo-600">Home</a>
        <a href="/profile" className="text-gray-700 hover:text-indigo-600">Profile</a>
        <a href="/settings" className="text-gray-700 hover:text-indigo-600">Settings</a>
      </div>
    </div>
  </nav>
);

// ✅ Layout Component
const Layout = ({ children, title = "University Dashboard" }) => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Head>
        <title>{title}</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Navbar />
      <main className="container mx-auto p-4">{children}</main>
    </div>
  );
};

// ✅ University Dashboard Page
export default function UniversityDashboard() {
  const [formData, setFormData] = useState({
    walletAddress: "",
    studentName: "",
    degree: "",
    major: "",
    graduationDate: "",
    gpa: "",
    honors: "",
    certificateFile: null,
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleFileChange = (e) => {
    setFormData((prevData) => ({ ...prevData, certificateFile: e.target.files[0] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("Issuing certificate... (simulated)");

    await new Promise((resolve) => setTimeout(resolve, 2000));

    console.log("Issuing Certificate with the following data:", formData);

    setLoading(false);
    setStatus("✅ Certificate successfully issued and minted on the blockchain!");
    setFormData({
      walletAddress: "",
      studentName: "",
      degree: "",
      major: "",
      graduationDate: "",
      gpa: "",
      honors: "",
      certificateFile: null,
    });
  };

  return (
    <Layout title="University Dashboard">
      <div className="bg-white p-6 rounded-lg shadow-md max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Issue New Certificate</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Wallet Address */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Student NEAR Wallet Address
            </label>
            <input
               type="text"
                name="walletAddress"
                value={formData.walletAddress}
                onChange={handleChange}
                placeholder="e.g., student.testnet"
                required
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 text-black"
/>

          </div>

          {/* Student Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Student Name
            </label>
            <input
              type="text"
              name="studentName"
              value={formData.studentName}
              onChange={handleChange}
              required
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
            />
          </div>

          {/* Degree + Major */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Degree</label>
              <input
                type="text"
                name="degree"
                value={formData.degree}
                onChange={handleChange}
                required
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Major</label>
              <input
                type="text"
                name="major"
                value={formData.major}
                onChange={handleChange}
                required
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
              />
            </div>
          </div>

          {/* Graduation, GPA, Honors */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Graduation Date</label>
              <input
                type="date"
                name="graduationDate"
                value={formData.graduationDate}
                onChange={handleChange}
                required
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">GPA</label>
              <input
                type="text"
                name="gpa"
                value={formData.gpa}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Honors</label>
              <input
                type="text"
                name="honors"
                value={formData.honors}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
              />
            </div>
          </div>

         
          {/* Certificate Upload */}
<div>
  <label className="block text-sm font-medium text-gray-700 mb-1">
    Certificate Document (PDF or Image)
  </label>
  <input
    type="file"
    name="certificateFile"
    accept=".pdf,.jpg,.jpeg,.png"
    onChange={handleFileChange}
    required
    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 bg-white text-sm text-gray-700 file:mr-4 file:py-2 file:px-4 
               file:rounded-md file:border-0 file:text-sm file:font-semibold 
               file:bg-indigo-600 file:text-white hover:file:bg-indigo-700"
  />
</div>


          {/* Submit */}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className={`py-2 px-4 rounded-md text-white ${
                loading ? "bg-indigo-400" : "bg-indigo-600 hover:bg-indigo-700"
              }`}
            >
              {loading ? "Issuing..." : "Issue Certificate"}
            </button>
          </div>
        </form>

        {status && (
          <div className="mt-6 p-3 bg-green-100 text-green-700 rounded-md">
            {status}
          </div>
        )}
      </div>
    </Layout>
  );
}
