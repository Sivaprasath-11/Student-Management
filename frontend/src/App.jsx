import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import DashboardPage from "./pages/DashboardPage";
import AddStudentPage from "./pages/AddStudentPage";
import ViewStudentsPage from "./pages/ViewStudentsPage";
import StudentDetailsPage from "./pages/StudentDetailsPage";
import EditStudentPage from "./pages/EditStudentPage";
import DeleteStudentPage from "./pages/DeleteStudentPage";
import SearchStudentsPage from "./pages/SearchStudentsPage";
import CoursesPage from "./pages/CoursesPage";
import DeleteCoursePage from "./pages/DeleteCoursePage";
import AttendancePage from "./pages/AttendancePage";
import EditAttendancePage from "./pages/EditAttendancePage";
import DeleteAttendancePage from "./pages/DeleteAttendancePage";
import MarksPage from "./pages/MarksPage";
import EditMarkPage from "./pages/EditMarkPage";
import DeleteMarkPage from "./pages/DeleteMarkPage";
import ProfilePage from "./pages/ProfilePage";
import SettingsPage from "./pages/SettingsPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/add-student" element={<AddStudentPage />} />
        <Route path="/students" element={<ViewStudentsPage />} />
        <Route path="/students/:id" element={<StudentDetailsPage />} />
        <Route path="/students/:id/edit" element={<EditStudentPage />} />
        <Route path="/students/:id/delete" element={<DeleteStudentPage />} />
        <Route path="/search" element={<SearchStudentsPage />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/courses/:id/delete" element={<DeleteCoursePage />} />
        <Route path="/attendance" element={<AttendancePage />} />
        <Route path="/attendance/:id/edit" element={<EditAttendancePage />} />
        <Route path="/attendance/:id/delete" element={<DeleteAttendancePage />} />
        <Route path="/marks" element={<MarksPage />} />
        <Route path="/marks/:id/edit" element={<EditMarkPage />} />
        <Route path="/marks/:id/delete" element={<DeleteMarkPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
