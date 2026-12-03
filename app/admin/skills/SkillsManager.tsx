
"use client";

import { useEffect, useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import {
  Plus,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  X,
  Save,
  RefreshCw,
} from "lucide-react";

type Skill = {
  id: string;
  name: string;
  category: string;
  sort_order: number | null;
  is_visible: boolean | null;
  created_at: string | null;
};

const categories = [
  "Programming Languages",
  "Frontend Development",
  "Backend Development",
  "Databases",
  "AI & Machine Learning",
  "Core Computer Science",
  "Tools & Platforms",
  "Languages & Communication",
];

export default function SkillsManager() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [name, setName] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const [sortOrder, setSortOrder] = useState("0");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadSkills() {
    setLoading(true);
    setError("");

    const supabase = createClient();

    const { data, error } = await supabase
      .from("skills")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error) {
      setError(error.message);
    } else {
      setSkills((data ?? []) as Skill[]);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadSkills();
  }, []);

  function resetForm() {
    setName("");
    setCategory(categories[0]);
    setSortOrder("0");
    setEditingId(null);
    setMessage("");
    setError("");
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim() || !category.trim()) {
      setError("Please enter a skill name and category.");
      return;
    }

    setSaving(true);
    setError("");
    setMessage("");

    const supabase = createClient();

    const skillData = {
      name: name.trim(),
      category,
      sort_order: Number(sortOrder) || 0,
      is_visible: true,
    };

    const result = editingId
      ? await supabase
          .from("skills")
          .update(skillData)
          .eq("id", editingId)
      : await supabase.from("skills").insert({
          id: crypto.randomUUID(),
          ...skillData,
          created_at: new Date().toISOString(),
        });

    if (result.error) {
      setError(result.error.message);
    } else {
      setMessage(editingId ? "Skill updated successfully." : "Skill added successfully.");
      resetForm();
      await loadSkills();
    }

    setSaving(false);
  }

  function handleEdit(skill: Skill) {
    setEditingId(skill.id);
    setName(skill.name);
    setCategory(skill.category);
    setSortOrder(String(skill.sort_order ?? 0));
    setError("");
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(id: string) {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this skill?"
    );

    if (!confirmed) return;

    const supabase = createClient();

    const { error } = await supabase
      .from("skills")
      .delete()
      .eq("id", id);

    if (error) {
      setError(error.message);
    } else {
      setMessage("Skill deleted successfully.");
      await loadSkills();
    }
  }

  async function toggleVisibility(skill: Skill) {
    const supabase = createClient();

    const { error } = await supabase
      .from("skills")
      .update({ is_visible: !(skill.is_visible ?? false) })
      .eq("id", skill.id);

    if (error) {
      setError(error.message);
    } else {
      setMessage("Skill visibility updated.");
      await loadSkills();
    }
  }

  return (
    <div className="skills-manager">
      <section className="skills-form-card">
        <div className="skills-card-heading">
          <div>
            <h2>{editingId ? "Edit Skill" : "Add New Skill"}</h2>
            <p>Enter the details of your skill below.</p>
          </div>
          {editingId && (
            <button className="skills-cancel" onClick={resetForm} type="button">
              <X size={17} /> Cancel
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit}>
          <div className="skills-form-grid">
            <div className="skills-field">
              <label htmlFor="skill-name">Skill Name</label>
              <input
                id="skill-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. JavaScript"
                required
              />
            </div>

            <div className="skills-field">
              <label htmlFor="skill-category">Category</label>
              <select
                id="skill-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="skills-field">
              <label htmlFor="skill-order">Display Order</label>
              <input
                id="skill-order"
                type="number"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                min="0"
              />
            </div>
          </div>

          {error && <p className="skills-error">{error}</p>}
          {message && <p className="skills-success">{message}</p>}

          <button className="skills-submit" type="submit" disabled={saving}>
            {saving ? (
              "Saving..."
            ) : editingId ? (
              <>
                <Save size={17} /> Update Skill
              </>
            ) : (
              <>
                <Plus size={18} /> Add Skill
              </>
            )}
          </button>
        </form>
      </section>

      <section className="skills-list-card">
        <div className="skills-card-heading">
          <div>
            <h2>Your Skills</h2>
            <p>{skills.length} skills in your database</p>
          </div>

          <button
            className="skills-refresh"
            onClick={loadSkills}
            type="button"
            title="Refresh skills"
          >
            <RefreshCw size={17} />
          </button>
        </div>

        {loading ? (
          <p className="skills-empty">Loading skills...</p>
        ) : skills.length === 0 ? (
          <p className="skills-empty">
            No skills added yet. Add your first skill above.
          </p>
        ) : (
          <div className="skills-table-wrap">
            <table className="skills-table">
              <thead>
                <tr>
                  <th>Skill</th>
                  <th>Category</th>
                  <th>Order</th>
                  <th>Visibility</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {skills.map((skill) => (
                  <tr key={skill.id}>
                    <td className="skills-name-cell">{skill.name}</td>
                    <td>{skill.category}</td>
                    <td>{skill.sort_order ?? 0}</td>
                    <td>
                      <span
                        className={
                          skill.is_visible
                            ? "skills-visible"
                            : "skills-hidden"
                        }
                      >
                        {skill.is_visible ? "Visible" : "Hidden"}
                      </span>
                    </td>
                    <td>
                      <div className="skills-actions">
                        <button
                          type="button"
                          onClick={() => handleEdit(skill)}
                          title="Edit skill"
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          type="button"
                          onClick={() => toggleVisibility(skill)}
                          title="Toggle visibility"
                        >
                          {skill.is_visible ? (
                            <EyeOff size={16} />
                          ) : (
                            <Eye size={16} />
                          )}
                        </button>

                        <button
                          type="button"
                          className="skills-delete"
                          onClick={() => handleDelete(skill.id)}
                          title="Delete skill"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
