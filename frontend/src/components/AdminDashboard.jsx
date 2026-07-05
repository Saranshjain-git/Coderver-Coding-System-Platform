import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Users,
  FileCode,
  FileText,
  CheckCircle,
  PlusCircle,
  Trash2,
  Video,
  BarChart3
} from "lucide-react";
import { NavLink } from "react-router-dom";

function AdminDashboard() {

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProblems: 0,
    totalSubmissions: 0,
    acceptedSubmissions: 0
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    fetchDashboard();

  }, []);

  const fetchDashboard = async () => {

    try {

      const res = await axios.get(
        "http://localhost:3000/admin/dashboard",
        {
          withCredentials: true
        }
      );

      setStats(res.data.stats);

    } catch (err) {

      console.log(err);

    } finally {

      setLoading(false);

    }

  };

  if (loading) {

    return (
      <div className="min-h-screen flex justify-center items-center text-2xl">
        Loading Dashboard...
      </div>
    );

  }

  return (

    <div className="min-h-screen bg-base-200">

      <div className="max-w-7xl mx-auto p-8">

        <h1 className="text-5xl font-bold mb-10">
          CodeVerse Admin Dashboard
        </h1>

        {/* Stats */}

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">

          <div className="card bg-base-100 shadow-xl">

            <div className="card-body">

              <Users size={35} />

              <h2 className="text-lg font-semibold">
                Total Users
              </h2>

              <p className="text-4xl font-bold">
                {stats.totalUsers}
              </p>

            </div>

          </div>

          <div className="card bg-base-100 shadow-xl">

            <div className="card-body">

              <FileCode size={35} />

              <h2 className="text-lg font-semibold">
                Problems
              </h2>

              <p className="text-4xl font-bold">
                {stats.totalProblems}
              </p>

            </div>

          </div>

          <div className="card bg-base-100 shadow-xl">

            <div className="card-body">

              <FileText size={35} />

              <h2 className="text-lg font-semibold">
                Submissions
              </h2>

              <p className="text-4xl font-bold">
                {stats.totalSubmissions}
              </p>

            </div>

          </div>

          <div className="card bg-base-100 shadow-xl">

            <div className="card-body">

              <CheckCircle size={35} />

              <h2 className="text-lg font-semibold">
                Accepted
              </h2>

              <p className="text-4xl font-bold">
                {stats.acceptedSubmissions}
              </p>

            </div>

          </div>

        </div>

        {/* Quick Actions */}

        <div className="mt-12">

          <h2 className="text-3xl font-bold mb-6">
            Quick Actions
          </h2>

          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">

            <NavLink
              to="/admin/create"
              className="btn btn-success h-28 text-lg"
            >
              <PlusCircle className="mr-2" />
              Add Problem
            </NavLink>

            <NavLink
              to="/admin/delete"
              className="btn btn-error h-28 text-lg"
            >
              <Trash2 className="mr-2" />
              Delete Problem
            </NavLink>

            <NavLink
              to="/admin/video"
              className="btn btn-primary h-28 text-lg"
            >
              <Video className="mr-2" />
              Videos
            </NavLink>

            <button
              className="btn btn-info h-28 text-lg"
            >
              <BarChart3 className="mr-2" />
              Analytics
            </button>

          </div>

        </div>

      </div>

    </div>

  );

}

export default AdminDashboard;