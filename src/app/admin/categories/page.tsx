"use client";

import React, { useEffect, useState } from "react";
import { getCategories, createCategory, updateCategory, deleteCategory } from "../actions";
import { Category } from "@/types/database";
import { Plus, Edit2, Trash2, Tag, Loader2, Search, X } from "lucide-react";

const inputStyle: React.CSSProperties = {
  height: "36px", width: "100%",
  border: "1px solid var(--adm-border)", borderRadius: "var(--adm-radius-input)",
  backgroundColor: "var(--adm-input)", color: "var(--adm-foreground)",
  padding: "0 12px", fontSize: "14px", outline: "none",
};

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (async () => { setLoading(true); setCategories(await getCategories()); setLoading(false); })();
  }, []);

  const loadData = async () => { setCategories(await getCategories()); };

  const handleOpenModal = (cat?: Category) => {
    if (cat) { setEditingCategory(cat); setName(cat.name); setSlug(cat.slug); }
    else { setEditingCategory(null); setName(""); setSlug(""); }
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault(); if (!name.trim()) return;
    setSaving(true);
    try {
      if (editingCategory) await updateCategory(editingCategory.id, name.trim(), slug.trim());
      else await createCategory(name.trim(), slug.trim());
      setModalOpen(false); await loadData();
    } catch (e: any) { alert(e.message); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id: string, catName: string) => {
    if (!confirm(`Eliminar "${catName}"?`)) return;
    try { await deleteCategory(id); await loadData(); }
    catch (e: any) { alert(e.message); }
  };

  const filtered = categories.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif", color: "var(--adm-foreground)" }}>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest mb-0.5" style={{ color: "var(--adm-muted-foreground)" }}>Gestion de Catalogo</p>
          <h1 className="text-2xl font-semibold" style={{ letterSpacing: "-0.01em" }}>Categorias</h1>
        </div>
        <button onClick={() => handleOpenModal()} className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium transition-opacity hover:opacity-90"
          style={{ backgroundColor: "var(--adm-primary)", color: "var(--adm-primary-foreground)", borderRadius: "var(--adm-radius-input)" }}>
          <Plus className="w-4 h-4" strokeWidth={2} aria-hidden />
          Nueva Categoria
        </button>
      </div>

      <div className="flex items-center justify-between gap-3 p-3 border mb-4" style={{ backgroundColor: "var(--adm-card)", borderColor: "var(--adm-border)", borderRadius: "var(--adm-radius-input)" }}>
        <div className="relative w-72">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" strokeWidth={1.75} style={{ color: "var(--adm-muted-foreground)" }} aria-hidden />
          <input type="text" placeholder="Buscar categoria..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} style={{ ...inputStyle, paddingLeft: "36px" }} />
        </div>
        <span className="text-xs" style={{ color: "var(--adm-muted-foreground)" }}>Total: {filtered.length}</span>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-16 border" style={{ backgroundColor: "var(--adm-card)", borderColor: "var(--adm-border)", borderRadius: "var(--adm-radius-card)" }}>
          <Loader2 className="w-6 h-6 animate-spin mb-3" strokeWidth={1.75} style={{ color: "var(--adm-primary)" }} />
          <p className="text-sm" style={{ color: "var(--adm-muted-foreground)" }}>Cargando...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 border" style={{ backgroundColor: "var(--adm-card)", borderColor: "var(--adm-border)", borderRadius: "var(--adm-radius-card)" }}>
          <Tag className="w-10 h-10 mb-3" strokeWidth={1.75} style={{ color: "var(--adm-muted-foreground)" }} aria-hidden />
          <p className="text-sm font-medium">Sin categorias</p>
          <p className="text-xs mt-1" style={{ color: "var(--adm-muted-foreground)" }}>Crea la primera categoria</p>
          <button onClick={() => handleOpenModal()} className="mt-4 inline-flex items-center gap-2 px-4 py-2 text-sm font-medium"
            style={{ backgroundColor: "var(--adm-primary)", color: "var(--adm-primary-foreground)", borderRadius: "var(--adm-radius-input)" }}>
            <Plus className="w-4 h-4" strokeWidth={2} aria-hidden /> Nueva Categoria
          </button>
        </div>
      ) : (
        <div className="border overflow-hidden" style={{ backgroundColor: "var(--adm-card)", borderColor: "var(--adm-border)", borderRadius: "var(--adm-radius-card)" }}>
          <table className="w-full" aria-label="Tabla de categorias">
            <caption className="sr-only">Lista de categorias del catalogo</caption>
            <thead>
              <tr className="text-xs uppercase tracking-wide font-medium border-b" style={{ backgroundColor: "oklch(0.965 0.005 250 / 0.4)", color: "var(--adm-muted-foreground)", borderColor: "var(--adm-border)" }}>
                <th className="text-left px-5 py-3 font-medium">Nombre</th>
                <th className="text-left px-5 py-3 font-medium">Slug URL</th>
                <th className="text-right px-5 py-3 font-medium">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(cat => (
                <tr key={cat.id} className="border-b last:border-b-0 transition-colors duration-150" style={{ borderColor: "var(--adm-border)" }}>
                  <td className="px-5 py-4 text-sm font-medium">{cat.name}</td>
                  <td className="px-5 py-4">
                    <span className="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium" style={{ backgroundColor: "var(--adm-muted)", color: "var(--adm-muted-foreground)" }}>
                      {cat.slug}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => handleOpenModal(cat)} title="Editar" aria-label="Editar categoria" className="p-2 rounded-md transition-colors duration-150" style={{ color: "var(--adm-muted-foreground)" }}>
                        <Edit2 className="w-4 h-4" strokeWidth={1.75} />
                      </button>
                      <button onClick={() => handleDelete(cat.id, cat.name)} title="Eliminar" aria-label="Eliminar categoria" className="p-2 rounded-md transition-colors duration-150" style={{ color: "var(--adm-muted-foreground)" }}>
                        <Trash2 className="w-4 h-4" strokeWidth={1.75} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="w-full max-w-md border overflow-hidden" style={{ backgroundColor: "var(--adm-card)", borderColor: "var(--adm-border)", borderRadius: "var(--adm-radius-card)", boxShadow: "0 8px 32px rgba(0,0,0,0.12)" }}>
            <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: "var(--adm-border)" }}>
              <h2 className="text-base font-semibold">{editingCategory ? "Editar Categoria" : "Nueva Categoria"}</h2>
              <button onClick={() => setModalOpen(false)} aria-label="Cerrar" className="p-2 rounded-md" style={{ color: "var(--adm-muted-foreground)" }}>
                <X className="w-4 h-4" strokeWidth={1.75} />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium">Nombre <span style={{ color: "var(--adm-destructive)" }}>*</span></label>
                <input type="text" required placeholder="Ej. Cortinas Roller" value={name} onChange={e => { setName(e.target.value); if (!editingCategory) setSlug(e.target.value.toLowerCase().replace(/\s+/g, "-")); }} style={inputStyle} />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium">Slug URL</label>
                <input type="text" placeholder="cortinas-roller" value={slug} onChange={e => setSlug(e.target.value)} style={{ ...inputStyle, fontFamily: "monospace" }} />
                <p className="text-xs" style={{ color: "var(--adm-muted-foreground)" }}>Se genera automaticamente desde el nombre</p>
              </div>
              <div className="flex items-center justify-end gap-3 pt-2 border-t" style={{ borderColor: "var(--adm-border)" }}>
                <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 text-sm font-medium border transition-colors duration-150" style={{ borderColor: "var(--adm-border)", borderRadius: "var(--adm-radius-input)", color: "var(--adm-foreground)" }}>Cancelar</button>
                <button type="submit" disabled={saving} className="px-5 py-2 text-sm font-medium transition-opacity hover:opacity-90 disabled:opacity-60" style={{ backgroundColor: "var(--adm-primary)", color: "var(--adm-primary-foreground)", borderRadius: "var(--adm-radius-input)" }}>
                  {saving ? "Guardando..." : "Guardar Categoria"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
