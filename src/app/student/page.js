"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { QRCodeCanvas } from "qrcode.react";

// Mock Certificates
const mockCertificates = [
  {
    token_id: "certificate-123abc",
    owner_id: "mockstudent.testnet",
    metadata: {
      title: "Certificate in Blockchain Development",
      extra: JSON.stringify({ grade: "A+", issued_date: "2023-01-15" }),
    },
  },
  {
    token_id: "certificate-456def",
    owner_id: "mockstudent.testnet",
    metadata: {
      title: "Web Security Fundamentals",
      extra: JSON.stringify({ score: "92%", instructor: "Dr. Smith" }),
    },
  },
  {
    token_id: "certificate-789ghi",
    owner_id: "mockstudent.testnet",
    metadata: {
      title: "Data Science Immersion",
      extra: JSON.stringify({ project_grade: "Excellent" }),
    },
  },
];

// Navbar Component
function Navbar() {
  return (
    <nav className="bg-white shadow-md p-4 sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-indigo-600">
          Student Dashboard
        </Link>
        <div className="flex items-center space-x-4">
          <Link href="/" className="text-gray-700 hover:text-indigo-600">
            Home
          </Link>
          <Link href="/profile" className="text-gray-700 hover:text-indigo-600">
            Profile
          </Link>
          <Link href="/settings" className="text-gray-700 hover:text-indigo-600">
            Settings
          </Link>
        </div>
      </div>
    </nav>
  );
}

// University Icon Component
function UniversityIcon() {
  return (
    <div className="flex justify-center items-center h-32 bg-indigo-100 rounded-t-lg">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-16 w-16 text-indigo-600"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        style={{
          transition: "transform 0.5s ease-in-out",
        }}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 2L1 7l11 5 9-4.09V17h2V7l-11-5z"
        />
      </svg>
    </div>
  );
}

// Dashboard Component
export default function Dashboard() {
  const [origin, setOrigin] = useState("");
  const [showQR, setShowQR] = useState(null);

  useEffect(() => {
    if (typeof window !== "undefined") setOrigin(window.location.origin);
  }, []);

  const handleShare = (nft) => {
    const shareLink = `${origin}/certificate/${nft.token_id}`;
    navigator.clipboard.writeText(shareLink);
    alert("Shareable link copied:\n" + shareLink);
  };

  const toggleQR = (tokenId) => {
    setShowQR(showQR === tokenId ? null : tokenId);
  };

  return (
    <>
      <Navbar />
      <div
        className="flex min-h-screen"
        style={{
          background: "linear-gradient(to right, #e0f2fe, #e0e7ff)", // Light blue → light indigo gradient
        }}
      >
        <main className="flex-1 p-10">
          <h1
            className="text-4xl font-bold text-gray-800 mb-8"
            style={{
              animation: "fadeInDown 1s ease-in-out",
            }}
          >
            Your Certificates
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockCertificates.map((nft, index) => (
              <div
                key={nft.token_id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
                style={{
                  transform: showQR === nft.token_id ? "scale(1.05)" : "scale(1)",
                  transition: "all 0.4s ease-in-out",
                  animation: `fadeInUp 0.6s ease forwards`,
                  animationDelay: `${index * 0.2}s`,
                  opacity: 0,
                }}
              >
                <UniversityIcon />
                <div className="p-4 text-center">
                  <h2
                    className="text-xl font-semibold text-gray-800 mb-2"
                    style={{ transition: "color 0.3s" }}
                  >
                    {nft.metadata.title}
                  </h2>

                  <div className="text-xs text-gray-500 mb-3">
                    <p>
                      <strong>Token ID:</strong> {nft.token_id}
                    </p>
                    <p>
                      <strong>Owner:</strong> {nft.owner_id}
                    </p>
                    {nft.metadata.extra && (
                      <div className="mt-2 text-gray-600 text-sm space-y-1">
                        {Object.entries(JSON.parse(nft.metadata.extra)).map(
                          ([key, value]) => (
                            <p key={key}>
                              <span className="font-semibold">
                                {key.replace(/_/g, " ").toUpperCase()}:
                              </span>{" "}
                              {value}
                            </p>
                          )
                        )}
                      </div>
                    )}
                  </div>

                  <div className="flex justify-center space-x-2">
                    <button
                      onClick={() => handleShare(nft)}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold py-2 px-3 rounded"
                      style={{
                        transition: "transform 0.3s ease-in-out",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.transform = "scale(1.1)")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.transform = "scale(1)")
                      }
                    >
                      Share
                    </button>
                    <button
                      onClick={() => toggleQR(nft.token_id)}
                      className="bg-green-600 hover:bg-green-700 text-white text-sm font-bold py-2 px-3 rounded"
                      style={{
                        transition: "transform 0.3s ease-in-out",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.transform = "scale(1.1)")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.transform = "scale(1)")
                      }
                    >
                      {showQR === nft.token_id ? "Hide QR" : "Show QR"}
                    </button>
                  </div>

                  {showQR === nft.token_id && (
                    <div
                      className="mt-4 flex justify-center"
                      style={{
                        animation: "zoomIn 0.5s ease-in-out",
                      }}
                    >
                      <QRCodeCanvas
                        value={`${origin}/certificate/${nft.token_id}`}
                        size={150}
                        bgColor="#ffffff"
                        fgColor="#000000"
                        level="H"
                        includeMargin={true}
                      />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>

      {/* Inline animation keyframes */}
      <style jsx>{`
        @keyframes fadeInDown {
          0% {
            opacity: 0;
            transform: translateY(-20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInUp {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes zoomIn {
          0% {
            transform: scale(0.8);
            opacity: 0;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </>
  );
}
