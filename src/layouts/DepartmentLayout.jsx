import { Outlet } from "react-router-dom";
import DepartmentSidebar from "../components/department/DepartmentSidebar";
import DepartmentHeader from "../components/department/DepartmentHeader";

export default function DepartmentLayout() {
  return (
    <div className="flex h-screen bg-bhusetu-bg text-bhusetu-navy-900 font-sans overflow-hidden">
      <DepartmentSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <DepartmentHeader />
        <main className="flex-1 overflow-y-auto bg-bhusetu-bg">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
