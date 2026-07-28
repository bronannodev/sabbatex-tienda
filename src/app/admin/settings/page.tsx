"use client";

import React, { useState, useEffect } from "react";
import { getStoreSettings, updateStoreSettings } from "@/app/admin/actions";
import { Settings, Save, Phone, Store, CheckCircle, Mail, CreditCard, Building, User, Hash, Video } from "lucide-react";

const inputStyle: React.CSSProperties = {
  height: "40px",
  width: "100%",
  border: "1px solid var(--adm-border)",
  borderRadius: "var(--adm-radius-input)",
  backgroundColor: "var(--adm-input)",
  color: "var(--adm-foreground)",
  padding: "0 12px 0 40px",
  fontSize: "14px",
  outline: "none",
};

function Field({
  label,
  description,
  icon: Icon,
  children,
}: {
  label: string;
  description?: string;
  icon: React.ElementType;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold uppercase tracking-wider text-[var(--adm-muted-foreground)]">
        {label}
      </label>
      <div className="relative">
        <Icon
          className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2"
          strokeWidth={1.75}
          style={{ color: "var(--adm-muted-foreground)" }}
          aria-hidden
        />
        {children}
      </div>
      {description && (
        <p className="text-xs" style={{ color: "var(--adm-muted-foreground)" }}>
          {description}
        </p>
      )}
    </div>
  );
}

