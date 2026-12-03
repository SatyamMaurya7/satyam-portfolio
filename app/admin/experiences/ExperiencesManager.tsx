
"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Plus, Pencil, Trash2, X, Save, BriefcaseBusiness } from "lucide-react";

type Experience = {
  id: string;
  role: string;
  organization: string;
  start_date: string;
  end_date: string | null;
  description: string;
  technologies: string[];
  is_current: boolean;
  is_visible: boolean;
  sort_order: number;
};

const emptyExperience = {
  role: "",
  organization: "",
  start_date: "",
  end_date: "",
  description: "",
  technologies: "",
  is_current: false,
  is_visible: true,
  sort_order: 0,
};

export default function ExperiencesManager() {
  const supabase = createClient();

  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [form, setForm] = useState(emptyExperience);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const fetchExperiences = async () => {
    const { data, error } = await supabase
      .from("experiences")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error) {
      setMessage(error.message);
    } else {
      setExperiences((data ?? []) as Experience[]);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchExperiences();
  }, []);

  const updateField = (
    field: keyof typeof emptyExperience,
    value: string | boolean
  ) => {
    setForm((previous) => ({ ...previous, [field]: value }));
  };

  const resetForm = () => {
    setForm(emptyExperience);
    setEditingId(null);
  };

  const handleEdit = (experience: Experience) => {
    setEditingId(experience.id);

    setForm({
      role: experience.role,
      organization: experience.organization,
      start_date: experience.start_date,
      end_date: experience.end_date ?? "",
      description: experience.description,
      technologies: (experience.technologies ?? []).join(", "),
      is_current: experience.is_current,
      is_visible: experience.is_visible,
      sort_order: experience.sort_order,
    });
  };

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("FORM DATA:", JSON.stringify(form, null, 2));
    console.log("EDITING ID:", editingId);
    console.log("Update button clicked");
    setSaving(true);
    setMessage("");

    const payload = {
      role: form.role.trim(),
      organization: form.organization.trim(),
      start_date: form.start_date,
      end_date: form.is_current ? null : form.end_date || null,
      description: form.description.trim(),
      technologies: form.technologies
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      is_current: form.is_current,
      is_visible: form.is_visible,
      sort_order: Number(form.sort_order),
    };

    let error: { message: string } | null = null;
    let savedRecord: { id: string } | null = null;

    if (editingId) {
      const { data, error: updateError } = await supabase
        .from("experiences")
        .update(payload)
        .eq("id", editingId)
        .select("id")
        .maybeSingle();

      error = updateError;
      savedRecord = data;
    } else {
      const { data, error: insertError } = await supabase
        .from("experiences")
        .insert(payload)
        .select("id")
        .single();

      error = insertError;
      savedRecord = data;
    }

    console.log(
      "SUPABASE RESULT:",
      JSON.stringify({ error, savedRecord }, null, 2)
    );

    if (error) {
      setMessage("Database error: " + error.message);
    } else if (!savedRecord) {
      setMessage(
        "Update failed: No matching experience was updated. Check the record ID and Supabase permissions."
      );
    } else {
      setMessage(
        editingId
          ? "Experience updated successfully!"
          : "Experience added successfully!"
      );
      resetForm();
      await fetchExperiences();
    }

    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this experience?")) {
      return;
    }

    const { error } = await supabase.from("experiences").delete().eq("id", id);

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Experience deleted!");
      await fetchExperiences();
    }
  };

  return (
    <main className="admin-content">
      <div className="admin-page-heading">
        <div>
          <h1>Manage Experience</h1>
          <p>Add, edit, organize and control your work experience.</p>
        </div>
      </div>

      {message && <p>{message}</p>}

      <form onSubmit={handleSave} className="admin-form">
        <h2>{editingId ? "Edit Experience" : "Add New Experience"}</h2>

        <label>Role / Job Title</label>
        <input
          required
          value={form.role}
          onChange={(e) => updateField("role", e.target.value)}
          placeholder="Machine Translation Research Intern"
        />

        <label>Organization</label>
        <input
          required
          value={form.organization}
          onChange={(e) => updateField("organization", e.target.value)}
          placeholder="SRM University-AP"
        />

        <label>Start Date</label>
        <input
          required
          type="date"
          value={form.start_date}
          onChange={(e) => updateField("start_date", e.target.value)}
        />

        <label>End Date</label>
        <input
          type="date"
          value={form.end_date}
          disabled={form.is_current}
          onChange={(e) => updateField("end_date", e.target.value)}
        />

        <label>Description</label>
        <textarea
          required
          rows={5}
          value={form.description}
          onChange={(e) => updateField("description", e.target.value)}
          placeholder="Describe your responsibilities and achievements..."
        />

        <label>Technologies (comma separated)</label>
        <input
          value={form.technologies}
          onChange={(e) => updateField("technologies", e.target.value)}
          placeholder="Python, TensorFlow, NLP"
        />

        <label>Display Order</label>
        <input
          type="number"
          value={form.sort_order}
          onChange={(e) => updateField("sort_order", e.target.value)}
        />

        <label>
          <input
            type="checkbox"
            checked={form.is_current}
            onChange={(e) => updateField("is_current", e.target.checked)}
          />
          Currently working here
        </label>

        <label>
          <input
            type="checkbox"
            checked={form.is_visible}
            onChange={(e) => updateField("is_visible", e.target.checked)}
          />
          Visible on portfolio
        </label>

        <button type="submit" disabled={saving}>
          <Save size={16} />
          {saving ? "Saving..." : editingId ? "Update Experience" : "Add Experience"}
        </button>

        {editingId && (
          <button type="button" onClick={resetForm}>
            <X size={16} /> Cancel
          </button>
        )}
      </form>

      <section>
        <h2>Existing Experiences</h2>

        {loading ? (
          <p>Loading experiences...</p>
        ) : experiences.length === 0 ? (
          <p>No experiences found.</p>
        ) : (
          experiences.map((experience) => (
            <article key={experience.id} className="admin-card">
              <div>
                <h3>{experience.role}</h3>
                <p>{experience.organization}</p>
                <p>
                  {experience.start_date} –{" "}
                  {experience.is_current
                    ? "Present"
                    : experience.end_date || "Not specified"}
                </p>
                <p>{experience.description}</p>
                <p>{(experience.technologies ?? []).join(", ")}</p>
                <p>
                  {experience.is_visible ? "Visible" : "Hidden"} · Order:{" "}
                  {experience.sort_order}
                </p>
              </div>

              <button type="button" onClick={() => handleEdit(experience)}>
                <Pencil size={16} /> Edit
              </button>

              <button
                type="button"
                onClick={() => handleDelete(experience.id)}
              >
                <Trash2 size={16} /> Delete
              </button>
            </article>
          ))
        )}
      </section>
    </main>
  );
}
