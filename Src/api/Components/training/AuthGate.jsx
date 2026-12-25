import { useState } from "react";

import { base44 } from "@/api/base44Client";
import { useToast } from "@/components/ui/use-toast";
import { LOGO_URL, NAME_REGEX } from "@/lib/trainingConfig";
import { getT } from "@/lib/i18n";

export default function AuthGate({ user, onProfileLoaded }) {
  const { toast } = useToast();

  const [name, setName] = useState(
    user?.full_name || user?.name || ""
  );

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const t = getT(user?.language || "en");

  const handleCreateProfile = async (event) => {
    event.preventDefault();
    setError("");

    const cleanName = name.trim().replace(/\s+/g, " ");

    if (!user?.id || !user?.email) {
      setError("Please sign in to your account before creating a profile.");
      return;
    }

    if (!NAME_REGEX.test(cleanName)) {
      setError(t("auth.name_error"));
      return;
    }

    setLoading(true);

    try {
      // First check whether this authenticated account already owns a profile.
      const existing = await base44.entities.Member.filter({
        created_by_id: user.id,
      });

      if (existing.length > 0) {
        const profile = existing[0];

        if (profile.account_active === false) {
          setError(t("auth.suspended"));
          setLoading(false);
          return;
        }

        onProfileLoaded(profile);
        return;
      }

      // A normal member profile is always created with no admin privileges.
      // Backend entity permissions must enforce this restriction too.
      const created = await base44.entities.Member.create({
        member_name: cleanName,
        email: user.email,
        admin_level: 0,
        is_super_admin: false,
        language: "en",
        theme: "dark",
        text_size: 5,
        account_active: true,
        welcome_seen: false,
      });

      if (!created?.id) {
        throw new Error("The profile could not be confirmed.");
      }

      toast({
        title: t("msg.profile_created"),
        description: "Your training profile is ready.",
      });

      onProfileLoaded(created);
    } catch (err) {
      console.error("Profile creation failed:", err);
      setError(
        "We could not create or load your profile. Please try again or contact an administrator."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ background: "var(--training-bg)" }}
    >
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div
          className="absolute -top-32 -left-32 w-[430px] h-[430px] rounded-full opacity-40 blur-[70px]"
          style={{ background: "#165d90" }}
        />

        <div
          className="absolute -bottom-40 -right-40 w-[460px] h-[460px] rounded-full opacity-40 blur-[70px]"
          style={{ background: "#744b94" }}
        />
      </div>

      <div className="glass-strong w-full max-w-md p-8 rounded-3xl animate-rise">
        <div className="text-center mb-8">
          <img
            src={LOGO_URL}
            alt="APOSENTO ALTO"
            className="w-28 h-28 mx-auto rounded-2xl object-cover mb-4 shadow-lg"
          />

          <h1
            className="heading-font text-3xl"
            style={{ color: "var(--training-ink)" }}
          >
            APOSENTO ALTO
          </h1>

          <p
            className="text-sm mt-1"
            style={{ color: "var(--training-muted)" }}
          >
            Chicago · Canva Training
          </p>
        </div>

        <div className="mb-6">
          <h2
            className="text-xl font-bold mb-2"
            style={{ color: "var(--training-ink)" }}
          >
            Complete your training profile
          </h2>

          <p
            className="text-sm"
            style={{ color: "var(--training-muted)" }}
          >
            Your account is signed in. Create your profile to access your
            training progress.
          </p>
        </div>

        {user?.email && (
          <div className="mb-5 p-3 rounded-xl glass-card text-sm">
            <span className="font-semibold">Signed in as:</span>
            <div className="break-all">{user.email}</div>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mb-4 p-3 rounded-lg text-sm"
            style={{
              background: "rgba(220,38,38,0.12)",
              color: "#ef4444",
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleCreateProfile} className="space-y-4">
          <div>
            <label
              htmlFor="member-name"
              className="block text-sm font-bold mb-2"
              style={{ color: "var(--training-ink)" }}
            >
              {t("auth.username")}
            </label>

            <input
              id="member-name"
              type="text"
              autoComplete="name"
              maxLength={80}
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Enter your name"
              required
              className="input-field w-full rounded-xl p-3 border bg-transparent"
            />
          </div>

          <button
            type="submit"
            disabled={loading || !user?.id || !user?.email}
            className="btn-primary w-full py-3 rounded-xl font-bold transition disabled:opacity-50"
            style={{
              background: "#2563eb",
              color: "#ffffff",
            }}
          >
            {loading ? "Creating profile..." : "Create training profile"}
          </button>
        </form>

        <p
          className="text-xs text-center mt-6"
          style={{ color: "var(--training-muted)" }}
        >
          Administrator permissions are assigned separately and cannot be
          obtained through profile registration.
        </p>
      </div>
    </div>
  );
}