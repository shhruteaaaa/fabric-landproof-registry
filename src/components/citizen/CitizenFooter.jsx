import { useNavigate } from "react-router-dom";
import bhusetuMark from "../../assets/bhusetu-mark.png";

export default function CitizenFooter() {
  const navigate = useNavigate();

  const goHomeAnchor = (id) => {
    navigate(`/#${id}`);
  };

  const openNotifications = () => window.dispatchEvent(new CustomEvent("bhusetu:open-notifications"));

  return (
    <footer className="bg-bhusetu-navy-900 text-bhusetu-navy-200 mt-auto">
      <div className="max-w-6xl mx-auto px-8 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <img src={bhusetuMark} alt="BhuSetu" className="w-6 h-6 object-contain" />
            <span className="text-base font-bold text-white font-heading">BhuSetu</span>
          </div>
          <p className="text-sm text-bhusetu-navy-300 leading-relaxed">
            Digital Land Records &amp; Verification Portal
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wide mb-3">Citizen Services</h3>
          <ul className="space-y-2 text-sm text-bhusetu-navy-300">
            <li><button onClick={() => navigate("/citizen/records")} className="hover:text-white transition-colors">My Land Records</button></li>
            <li><button onClick={() => navigate("/citizen/records")} className="hover:text-white transition-colors">Download Documents</button></li>
            <li><button onClick={openNotifications} className="hover:text-white transition-colors">Notifications</button></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wide mb-3">Information</h3>
          <ul className="space-y-2 text-sm text-bhusetu-navy-300">
            <li><button onClick={() => goHomeAnchor("about")} className="hover:text-white transition-colors">About BhuSetu</button></li>
            <li><button onClick={() => goHomeAnchor("knowledge")} className="hover:text-white transition-colors">Knowledge Centre</button></li>
            <li><button onClick={() => goHomeAnchor("responsibilities")} className="hover:text-white transition-colors">Citizen Responsibilities</button></li>
            <li><button onClick={() => navigate("/citizen/help")} className="hover:text-white transition-colors">FAQ</button></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wide mb-3">Support</h3>
          <ul className="space-y-2 text-sm text-bhusetu-navy-300">
            <li><span className="cursor-default">Contact</span></li>
            <li><span className="cursor-default">Help Desk</span></li>
            <li><span className="cursor-default">Accessibility</span></li>
          </ul>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wide mb-3 mt-5">Legal</h3>
          <ul className="space-y-2 text-sm text-bhusetu-navy-300">
            <li><span className="cursor-default">Privacy Policy</span></li>
            <li><span className="cursor-default">Terms</span></li>
            <li><span className="cursor-default">Disclaimer</span></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-bhusetu-navy-800 px-6 py-4 text-center">
        <p className="text-xs text-bhusetu-navy-400">
          BhuSetu is a demonstration project and not an official government service.
        </p>
      </div>
    </footer>
  );
}
