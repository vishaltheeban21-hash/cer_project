"use client";

import React from "react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white text-gray-800">
      {/* Header */}
      <header className="flex justify-between items-center px-8 py-4 shadow">
        <h1 className="text-xl font-bold text-blue-600">CertChain</h1>
        <div className="flex items-center space-x-4">
          <p className="text-sm text-gray-600">Welcome</p>
          <button className="bg-red-500 hover:bg-red-  600 text-white px-4 py-2 rounded-md">
            Sign Out
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="text-center px-6 py-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Digital Academic Certificates on NEAR
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Secure, verifiable, and tamper-proof academic certificates powered by
          blockchain technology. Universities can issue, students can own, and
          employers can verify instantly.
        </p>
      </section>

      {/* Feature Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6 max-w-6xl mx-auto mb-12">
        {/* University Card */}
        <div className="bg-white rounded-xl shadow-md p-6 border hover:shadow-lg transition">
          <div className="text-blue-600 text-3xl mb-3">🏫</div>
          <h3 className="text-lg font-semibold mb-2">For Universities</h3>
          <p className="text-sm text-gray-600 mb-4">
            Issue tamper-proof digital certificates to your graduates. Reduce
            fraud and increase trust.
          </p>
          <Link href="/main_page" className="text-blue-600 font-medium">
            Go to University Dashboard →
          </Link>
        </div>

        {/* Student Card */}
        <div className="bg-white rounded-xl shadow-md p-6 border hover:shadow-lg transition">
          <div className="text-green-600 text-3xl mb-3">🎓</div>
          <h3 className="text-lg font-semibold mb-2">For Students</h3>
          <p className="text-sm text-gray-600 mb-4">
            Own your certificates forever. Share them easily with employers and
            institutions.
          </p>
          <Link href="/student" className="text-green-600 font-medium">
            View My Certificates →
          </Link>
        </div>

        {/* Employer Card */}
        <div className="bg-white rounded-xl shadow-md p-6 border hover:shadow-lg transition">
          <div className="text-purple-600 text-3xl mb-3">🛡</div>
          <h3 className="text-lg font-semibold mb-2">For Employers</h3>
          <p className="text-sm text-gray-600 mb-4">
            Instantly verify the authenticity of academic credentials. No more
            manual verification.
          </p>
          <Link href="/employee" className="text-purple-600 font-medium">
            Verify Certificate →
          </Link>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gray-50 py-12 px-6">
        <h3 className="text-2xl font-semibold text-center mb-10">
          How It Works
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          <div className="text-center">
            <div className="bg-blue-100 text-blue-600 font-bold text-lg w-12 h-12 mx-auto flex items-center justify-center rounded-full mb-3">
              1
            </div>
            <p className="text-sm">
              <strong>University Issues</strong>
              <br />
              Authorized universities mint NFT certificates for graduates
            </p>
          </div>
          <div className="text-center">
            <div className="bg-green-100 text-green-600 font-bold text-lg w-12 h-12 mx-auto flex items-center justify-center rounded-full mb-3">
              2
            </div>
            <p className="text-sm">
              <strong>Student Receives</strong>
              <br />
              Certificate is sent to student’s NEAR wallet automatically
            </p>
          </div>
          <div className="text-center">
            <div className="bg-purple-100 text-purple-600 font-bold text-lg w-12 h-12 mx-auto flex items-center justify-center rounded-full mb-3">
              3
            </div>
            <p className="text-sm">
              <strong>Easy Sharing</strong>
              <br />
              Students share certificates via QR codes or links
            </p>
          </div>
          <div className="text-center">
            <div className="bg-orange-100 text-orange-600 font-bold text-lg w-12 h-12 mx-auto flex items-center justify-center rounded-full mb-3">
              4
            </div>
            <p className="text-sm">
              <strong>Instant Verification</strong>
              <br />
              Employers verify authenticity in seconds
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}