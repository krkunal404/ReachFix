import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  MessageCircle,
  Upload,
  Sparkles,
  Send,
  BarChart2,
  RotateCcw,
  FileWarning,
  ArrowRight,
  ShieldCheck,
  Zap,
} from "lucide-react";
import EnvSetupModal from "../components/EnvSetupModal";

const FEATURES = [
  {
    icon: Upload,
    title: "Upload & clean contacts",
    description: "Drop in a CSV and ReachFix validates phone numbers and flags duplicates automatically.",
  },
  {
    icon: Sparkles,
    title: "AI message drafting",
    description: "Describe what you want to say and let AI write a WhatsApp-ready message in seconds.",
  },
  {
    icon: Send,
    title: "Personalized sending",
    description: "Preview each message with {{name}}, {{event}}, {{city}} filled in before you send.",
  },
  {
    icon: BarChart2,
    title: "Live campaign results",
    description: "Track sent, failed, and success rate as your campaign runs.",
  },
  {
    icon: RotateCcw,
    title: "Retry failed sends",
    description: "Resend to contacts who failed the first time, without re-uploading anything.",
  },
  {
    icon: FileWarning,
    title: "Failure reports",
    description: "Export a CSV of invalid, duplicate, and failed contacts for cleanup.",
  },
];

const STEPS = [
  { title: "Upload Contacts", description: "Add your CSV, ReachFix checks it for you." },
  { title: "Compose Message", description: "Write or generate your message template." },
  { title: "Preview & Send", description: "Check it looks right, then launch the campaign." },
  { title: "Track Results", description: "Watch it send and retry anything that fails." },
];

export default function HomePage() {
  const [showSetup, setShowSetup] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="flex items-center justify-between border-b border-gray-200 bg-white px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white">
            <MessageCircle size={20} />
          </div>
          <div className="text-left">
            <div className="text-lg font-semibold leading-tight text-gray-900">ReachFix</div>
            <div className="hidden text-xs text-gray-500 leading-tight sm:block">
              Smart WhatsApp Outreach Cleaner
            </div>
          </div>
        </div>

        <button
          onClick={() => setShowSetup(true)}
          className="rounded-xl bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
        >
          Get Started
        </button>
      </header>

      <main>
        <section className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-medium text-gray-600">
            <Zap size={13} className="text-brand-600" />
            Cleaner contacts, smarter outreach
          </span>

          <h1 className="mt-5 text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
            Send WhatsApp campaigns that actually reach people
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-gray-500">
            ReachFix validates and de-duplicates your contact list, helps you write a message with
            AI, and sends a personalized WhatsApp campaign — with results tracked from start to
            finish.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              onClick={() => setShowSetup(true)}
              className="flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-medium text-white hover:bg-brand-700"
            >
              Start
              <ArrowRight size={16} />
            </button>
            <div className="flex items-center gap-1.5 text-xs text-gray-500">
              <ShieldCheck size={14} className="text-brand-600" />
              Requires a WhatsApp Business API key to send
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 pb-16 sm:px-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, description }) => (
              <div key={title} className="rounded-2xl border border-gray-200 bg-white p-5 text-left">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                  <Icon size={18} />
                </span>
                <h3 className="mt-3 text-sm font-semibold text-gray-900">{title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-gray-500">{description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-gray-200 bg-white">
          <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
            <h2 className="text-center text-xl font-semibold text-gray-900">How it works</h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map(({ title, description }, index) => (
                <div key={title} className="text-left">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-sm font-semibold text-white">
                    {index + 1}
                  </div>
                  <h3 className="mt-3 text-sm font-semibold text-gray-900">{title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-gray-500">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
          <h2 className="text-xl font-semibold text-gray-900">Ready to clean up your outreach?</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-gray-500">
            You'll need a WhatsApp Business API key to send messages — we'll walk you through where
            to put it.
          </p>
          <button
            onClick={() => setShowSetup(true)}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-medium text-white hover:bg-brand-700"
          >
            Start
            <ArrowRight size={16} />
          </button>
        </section>
      </main>

      <footer className="border-t border-gray-200 py-6 text-center text-xs text-gray-400">
        ReachFix — Smart WhatsApp Outreach Cleaner
      </footer>

      {showSetup && (
        <EnvSetupModal
          onClose={() => setShowSetup(false)}
          onContinue={() => navigate("/dashboard")}
        />
      )}
    </div>
  );
}
