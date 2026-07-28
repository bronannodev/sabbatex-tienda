"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  getProducts, getCategories, updateProductStock,
  toggleProductActive, createProduct, updateProduct,
  deleteProduct, uploadProductImage,
} from "../actions";
import { Product, Category } from "@/types/database";
import {
  Plus, Edit2, Trash2, Package, Search,
  Loader2, Image as ImageIcon, Eye, EyeOff, Upload, X,
} from "lucide-react";

/* ── helpers ── */
function fmt(n: number) {
  return new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(n);
}

/* ── Badge estado visible/oculto ── */
function VisibilityBadge({ active, onClick }: { active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium transition-opacity duration-150 hover:opacity-80"
      style={
        active
          ? { backgroundColor: "oklch(0.65 0.16 155 / 0.12)", color: "oklch(0.42 0.16 155)" }
          : { backgroundColor: "oklch(0.60 0.22 27 / 0.12)",  color: "oklch(0.50 0.22 27)" }
      }
    >
      {active ? <Eye className="w-3 h-3" strokeWidth={1.75} aria-hidden /> : <EyeOff className="w-3 h-3" strokeWidth={1.75} aria-hidden />}
      {active ? "Visible" : "Oculto"}
    </button>
  );
}

/* ── Input estilizado ── */
function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium" style={{ color: "var(--adm-foreground)" }}>
        {label}{required && <span style={{ color: "var(--adm-destructive)" }}> *</span>}
      </label>
      {children}
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  height: "36px",
  width: "100%",
  border: "1px solid var(--adm-border)",
  borderRadius: "var(--adm-radius-input)",
  backgroundColor: "var(--adm-input)",
  color: "var(--adm-foreground)",
  padding: "0 12px",
  fontSize: "14px",
  outline: "none",
};

