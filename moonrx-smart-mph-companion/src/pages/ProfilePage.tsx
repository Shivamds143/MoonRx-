import { Database, Download, LogIn, ShieldCheck } from "lucide-react";
import GlassCard from "../components/GlassCard";
import { isSupabaseConfigured, supabase } from "../lib/supabase";

export default function ProfilePage() {
  async function signInWithGoogle() {
    await supabase?.auth.signInWithOAuth({ provider: "google" });
  }

  return (
    <div className="space-y-5">
      <div>
        <p className="eyebrow">Profile & Settings</p>
        <h1 className="page-title">Workspace admin</h1>
      </div>
      <section className="grid gap-4 lg:grid-cols-3">
        <GlassCard className="p-5">
          <ShieldCheck className="mb-4 size-7 text-moon-300 theme-light:text-moon-700" />
          <h2 className="section-title">Authentication</h2>
          <p className="mt-3 text-sm text-white/60 theme-light:text-slate-600">
            Supabase Auth supports Google and email login when environment keys are set.
          </p>
          <button className="primary-button mt-5 w-full" disabled={!isSupabaseConfigured()} onClick={signInWithGoogle}>
            <LogIn className="size-4" /> Google login
          </button>
        </GlassCard>
        <GlassCard className="p-5">
          <Download className="mb-4 size-7 text-sky-300" />
          <h2 className="section-title">Export data</h2>
          <p className="mt-3 text-sm text-white/60 theme-light:text-slate-600">Download study data for backup or migration.</p>
          <button className="secondary-button mt-5 w-full">Export JSON</button>
        </GlassCard>
        <GlassCard className="p-5">
          <Database className="mb-4 size-7 text-emerald-300" />
          <h2 className="section-title">Backup status</h2>
          <p className="mt-3 text-sm text-white/60 theme-light:text-slate-600">
            {isSupabaseConfigured() ? "Connected to Supabase." : "Add Supabase keys to enable cloud sync."}
          </p>
          <button className="secondary-button mt-5 w-full">Run backup</button>
        </GlassCard>
      </section>
    </div>
  );
}