export default function AdminSettingsPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [storeName, setStoreName] = useState("Sabbatex Toldos, Lonas y Cortinas");
  const [whatsappPhone, setWhatsappPhone] = useState("+54 9 2345 66-5997");
  const [contactEmail, setContactEmail] = useState("contacto@sabbatex.com");
  const [currency, setCurrency] = useState("ARS ($)");

  // Datos para Transferencia Bancaria
  const [bankName, setBankName] = useState("Banco Nación Argentina");
  const [bankHolder, setBankHolder] = useState("SABBATEX S.R.L.");
  const [bankAlias, setBankAlias] = useState("SABBATEX.TOLDOS.SALADILLO");
  const [bankCbu, setBankCbu] = useState("0110000030000012345678");

  // Video Reel de Instagram
  const [instagramReelUrl, setInstagramReelUrl] = useState("https://www.instagram.com/reel/DbItzPzxiWs/");

  useEffect(() => {
    async function loadSettings() {
      try {
        setLoading(true);
        const data = await getStoreSettings();
        if (data) {
          setStoreName(data.store_name || "Sabbatex Toldos, Lonas y Cortinas");
          setWhatsappPhone(data.whatsapp_phone || "+54 9 2345 66-5997");
          setContactEmail(data.contact_email || "contacto@sabbatex.com");
          setCurrency(data.currency || "ARS ($)");
          setBankName(data.bank_name || "Banco Nación Argentina");
          setBankHolder(data.bank_holder || "SABBATEX S.R.L.");
          setBankAlias(data.bank_alias || "SABBATEX.TOLDOS.SALADILLO");
          setBankCbu(data.bank_cbu || "0110000030000012345678");
          setInstagramReelUrl(data.instagram_reel_url || "https://www.instagram.com/reel/DbItzPzxiWs/");
        }
      } catch (err: any) {
        console.error("Error al cargar configuración:", err);
      } finally {
        setLoading(false);
      }
    }
    loadSettings();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await updateStoreSettings({
        store_name: storeName,
        whatsapp_phone: whatsappPhone,
        contact_email: contactEmail,
        currency,
        bank_name: bankName,
        bank_holder: bankHolder,
        bank_alias: bankAlias,
        bank_cbu: bankCbu,
        instagram_reel_url: instagramReelUrl,
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 4000);
    } catch (err: any) {
      setError("Error al guardar: " + err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif", color: "var(--adm-foreground)" }}>
      {/* Page header */}
      <div className="mb-6">
        <p
          className="text-xs font-semibold uppercase tracking-widest mb-0.5"
          style={{ color: "var(--adm-muted-foreground)" }}
        >
          Configuración General
        </p>
        <h1 className="text-2xl font-semibold mb-4" style={{ letterSpacing: "-0.01em" }}>
          Ajustes & Facturación de la Tienda
        </h1>

        {saved && (
          <div
            className="flex items-center gap-2.5 px-4 py-3 border text-xs font-medium max-w-5xl"
            style={{
              backgroundColor: "oklch(0.65 0.16 155 / 0.08)",
              borderColor: "oklch(0.65 0.16 155 / 0.3)",
              color: "oklch(0.42 0.16 155)",
              borderRadius: "var(--adm-radius-input)",
            }}
          >
            <CheckCircle className="w-4 h-4 shrink-0" strokeWidth={1.75} />
            <span>Configuración guardada correctamente.</span>
          </div>
        )}

        {error && (
          <div
            className="flex items-center gap-2.5 px-4 py-3 border text-xs font-medium max-w-5xl"
            style={{
              backgroundColor: "oklch(0.60 0.22 27 / 0.08)",
              borderColor: "oklch(0.60 0.22 27 / 0.3)",
              color: "oklch(0.50 0.22 27)",
              borderRadius: "var(--adm-radius-input)",
            }}
          >
            <span>{error}</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start max-w-5xl">
        {/* Sección 1: Datos de Contacto y Tienda */}
        <div
          className="lg:col-span-6 border overflow-hidden"
          style={{
            backgroundColor: "var(--adm-card)",
            borderColor: "var(--adm-border)",
            borderRadius: "var(--adm-radius-card)",
          }}
        >
          <div
            className="flex items-center gap-2.5 px-6 py-4 border-b"
            style={{
              borderColor: "var(--adm-border)",
              backgroundColor: "oklch(0.965 0.005 250 / 0.4)",
            }}
          >
            <Settings className="w-4 h-4" strokeWidth={1.75} style={{ color: "var(--adm-muted-foreground)" }} />
            <div>
              <h2 className="text-sm font-semibold">Datos de la Empresa & Contacto</h2>
              <p className="text-xs" style={{ color: "var(--adm-muted-foreground)" }}>
                Información mostrada públicamente en la WEB
              </p>
            </div>
          </div>

          <form onSubmit={handleSave} className="p-6 space-y-4">

            <Field label="Nombre Comercial" description="Nombre oficial mostrado en el encabezado" icon={Store}>
              <input
                type="text"
                required
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                style={inputStyle}
              />
            </Field>

            <Field label="Teléfono / WhatsApp Oficial" description="Número al que llegan los pedidos" icon={Phone}>
              <input
                type="text"
                required
                value={whatsappPhone}
                onChange={(e) => setWhatsappPhone(e.target.value)}
                style={inputStyle}
              />
            </Field>

            <Field label="Correo Electrónico de Contacto" description="Dirección de consulta de clientes" icon={Mail}>
              <input
                type="email"
                required
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                style={inputStyle}
              />
            </Field>

            <div className="pt-2">
              <button
                type="submit"
                disabled={saving || loading}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold transition-opacity hover:opacity-90 disabled:opacity-50"
                style={{
                  backgroundColor: "var(--adm-primary)",
                  color: "var(--adm-primary-foreground)",
                  borderRadius: "var(--adm-radius-input)",
                }}
              >
                <Save className="w-4 h-4" strokeWidth={1.75} />
                <span>{saving ? "Guardando..." : "Guardar Ajustes de Empresa"}</span>
              </button>
            </div>
          </form>
        </div>

        {/* Sección 2: Datos de Transferencia Bancaria */}
        <div
          className="lg:col-span-6 border overflow-hidden"
          style={{
            backgroundColor: "var(--adm-card)",
            borderColor: "var(--adm-border)",
            borderRadius: "var(--adm-radius-card)",
          }}
        >
          <div
            className="flex items-center gap-2.5 px-6 py-4 border-b"
            style={{
              borderColor: "var(--adm-border)",
              backgroundColor: "oklch(0.965 0.005 250 / 0.4)",
            }}
          >
            <CreditCard className="w-4 h-4" strokeWidth={1.75} style={{ color: "var(--adm-muted-foreground)" }} />
            <div>
              <h2 className="text-sm font-semibold">Datos de Transferencia Bancaria</h2>
              <p className="text-xs" style={{ color: "var(--adm-muted-foreground)" }}>
                CBU/Alias mostrados al cliente en el checkout
              </p>
            </div>
          </div>

          <form onSubmit={handleSave} className="p-6 space-y-4">
            <Field label="Entidad Bancaria" description="Ej: Banco Nación, Galicia, MP" icon={Building}>
              <input
                type="text"
                required
                value={bankName}
                onChange={(e) => setBankName(e.target.value)}
                style={inputStyle}
              />
            </Field>

            <Field label="Titular de la Cuenta" description="Nombre o Razón Social" icon={User}>
              <input
                type="text"
                required
                value={bankHolder}
                onChange={(e) => setBankHolder(e.target.value)}
                style={inputStyle}
              />
            </Field>

            <Field label="Alias CBU / CVU" description="Alias para transferencias inmediatas" icon={Hash}>
              <input
                type="text"
                required
                value={bankAlias}
                onChange={(e) => setBankAlias(e.target.value)}
                style={{ ...inputStyle, textTransform: "uppercase" }}
              />
            </Field>

            <Field label="CBU / CVU de 22 dígitos" description="Número de CBU completo" icon={CreditCard}>
              <input
                type="text"
                required
                value={bankCbu}
                onChange={(e) => setBankCbu(e.target.value)}
                style={{ ...inputStyle, fontVariantNumeric: "tabular-nums" }}
              />
            </Field>

            <div className="pt-2">
              <button
                type="submit"
                disabled={saving || loading}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold transition-opacity hover:opacity-90 disabled:opacity-50"
                style={{
                  backgroundColor: "var(--adm-primary)",
                  color: "var(--adm-primary-foreground)",
                  borderRadius: "var(--adm-radius-input)",
                }}
              >
                <Save className="w-4 h-4" strokeWidth={1.75} />
                <span>{saving ? "Guardando..." : "Guardar Datos Bancarios"}</span>
              </button>
            </div>
          </form>
        </div>

        {/* Sección 3: Video Reel de Instagram Destacado */}
        <div
          className="lg:col-span-12 border overflow-hidden"
          style={{
            backgroundColor: "var(--adm-card)",
            borderColor: "var(--adm-border)",
            borderRadius: "var(--adm-radius-card)",
          }}
        >
          <div
            className="flex items-center gap-2.5 px-6 py-4 border-b"
            style={{
              borderColor: "var(--adm-border)",
              backgroundColor: "oklch(0.965 0.005 250 / 0.4)",
            }}
          >
            <Video className="w-4 h-4" strokeWidth={1.75} style={{ color: "var(--adm-muted-foreground)" }} />
            <div>
              <h2 className="text-sm font-semibold">Reel de Instagram Destacado en la Web</h2>
              <p className="text-xs" style={{ color: "var(--adm-muted-foreground)" }}>
                Pega el enlace directo al Reel (ej: https://www.instagram.com/reel/DbItzPzxiWs/) o todo el código HTML de inserción
              </p>
            </div>
          </div>

          <form onSubmit={handleSave} className="p-6 space-y-4">
            <Field
              label="Enlace o Código HTML de Inserción del Reel"
              description="Soporta links de Reels de Instagram o el código blockquote completo provisto por Instagram"
              icon={Video}
            >
              <textarea
                rows={3}
                value={instagramReelUrl}
                onChange={(e) => setInstagramReelUrl(e.target.value)}
                placeholder="https://www.instagram.com/reel/DbItzPzxiWs/"
                style={{
                  width: "100%",
                  border: "1px solid var(--adm-border)",
                  borderRadius: "var(--adm-radius-input)",
                  backgroundColor: "var(--adm-input)",
                  color: "var(--adm-foreground)",
                  padding: "10px 12px 10px 40px",
                  fontSize: "13px",
                  fontFamily: "monospace",
                  outline: "none",
                  resize: "vertical",
                }}
              />
            </Field>

            <div className="pt-2">
              <button
                type="submit"
                disabled={saving || loading}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 text-xs font-semibold transition-opacity hover:opacity-90 disabled:opacity-50"
                style={{
                  backgroundColor: "var(--adm-primary)",
                  color: "var(--adm-primary-foreground)",
                  borderRadius: "var(--adm-radius-input)",
                }}
              >
                <Save className="w-4 h-4" strokeWidth={1.75} />
                <span>{saving ? "Guardando..." : "Guardar Reel de Instagram"}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
