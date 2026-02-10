import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CollaboX from './components/CollaboX.jsx';
import Register from './components/Register.jsx';
import SignIn from './components/SignIn.jsx';
import About from './components/About.jsx';
import Dashboard from './components/Dashboard.jsx';
import DashboardEmployee from './components/DashboardEmployee.jsx';
import EmployeeProfile from './components/EmployeeProfile.jsx';
import LearningResources from './components/LearningResources.jsx';
import MyTeams from './components/MyTeams.jsx';
import ProjectBoard from './components/ProjectBoard.jsx';
import MyAchievements from './components/MyAchievements.jsx';
import TaskMatchInsight from './components/TaskMatchInsight.jsx';
import TeamFormation from './components/TeamFormation.jsx';
import Teams from './components/Teams.jsx';
import Employees from './components/Employees.jsx';
import AddEmployee from './components/AddEmployee.jsx';
import Status from './components/Status.jsx';
import Applications from './components/Applications.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<CollaboX />} />
        <Route path="/register" element={<Register />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/about" element={<About />} />
        <Route path="/features" element={<About />} />
        <Route path="/contact" element={<About />} />
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/dashboard-employee" 
          element={
            <ProtectedRoute>
              <DashboardEmployee />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/employee-profile" 
          element={
            <ProtectedRoute>
              <EmployeeProfile />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/learning-resources" 
          element={
            <ProtectedRoute>
              <LearningResources />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/my-teams" 
          element={
            <ProtectedRoute>
              <MyTeams />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/project-board/:teamId" 
          element={
            <ProtectedRoute>
              <ProjectBoard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/my-achievements" 
          element={
            <ProtectedRoute>
              <MyAchievements />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/task-match/:taskId" 
          element={
            <ProtectedRoute>
              <TaskMatchInsight />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/team-formation" 
          element={
            <ProtectedRoute>
              <TeamFormation />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/teams" 
          element={
            <ProtectedRoute>
              <Teams />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/employees" 
          element={
            <ProtectedRoute>
              <Employees />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/applications" 
          element={
            <ProtectedRoute>
              <Applications />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/add-employee" 
          element={
            <ProtectedRoute>
              <AddEmployee />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/status" 
          element={
            <ProtectedRoute>
              <Status />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </Router>
  );
}

export default App;
