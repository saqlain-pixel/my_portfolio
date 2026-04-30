"use client";

import { FormEvent, useEffect, useState } from "react";

type AboutData = {
  company_name: string;
  description: string;
  mission: string;
  vision: string;
  image_url: string;
  updated_at?: string | null;
};

const emptyForm: AboutData = {
  company_name: "",
  description: "",
  mission: "",
  vision: "",
  image_url: "",
};

export default function AdminAboutPage() {
  const [form, setForm] = useState<AboutData>(emptyForm);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<string>("");

  useEffect(() => {
    const loadAbout = async () => {
      try {
        setIsLoading(true);
        const response = await fetch("/api/about");
        const data = await response.json();
        setForm({
          company_name: data.company_name || "",
          description: data.description || "",
          mission: data.mission || "",
          vision: data.vision || "",
          image_url: data.image_url || "",
          updated_at: data.updated_at,
        });
      } finally {
        setIsLoading(false);
      }
    };

    loadAbout();
  }, []);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setMessage("");
    setIsSaving(true);

    try {
      const response = await fetch("/api/about", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to update About page");
      }

      setForm((current) => ({ ...current, updated_at: data.updated_at }));
      setMessage("About page updated successfully.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unexpected error");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <main className="min-h-screen bg-black px-4 py-10 text-white">
      <div className="mx-auto w-full max-w-3xl rounded-2xl border border-neutral-800 bg-neutral-900/70 p-6 shadow-xl md:p-8">
        <h1 className="mb-2 text-3xl font-bold text-blue-400">About Page CMS</h1>
        <p className="mb-6 text-neutral-300">Update About page content from this admin panel.</p>

        {isLoading ? (
          <div className="rounded-lg border border-neutral-700 bg-neutral-800/50 p-4 text-neutral-300">Loading current About data...</div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {[
              ["company_name", "Company Name"],
              ["description", "Description"],
              ["mission", "Mission"],
              ["vision", "Vision"],
              ["image_url", "Image URL"],
            ].map(([field, label]) => (
              <label key={field} className="block">
                <span className="mb-2 block text-sm font-semibold text-neutral-200">{label}</span>
                {field === "description" || field === "mission" || field === "vision" ? (
                  <textarea
                    required
                    rows={4}
                    value={form[field as keyof AboutData] as string}
                    onChange={(e) => setForm((prev) => ({ ...prev, [field]: e.target.value }))}
                    className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-2 text-white focus:border-blue-500 focus:outline-none"
                  />
                ) : (
                  <input
                    required
                    type="text"
                    value={form[field as keyof AboutData] as string}
                    onChange={(e) => setForm((prev) => ({ ...prev, [field]: e.target.value }))}
                    className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-2 text-white focus:border-blue-500 focus:outline-none"
                  />
                )}
              </label>
            ))}

            <button
              disabled={isSaving}
              type="submit"
              className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSaving ? "Saving..." : "Update"}
            </button>

            {message && (
              <p className="rounded-lg border border-blue-700/40 bg-blue-900/20 p-3 text-sm text-blue-200">{message}</p>
            )}

            {form.updated_at && (
              <p className="text-xs text-neutral-400">Last updated: {new Date(form.updated_at).toLocaleString()}</p>
            )}
          </form>
        )}
      </div>
    </main>
  );
}
