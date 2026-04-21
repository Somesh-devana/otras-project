import React, { useState } from 'react';
import { Edit2, Save, User, Mail, MapPin, GraduationCap, Target, BookOpen, Hash } from 'lucide-react';

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "Somesh Devana",
    email: "someshdevana4@gmail.com",
    otrasId: "OTRAS-2024-37828",
    state: "Andhra Pradesh",
    education: "Pursuing Graduation",
    educationLevel: "Pursuing Graduation",
    category: "General",
    targetExam: "UPSC CSE",
    degree: "B.A. Political Science",
    previousAttempts: "0"
  });

  const [editedProfile, setEditedProfile] = useState({ ...profile });

  const handleSave = () => {
    setProfile(editedProfile);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedProfile({ ...profile });
    setIsEditing(false);
  };

  return (
    <div className="max-w-6xl px-4 py-6 mx-auto">
      {/* Header with Edit Button */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-800">My Profile</h1>
        
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
          >
            <Edit2 className="w-4 h-4" />
            Edit Profile
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700"
            >
              <Save className="w-4 h-4" />
              Save Changes
            </button>
            <button
              onClick={handleCancel}
              className="px-4 py-2 text-sm font-medium border rounded-lg text-slate-600 border-slate-200 hover:bg-slate-50"
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      {/* Two Column Layout - Left card smaller (1/3), Right card larger (2/3) */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column - Profile Card (Smaller - 1/3 width) */}
        <div className="lg:col-span-1">
          <div className="overflow-hidden bg-white border border-slate-200 rounded-xl">
            {/* Profile Header with Avatar */}
            <div className="p-4 bg-gradient-to-r from-blue-600 to-indigo-600">
              <div className="flex flex-col items-center text-center">
                <div className="flex items-center justify-center w-16 h-16 mb-2 bg-white rounded-full bg-opacity-20">
                  <span className="text-2xl font-bold text-white">SD</span>
                </div>
                <h2 className="text-base font-bold text-white">{profile.name}</h2>
                <p className="max-w-full text-xs text-blue-100 truncate">{profile.email}</p>
                <p className="mt-1 font-mono text-xs text-blue-200">{profile.otrasId}</p>
              </div>
            </div>

            {/* Profile Details - Compact */}
            <div className="p-4">
              <div className="space-y-2">
                {/* State */}
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">State</p>
                    <p className="text-sm font-medium truncate text-slate-800">{profile.state}</p>
                  </div>
                </div>

                {/* Education */}
                <div className="flex items-start gap-2">
                  <GraduationCap className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">Education</p>
                    <p className="text-sm font-medium truncate text-slate-800">{profile.education}</p>
                  </div>
                </div>

                {/* Education Level */}
                <div className="flex items-start gap-2">
                  <BookOpen className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">Education Level</p>
                    <p className="text-sm font-medium truncate text-slate-800">{profile.educationLevel}</p>
                  </div>
                </div>

                {/* Category */}
                <div className="flex items-start gap-2">
                  <User className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">Category</p>
                    <p className="text-sm font-medium truncate text-slate-800">{profile.category}</p>
                  </div>
                </div>

                {/* Target Exam */}
                <div className="flex items-start gap-2">
                  <Target className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">Target Exam</p>
                    <p className="text-sm font-medium truncate text-slate-800">{profile.targetExam}</p>
                  </div>
                </div>

                {/* Degree */}
                <div className="flex items-start gap-2">
                  <GraduationCap className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">Degree / Course</p>
                    <p className="text-sm font-medium truncate text-slate-800">{profile.degree}</p>
                  </div>
                </div>

                {/* Previous Attempts */}
                <div className="flex items-start gap-2">
                  <Hash className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">Previous Attempts</p>
                    <p className="text-sm font-medium text-slate-800">{profile.previousAttempts}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Edit Profile Card (Larger - 2/3 width) */}
        <div className="lg:col-span-2">
          <div className="p-6 bg-white border border-slate-200 rounded-xl">
            <h3 className="mb-4 text-lg font-semibold text-slate-800">Edit Academic Profile</h3>
            
            <div className="space-y-4">
              {/* Two column layout for form fields */}
              <div className="grid gap-4 md:grid-cols-2">
                {/* Education Level */}
                <div>
                  <label className="block mb-1 text-sm font-medium text-slate-600">Education Level</label>
                  <select
                    value={editedProfile.educationLevel}
                    onChange={(e) => setEditedProfile({ ...editedProfile, educationLevel: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  >
                    <option>Pursuing Graduation</option>
                    <option>Graduate</option>
                    <option>Post Graduate</option>
                    <option>12th Pass</option>
                    <option>Diploma</option>
                  </select>
                </div>

                {/* Category */}
                <div>
                  <label className="block mb-1 text-sm font-medium text-slate-600">Category</label>
                  <select
                    value={editedProfile.category}
                    onChange={(e) => setEditedProfile({ ...editedProfile, category: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  >
                    <option>General</option>
                    <option>OBC</option>
                    <option>SC</option>
                    <option>ST</option>
                    <option>EWS</option>
                  </select>
                </div>

                {/* Target Exam */}
                <div>
                  <label className="block mb-1 text-sm font-medium text-slate-600">Target Exam</label>
                  <input
                    type="text"
                    value={editedProfile.targetExam}
                    onChange={(e) => setEditedProfile({ ...editedProfile, targetExam: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                {/* Degree / Course */}
                <div>
                  <label className="block mb-1 text-sm font-medium text-slate-600">Degree / Course</label>
                  <input
                    type="text"
                    value={editedProfile.degree}
                    onChange={(e) => setEditedProfile({ ...editedProfile, degree: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                {/* Previous Attempts */}
                <div>
                  <label className="block mb-1 text-sm font-medium text-slate-600">Previous Attempts</label>
                  <input
                    type="number"
                    value={editedProfile.previousAttempts}
                    onChange={(e) => setEditedProfile({ ...editedProfile, previousAttempts: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                {/* State */}
                <div>
                  <label className="block mb-1 text-sm font-medium text-slate-600">State</label>
                  <input
                    type="text"
                    value={editedProfile.state}
                    onChange={(e) => setEditedProfile({ ...editedProfile, state: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                {/* Education */}
                <div>
                  <label className="block mb-1 text-sm font-medium text-slate-600">Education</label>
                  <input
                    type="text"
                    value={editedProfile.education}
                    onChange={(e) => setEditedProfile({ ...editedProfile, education: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                {/* Name */}
                <div>
                  <label className="block mb-1 text-sm font-medium text-slate-600">Full Name</label>
                  <input
                    type="text"
                    value={editedProfile.name}
                    onChange={(e) => setEditedProfile({ ...editedProfile, name: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block mb-1 text-sm font-medium text-slate-600">Email</label>
                  <input
                    type="email"
                    value={editedProfile.email}
                    onChange={(e) => setEditedProfile({ ...editedProfile, email: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Save Button for Edit Mode (Mobile/Additional) */}
      {isEditing && (
        <div className="mt-6 lg:hidden">
          <button
            onClick={handleSave}
            className="w-full py-3 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700"
          >
            Save Profile
          </button>
        </div>
      )}
    </div>
  );
};

export default Profile;