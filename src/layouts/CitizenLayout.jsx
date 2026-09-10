import { Outlet } from "react-router-dom";
import CitizenHeader from "../components/citizen/CitizenHeader";
import CitizenFooter from "../components/citizen/CitizenFooter";

export default function CitizenLayout() {
  return (
    <div className="flex flex-col min-h-screen bg-bhusetu-bg text-bhusetu-navy-900 font-sans">
      <CitizenHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <CitizenFooter />
    </div>
  );
}
