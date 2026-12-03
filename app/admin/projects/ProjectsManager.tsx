
"use client";

import { useEffect, useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import {
  Plus,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  Star,
  Save,
  X,
  RefreshCw,
} from "lucide-react";

type Project = {
  id: string;
  title: string;
  subtitle: string | null;
  description: string | null;
  highlights: string[] | null;
  technologies: string[] | null;
  github_url: string | null;
  live_url: string | null;
  image_url: string | null;
  is_featured: boolean | null;
  is_visible: boolean | null;
  sort_order: number | null;
  created_at: string | null;
  updated_at: string | null;
};

const emptyForm = {
  title: "",
  subtitle: "",
  description: "",
  highlights: "",
  technologies: "",
  github_url: "",
  live_url: "",
  image_url: "",
  sort_order: "0",
  is_featured: false,
  is_visible: true,
};

function toArray(value: string) {
  return value
    .split(/\n|,/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export default function ProjectsManager() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadProjects() {
    setLoading(true);
    setError("");

    const supabase = createClient();

    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error) {
      setError(error.message);
    } else {
      setProjects((data ?? []) as Project[]);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadProjects();
  }, []);

  function updateField(
    field: keyof typeof emptyForm,
    value: string | boolean
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
    setMessage("");
    setError("");
  }

  function editProject(project: Project) {
    setEditingId(project.id);

    setForm({
      title: project.title ?? "",
      subtitle: project.subtitle ?? "",
      description: project.description ?? "",
      highlights: (project.highlights ?? []).join("\n"),
      technologies: (project.technologies ?? []).join(", "),
      github_url: project.github_url ?? "",
      live_url: project.live_url ?? "",
      image_url: project.image_url ?? "",
      sort_order: String(project.sort_order ?? 0),
      is_featured: project.is_featured ?? false,
      is_visible: project.is_visible ?? true,
    });

    setMessage("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!form.title.trim()) {
      setError("Project title is required.");
      return;
    }

    setSaving(true);
    setError("");
    setMessage("");

    const supabase = createClient();

    const projectData = {
      title: form.title.trim(),
      subtitle: form.subtitle.trim() || null,
      description: form.description.trim() || null,
      highlights: toArray(form.highlights),
      technologies: toArray(form.technologies),
      github_url: form.github_url.trim() || null,
      live_url: form.live_url.trim() || null,
      image_url: form.image_url.trim() || null,
      sort_order: Number(form.sort_order) || 0,
      is_featured: form.is_featured,
      is_visible: form.is_visible,
      updated_at: new Date().toISOString(),
    };

    const result = editingId
      ? await supabase
          .from("projects")
          .update(projectData)
          .eq("id", editingId)
      : await supabase
          .from("projects")
          .insert(projectData);

    if (result.error) {
      setError(result.error.message);
    } else {
      setMessage(
        editingId
          ? "Project updated successfully."
          : "Project added successfully."
      );

      resetForm();
      await loadProjects();
    }

    setSaving(false);
  }

  async function deleteProject(id: string) {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this project?"
    );

    if (!confirmed) return;

    const supabase = createClient();

    const { error } = await supabase
      .from("projects")
      .delete()
      .eq("id", id);

    if (error) {
      setError(error.message);
    } else {
      setMessage("Project deleted successfully.");
      await loadProjects();
    }
  }

  async function toggleProject(
    project: Project,
    field: "is_visible" | "is_featured"
  ) {
    const supabase = createClient();

    const { error } = await supabase
      .from("projects")
      .update({
        [field]: !(project[field] ?? false),
        updated_at: new Date().toISOString(),
      })
      .eq("id", project.id);

    if (error) {
      setError(error.message);
    } else {
      setMessage(
        field === "is_visible"
          ? "Project visibility updated."
          : "Featured setting updated."
      );
      await loadProjects();
    }
  }

  return (
    <div className="projects-manager">
      <section className="projects-form-card">
        <div className="projects-card-heading">
          <div>
            <h2>{editingId ? "Edit Project" : "Add New Project"}</h2>
            <p>Enter your project information.</p>
          </div>

          {editingId && (
            <button
              className="projects-cancel"
              type="button"
              onClick={resetForm}
            >
              <X size={17} /> Cancel
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit}>
          <div className="projects-form-grid">
            <div className="projects-field">
              <label htmlFor="project-title">Project Title *</label>
              <input
                id="project-title"
                value={form.title}
                onChange={(e) => updateField("title", e.target.value)}
                placeholder="e.g. SoundHive"
                required
              />
            </div>

            <div className="projects-field">
              <label htmlFor="project-subtitle">Subtitle</label>
              <input
                id="project-subtitle"
                value={form.subtitle}
                onChange={(e) => updateField("subtitle", e.target.value)}
                placeholder="AI-Based Music Recommendation"
              />
            </div>

            <div className="projects-field projects-full-width">
              <label htmlFor="project-description">Description</label>
              <textarea
                id="project-description"
                rows={4}
                value={form.description}
                onChange={(e) => updateField("description", e.target.value)}
                placeholder="Describe what your project does..."
              />
            </div>

            <div className="projects-field">
              <label htmlFor="project-highlights">
                Highlights (one per line)
              </label>
              <textarea
                id="project-highlights"
                rows={4}
                value={form.highlights}
                onChange={(e) => updateField("highlights", e.target.value)}
                placeholder={"Facial emotion detection\nPersonalized recommendations"}
              />
            </div>

            <div className="projects-field">
              <label htmlFor="project-technologies">
                Technologies (comma separated)
              </label>
              <textarea
                id="project-technologies"
                rows={4}
                value={form.technologies}
                onChange={(e) => updateField("technologies", e.target.value)}
                placeholder="React.js, Flask, MongoDB, TensorFlow"
              />
            </div>

            <div className="projects-field">
              <label htmlFor="project-github">GitHub URL</label>
              <input
                id="project-github"
                type="url"
                value={form.github_url}
                onChange={(e) => updateField("github_url", e.target.value)}
                placeholder="https://github.com/..."
              />
            </div>

            <div className="projects-field">
              <label htmlFor="project-live">Live Demo URL</label>
              <input
                id="project-live"
                type="url"
                value={form.live_url}
                onChange={(e) => updateField("live_url", e.target.value)}
                placeholder="https://..."
              />
            </div>

            <div className="projects-field">
              <label htmlFor="project-image">Project Image URL</label>
              <input
                id="project-image"
                type="url"
                value={form.image_url}
                onChange={(e) => updateField("image_url", e.target.value)}
                placeholder="https://..."
              />
            </div>

            <div className="projects-field">
              <label htmlFor="project-order">Display Order</label>
              <input
                id="project-order"
                type="number"
                min="0"
                value={form.sort_order}
                onChange={(e) => updateField("sort_order", e.target.value)}
              />
            </div>
          </div>

          <div className="projects-checkboxes">
            <label>
              <input
                type="checkbox"
                checked={form.is_featured}
                onChange={(e) =>
                  updateField("is_featured", e.target.checked)
                }
              />
              Featured project
            </label>

            <label>
              <input
                type="checkbox"
                checked={form.is_visible}
                onChange={(e) =>
                  updateField("is_visible", e.target.checked)
                }
              />
              Visible on portfolio
            </label>
          </div>

          {error && <p className="projects-error">{error}</p>}
          {message && <p className="projects-success">{message}</p>}

          <button
            type="submit"
            className="projects-submit"
            disabled={saving}
          >
            {saving ? (
              "Saving..."
            ) : editingId ? (
              <>
                <Save size={17} /> Update Project
              </>
            ) : (
              <>
                <Plus size={18} /> Add Project
              </>
            )}
          </button>
        </form>
      </section>

      <section className="projects-list-card">
        <div className="projects-card-heading">
          <div>
            <h2>Your Projects</h2>
            <p>{projects.length} projects in your database</p>
          </div>

          <button
            className="projects-refresh"
            type="button"
            onClick={loadProjects}
            title="Refresh projects"
          >
            <RefreshCw size={17} />
          </button>
        </div>

        {loading ? (
          <p className="projects-empty">Loading projects...</p>
        ) : projects.length === 0 ? (
          <p className="projects-empty">
            No projects added yet. Add your first project above.
          </p>
        ) : (
          <div className="projects-table-wrap">
            <table className="projects-table">
              <thead>
                <tr>
                  <th>Project</th>
                  <th>Technologies</th>
                  <th>Featured</th>
                  <th>Visibility</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {projects.map((project) => (
                  <tr key={project.id}>
                    <td className="projects-name-cell">
                      {project.title}
                      {project.subtitle && (
                        <small>{project.subtitle}</small>
                      )}
                    </td>

                    <td>
                      {(project.technologies ?? []).slice(0, 3).join(", ") ||
                        "—"}
                    </td>

                    <td>
                      {project.is_featured ? "Yes" : "No"}
                    </td>

                    <td>
                      <span
                        className={
                          project.is_visible
                            ? "projects-visible"
                            : "projects-hidden"
                        }
                      >
                        {project.is_visible ? "Visible" : "Hidden"}
                      </span>
                    </td>

                    <td>
                      <div className="projects-actions">
                        <button
                          type="button"
                          title="Edit project"
                          onClick={() => editProject(project)}
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          type="button"
                          title="Toggle visibility"
                          onClick={() =>
                            toggleProject(project, "is_visible")
                          }
                        >
                          {project.is_visible ? (
                            <EyeOff size={16} />
                          ) : (
                            <Eye size={16} />
                          )}
                        </button>

                        <button
                          type="button"
                          title="Toggle featured"
                          onClick={() =>
                            toggleProject(project, "is_featured")
                          }
                        >
                          <Star size={16} />
                        </button>

                        <button
                          type="button"
                          title="Delete project"
                          className="projects-delete"
                          onClick={() => deleteProject(project.id)}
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
