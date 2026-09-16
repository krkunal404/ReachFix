import { Link } from "react-router-dom";
import { MessageCircle, HelpCircle, Menu, Cloud } from "lucide-react";

export default function Header({ onMenuClick }) {
  return (
    <header className="flex items-center justify-between border-b border-gray-200 bg-white px-4 py-3 sm:px-6">
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          onClick={onMenuClick}
          className="mr-1 rounded-lg p-1.5 text-gray-500 hover:bg-gray-50 lg:hidden"
          aria-label="Toggle navigation"
        >
          <Menu size={20} />
        </button>
        <Link to="/" className="flex items-center gap-2 sm:gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white">
            <MessageCircle size={20} />
          </div>
          <div className="text-left">
            <div className="text-lg font-semibold leading-tight text-gray-900">ReachFix</div>
            <div className="hidden text-xs text-gray-500 leading-tight sm:block">
              Smart WhatsApp Outreach Cleaner
            </div>
          </div>
        </Link>
      </div>

      <div className="hidden items-center gap-2 rounded-xl border border-gray-200 px-4 py-2 text-sm text-gray-600 md:flex">
        <Cloud size={16} className="text-brand-600" />
        Sending via WhatsApp API
      </div>

      <button className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700">
        <HelpCircle size={18} />
        <span className="hidden sm:inline">Help</span>
      </button>
    </header>
  );
}
