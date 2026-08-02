import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Upload,
  PenSquare,
  Send,
  BarChart2,
  RotateCcw,
  FileWarning,
  Settings,
  Send as SendIcon,
  X,
} from "lucide-react";

const NAV_ITEMS = [
  { label: "Dashboard", icon: LayoutDashboard, to: "/" },
  { label: "Upload Contacts", icon: Upload, to: "/upload-contacts" },
  { label: "Compose Message", icon: PenSquare, to: "/compose-message" },
  { label: "Preview & Send", icon: Send, to: "/preview-send" },
  { label: "Results", icon: BarChart2, to: "/results" },
  { label: "Retry Failed", icon: RotateCcw, to: "/retry-failed" },
  { label: "Failure Report", icon: FileWarning, to: "/failure-report" },
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-30 bg-black/30 lg:hidden"
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 shrink-0 flex-col justify-between border-r border-gray-200 bg-white px-3 py-4 transition-transform duration-200 ease-in-out lg:static lg:z-auto lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          <button
            onClick={onClose}
            className="mb-2 flex items-center gap-2 self-end rounded-lg px-3 py-2 text-sm text-gray-500 hover:bg-gray-50 lg:hidden"
          >
            <X size={18} />
            Close
          </button>

          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map(({ label, icon: Icon, to }) => (
              <NavLink
                key={label}
                to={to}
                end={to === "/"}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-brand-50 text-brand-700"
                      : "text-gray-600 hover:bg-gray-50"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon size={18} className={isActive ? "text-brand-600" : "text-gray-400"} />
                    {label}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="mt-6 rounded-xl bg-brand-50 p-4">
          <p className="text-sm leading-snug text-gray-700">
            Send personalized WhatsApp messages smarter, cleaner and faster.
          </p>
          <div className="mt-4 flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-white">
            <SendIcon size={16} />
          </div>
        </div>

        <button className="mt-4 flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium text-gray-600 hover:bg-gray-50">
          <Settings size={18} className="text-gray-400" />
          Settings
        </button>
      </aside>
    </>
  );
}