function ProductsContent() {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCatFilter, setSelectedCatFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState<number>(0);
  const [stock, setStock] = useState<number>(10);
  const [categoryId, setCategoryId] = useState<string>("");
  const [isActive, setIsActive] = useState(true);
  const [images, setImages] = useState<string[]>([]);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [saving, setSaving] = useState(false);

  const loadData = async () => {
    setLoading(true);
    const [p, c] = await Promise.all([getProducts(), getCategories()]);
    setProducts(p); setCategories(c); setLoading(false);
  };

  useEffect(() => {
    const searchParam = searchParams.get("search");
    if (searchParam) setSearchTerm(searchParam);
    loadData();
  }, [searchParams]);


  const handleStockChange = async (id: string, n: number) => {
    if (n < 0) return;
    try { await updateProductStock(id, n); setProducts(prev => prev.map(p => p.id === id ? { ...p, stock: n } : p)); }
    catch (e: any) { alert(e.message); }
  };

  const handleToggleActive = async (id: string, cur: boolean) => {
    try { await toggleProductActive(id, cur); setProducts(prev => prev.map(p => p.id === id ? { ...p, is_active: !cur } : p)); }
    catch (e: any) { alert(e.message); }
  };

  const handleOpenModal = (prod?: Product) => {
    if (prod) {
      setEditingProduct(prod); setName(prod.name); setDescription(prod.description || "");
      setPrice(prod.price); setStock(prod.stock); setCategoryId(prod.category_id || "");
      setIsActive(prod.is_active); setImages(prod.images || []);
    } else {
      setEditingProduct(null); setName(""); setDescription(""); setPrice(0); setStock(10);
      setCategoryId(categories[0]?.id ?? ""); setIsActive(true); setImages([]);
    }
    setModalOpen(true);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (images.length >= 3) {
      alert("Solo se permite cargar un máximo de 3 imágenes por producto.");
      return;
    }
    setUploadingImage(true);
    try {
      const { compressImage } = await import("@/lib/image-compressor");
      const compressedFile = await compressImage(file, 1200, 0.82);
      const fd = new FormData();
      fd.append("file", compressedFile);
      const url = await uploadProductImage(fd);
      setImages((prev) => [...prev, url].slice(0, 3));
    } catch (e: any) {
      alert("Error al subir imagen: " + e.message);
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault(); if (!name.trim() || price <= 0) return;
    setSaving(true);
    try {
      const payload = { name: name.trim(), description: description.trim(), price: +price, stock: +stock, category_id: categoryId || null, variants: [], images, is_active: isActive };
      if (editingProduct) await updateProduct(editingProduct.id, payload); else await createProduct(payload);
      setModalOpen(false); loadData();
    } catch (e: any) { alert(e.message); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id: string, pName: string) => {
    if (!confirm(`Eliminar "${pName}"?`)) return;
    try { await deleteProduct(id); loadData(); }
    catch (e: any) { alert(e.message); }
  };

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (selectedCatFilter === "all" || p.category_id === selectedCatFilter)
  );

  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif", color: "var(--adm-foreground)" }}>

      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest mb-0.5" style={{ color: "var(--adm-muted-foreground)" }}>
            Inventario y Publicaciones
          </p>
          <h1 className="text-2xl font-semibold" style={{ letterSpacing: "-0.01em" }}>
            Productos
          </h1>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium transition-opacity hover:opacity-90"
          style={{ backgroundColor: "var(--adm-primary)", color: "var(--adm-primary-foreground)", borderRadius: "var(--adm-radius-input)" }}
        >
          <Plus className="w-4 h-4" strokeWidth={2} aria-hidden />
          Nuevo Producto
        </button>
      </div>

      {/* Filters */}
      <div
        className="flex flex-col sm:flex-row items-center gap-3 p-3 border mb-4"
        style={{ backgroundColor: "var(--adm-card)", borderColor: "var(--adm-border)", borderRadius: "var(--adm-radius-input)" }}
      >
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" strokeWidth={1.75} style={{ color: "var(--adm-muted-foreground)" }} aria-hidden />
          <input
            type="text" placeholder="Buscar producto..."
            value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
            style={{ ...inputStyle, paddingLeft: "36px" }}
          />
        </div>
        <select
          value={selectedCatFilter} onChange={e => setSelectedCatFilter(e.target.value)}
          style={{ ...inputStyle, width: "auto", minWidth: "180px" }}
        >
          <option value="all">Todas las categorias</option>
          {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <span className="ml-auto text-xs" style={{ color: "var(--adm-muted-foreground)" }}>
          {filtered.length} producto(s)
        </span>
      </div>

      {/* Table */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-16 border" style={{ backgroundColor: "var(--adm-card)", borderColor: "var(--adm-border)", borderRadius: "var(--adm-radius-card)" }}>
          <Loader2 className="w-6 h-6 animate-spin mb-3" strokeWidth={1.75} style={{ color: "var(--adm-primary)" }} />
          <p className="text-sm" style={{ color: "var(--adm-muted-foreground)" }}>Cargando inventario...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 border" style={{ backgroundColor: "var(--adm-card)", borderColor: "var(--adm-border)", borderRadius: "var(--adm-radius-card)" }}>
          <Package className="w-10 h-10 mb-3" strokeWidth={1.75} style={{ color: "var(--adm-muted-foreground)" }} aria-hidden />
          <p className="text-sm font-medium">Sin productos</p>
          <p className="text-xs mt-1" style={{ color: "var(--adm-muted-foreground)" }}>Crea tu primer producto para comenzar</p>
          <button onClick={() => handleOpenModal()} className="mt-4 inline-flex items-center gap-2 px-4 py-2 text-sm font-medium" style={{ backgroundColor: "var(--adm-primary)", color: "var(--adm-primary-foreground)", borderRadius: "var(--adm-radius-input)" }}>
            <Plus className="w-4 h-4" strokeWidth={2} aria-hidden /> Nuevo Producto
          </button>
        </div>
      ) : (
        <div className="border overflow-hidden" style={{ backgroundColor: "var(--adm-card)", borderColor: "var(--adm-border)", borderRadius: "var(--adm-radius-card)" }}>
          <div className="overflow-x-auto">
            <table className="w-full" aria-label="Tabla de productos">
              <caption className="sr-only">Lista de productos del catalogo</caption>
              <thead>
                <tr className="text-xs uppercase tracking-wide font-medium border-b" style={{ backgroundColor: "oklch(0.965 0.005 250 / 0.4)", color: "var(--adm-muted-foreground)", borderColor: "var(--adm-border)" }}>
                  <th className="text-left px-5 py-3 font-medium">Producto</th>
                  <th className="text-left px-5 py-3 font-medium">Categoria</th>
                  <th className="text-right px-5 py-3 font-medium">Precio</th>
                  <th className="text-center px-5 py-3 font-medium">Stock</th>
                  <th className="text-center px-5 py-3 font-medium">Estado</th>
                  <th className="text-right px-5 py-3 font-medium">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(prod => (
                  <tr
                    key={prod.id}
                    className="border-b last:border-b-0 transition-colors duration-150"
                    style={{ borderColor: "var(--adm-border)", minHeight: "52px" }}
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        {prod.images?.length ? (
                          <img src={prod.images[0]} alt={prod.name} className="w-10 h-10 object-cover shrink-0" style={{ borderRadius: "var(--adm-radius-input)", border: "1px solid var(--adm-border)" }} />
                        ) : (
                          <div className="w-10 h-10 flex items-center justify-center shrink-0" style={{ borderRadius: "var(--adm-radius-input)", border: "1px solid var(--adm-border)", backgroundColor: "var(--adm-muted)" }}>
                            <ImageIcon className="w-4 h-4" strokeWidth={1.75} style={{ color: "var(--adm-muted-foreground)" }} aria-hidden />
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="text-sm font-medium truncate">{prod.name}</p>
                          <p className="text-xs mt-0.5 tabular" style={{ color: "var(--adm-muted-foreground)" }}>ID: {prod.id.slice(0, 8)}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium" style={{ backgroundColor: "var(--adm-muted)", color: "var(--adm-muted-foreground)" }}>
                        {prod.category?.name || "Sin Categoria"}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <span className="text-sm font-semibold tabular">{fmt(prod.price)}</span>
                    </td>
                    <td className="px-5 py-3.5 text-center">
                      <div className="inline-flex items-center gap-1 border" style={{ borderColor: "var(--adm-border)", borderRadius: "var(--adm-radius-input)", backgroundColor: "var(--adm-input)", padding: "2px 4px" }}>
                        <button onClick={() => handleStockChange(prod.id, prod.stock - 1)} className="w-6 h-6 flex items-center justify-center text-sm font-bold transition-colors" style={{ color: "var(--adm-muted-foreground)" }}>-</button>
                        <span className="w-7 text-center text-sm font-semibold tabular" style={{ color: prod.stock === 0 ? "var(--adm-destructive)" : "var(--adm-foreground)" }}>{prod.stock}</span>
                        <button onClick={() => handleStockChange(prod.id, prod.stock + 1)} className="w-6 h-6 flex items-center justify-center text-sm font-bold transition-colors" style={{ color: "var(--adm-muted-foreground)" }}>+</button>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-center">
                      <VisibilityBadge active={prod.is_active} onClick={() => handleToggleActive(prod.id, prod.is_active)} />
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => handleOpenModal(prod)} title="Editar" aria-label="Editar producto" className="p-2 rounded-md transition-colors duration-150" style={{ color: "var(--adm-muted-foreground)" }}>
                          <Edit2 className="w-4 h-4" strokeWidth={1.75} />
                        </button>
                        <button onClick={() => handleDelete(prod.id, prod.name)} title="Eliminar" aria-label="Eliminar producto" className="p-2 rounded-md transition-colors duration-150" style={{ color: "var(--adm-muted-foreground)" }}>
                          <Trash2 className="w-4 h-4" strokeWidth={1.75} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal crear / editar */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 overflow-y-auto" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="w-full max-w-2xl my-8 border overflow-hidden" style={{ backgroundColor: "var(--adm-card)", borderColor: "var(--adm-border)", borderRadius: "var(--adm-radius-card)", boxShadow: "0 8px 32px rgba(0,0,0,0.12)" }}>

            {/* Modal header */}
            <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: "var(--adm-border)" }}>
              <div>
                <h2 className="text-base font-semibold">{editingProduct ? "Editar Producto" : "Nuevo Producto"}</h2>
                <p className="text-xs mt-0.5" style={{ color: "var(--adm-muted-foreground)" }}>
                  {editingProduct ? "Modifica los campos y guarda" : "Completa los datos del nuevo producto"}
                </p>
              </div>
              <button onClick={() => setModalOpen(false)} aria-label="Cerrar modal" className="p-2 rounded-md transition-colors duration-150" style={{ color: "var(--adm-muted-foreground)" }}>
                <X className="w-4 h-4" strokeWidth={1.75} />
              </button>
            </div>

            {/* Modal body */}
            <form onSubmit={handleSave} className="p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Nombre" required>
                  <input type="text" required placeholder="Ej. Cortina Roller Blackout" value={name} onChange={e => setName(e.target.value)} style={inputStyle} />
                </Field>
                <Field label="Categoria">
                  <select value={categoryId} onChange={e => setCategoryId(e.target.value)} style={{ ...inputStyle }}>
                    <option value="">Sin categoria</option>
                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </Field>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Precio Base (ARS)" required>
                  <input type="number" step="0.01" required value={price} onChange={e => setPrice(+e.target.value)} style={{ ...inputStyle, fontVariantNumeric: "tabular-nums" }} />
                </Field>
                <Field label="Stock Inicial" required>
                  <input type="number" required value={stock} onChange={e => setStock(+e.target.value)} style={{ ...inputStyle, fontVariantNumeric: "tabular-nums" }} />
                </Field>
              </div>

              <Field label="Descripcion">
                <textarea rows={3} placeholder="Detalles tecnicos del producto..." value={description} onChange={e => setDescription(e.target.value)}
                  style={{ width: "100%", border: "1px solid var(--adm-border)", borderRadius: "var(--adm-radius-input)", backgroundColor: "var(--adm-input)", color: "var(--adm-foreground)", padding: "8px 12px", fontSize: "14px", outline: "none", resize: "vertical" }} />
              </Field>

              {/* Imagenes */}
              <Field label={`Imagenes del Producto (${images.length}/3)`}>
                <div className="flex flex-wrap gap-2 items-center">
                  {images.map((img, idx) => (
                    <div key={idx} className="relative w-16 h-16 overflow-hidden" style={{ borderRadius: "var(--adm-radius-input)", border: "1px solid var(--adm-border)" }}>
                      <img src={img} alt="Preview" className="w-full h-full object-cover" />
                      <button type="button" onClick={() => setImages(p => p.filter((_, i) => i !== idx))} className="absolute top-0.5 right-0.5 w-4 h-4 flex items-center justify-center rounded-full" style={{ backgroundColor: "rgba(0,0,0,0.65)", color: "#fff" }} aria-label="Eliminar imagen">
                        <X className="w-2.5 h-2.5" strokeWidth={2.5} />
                      </button>
                    </div>
                  ))}
                  {images.length < 3 && (
                    <label className="w-16 h-16 flex flex-col items-center justify-center gap-1 border-2 border-dashed cursor-pointer transition-colors duration-150" style={{ borderColor: "var(--adm-border)", borderRadius: "var(--adm-radius-input)", color: "var(--adm-muted-foreground)" }}>
                      {uploadingImage ? <Loader2 className="w-5 h-5 animate-spin" strokeWidth={1.75} /> : <><Upload className="w-4 h-4" strokeWidth={1.75} aria-hidden /><span className="text-[10px]">Subir</span></>}
                      <input type="file" accept="image/*" onChange={handleFileUpload} disabled={uploadingImage || images.length >= 3} className="hidden" />
                    </label>
                  )}
                </div>
                <p className="text-xs mt-1 text-emerald-700 font-medium">
                  Compresor automático WebP activo (máximo 3 imágenes por producto).
                </p>
              </Field>

              {/* Visibilidad */}
              <div className="flex items-center gap-2.5">
                <input type="checkbox" id="isActive" checked={isActive} onChange={e => setIsActive(e.target.checked)} className="w-4 h-4 rounded" style={{ accentColor: "var(--adm-primary)" }} />
                <label htmlFor="isActive" className="text-sm font-medium cursor-pointer">Publicar producto de inmediato</label>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 pt-2 border-t" style={{ borderColor: "var(--adm-border)" }}>
                <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 text-sm font-medium border transition-colors duration-150" style={{ borderColor: "var(--adm-border)", borderRadius: "var(--adm-radius-input)", color: "var(--adm-foreground)", backgroundColor: "transparent" }}>
                  Cancelar
                </button>
                <button type="submit" disabled={saving} className="px-5 py-2 text-sm font-medium transition-opacity hover:opacity-90 disabled:opacity-60" style={{ backgroundColor: "var(--adm-primary)", color: "var(--adm-primary-foreground)", borderRadius: "var(--adm-radius-input)" }}>
                  {saving ? "Guardando..." : "Guardar Producto"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AdminProductsPage() {
  return (
    <Suspense fallback={
      <div className="flex flex-col items-center justify-center py-16 border" style={{ backgroundColor: "var(--adm-card)", borderColor: "var(--adm-border)", borderRadius: "var(--adm-radius-card)" }}>
        <Loader2 className="w-6 h-6 animate-spin mb-3" strokeWidth={1.75} style={{ color: "var(--adm-primary)" }} />
        <p className="text-sm" style={{ color: "var(--adm-muted-foreground)" }}>Cargando...</p>
      </div>
    }>
      <ProductsContent />
    </Suspense>
  );
}

