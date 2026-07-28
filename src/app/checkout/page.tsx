"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/cart-context";
import { useToast } from "@/context/toast-context";
import { createOrder, getStoreSettings, validateCoupon } from "@/app/admin/actions";
import { StoreSettings, Coupon } from "@/types/database";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CreditCard,
  Building2,
  Copy,
  CheckCircle2,
  ShoppingBag,
  Sparkles,
  Ticket,
  Tag,
  Loader2,
  CheckCircle,
} from "lucide-react";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalAmount, clearCart } = useCart();
  const { showToast } = useToast();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [settings, setSettings] = useState<StoreSettings | null>(null);
  const [copiedAlias, setCopiedAlias] = useState(false);
  const [copiedCbu, setCopiedCbu] = useState(false);

  // Form State
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"transfer" | "mercadopago">("transfer");

  // Coupon State
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [validatingCoupon, setValidatingCoupon] = useState(false);
  const [couponMsg, setCouponMsg] = useState<{ text: string; isError: boolean } | null>(null);

  const [loading, setLoading] = useState(false);
  const [completed, setCompleted] = useState(false);

  const finalTotal = Math.max(0, totalAmount - discountAmount);

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;

    setValidatingCoupon(true);
    setCouponMsg(null);

    try {
      const res = await validateCoupon(couponInput, totalAmount);
      if (res.valid && res.coupon) {
        setAppliedCoupon(res.coupon);
        setDiscountAmount(res.discountAmount);
        setCouponMsg({ text: res.message || "Cupón aplicado", isError: false });
        showToast("Cupón Aplicado", `Descuento de $${res.discountAmount.toLocaleString("es-AR")}`);
      } else {
        setAppliedCoupon(null);
        setDiscountAmount(0);
        setCouponMsg({ text: res.message || "Cupón inválido", isError: true });
      }
    } catch (err) {
      setCouponMsg({ text: "Error al validar el cupón", isError: true });
    } finally {
      setValidatingCoupon(false);
    }
  };

  useEffect(() => {
    getStoreSettings().then((s) => setSettings(s)).catch(() => {});
  }, []);

  const copyToClipboard = (text: string, type: "alias" | "cbu") => {
    navigator.clipboard.writeText(text);
    if (type === "alias") {
      setCopiedAlias(true);
      setTimeout(() => setCopiedAlias(false), 2000);
    } else {
      setCopiedCbu(true);
      setTimeout(() => setCopiedCbu(false), 2000);
    }
    showToast("Copiado al portapapeles", text);
  };

  if (items.length === 0 && !completed) {
    return (
      <div className="min-h-screen bg-[#faf9f7] text-[#1b1c1b] flex flex-col font-sans antialiased">
        <Navbar />
        <main className="flex-1 max-w-lg w-full mx-auto px-4 py-20 flex flex-col items-center justify-center text-center space-y-4">
          <p className="text-sm text-[#747878]">Tu cotización no contiene productos.</p>
          <Link
            href="/productos"
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-md bg-[#1b1c1b] hover:bg-[#303130] text-white text-xs font-medium transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Explorar productos</span>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) {
      showToast("Por favor completa Nombre y Teléfono", "", "error");
      return;
    }
    setStep(2);
  };

  const handleStep2Submit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3);
  };

  const handleFinalSubmit = async () => {
    setLoading(true);
    try {
      const orderItems = items.map((item) => ({
        product_id: item.product.id,
        product_name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
        selected_variant: item.selectedVariant || null,
      }));

      const noteWithCoupon = appliedCoupon
        ? `${notes.trim() ? `${notes.trim()} | ` : ""}Cupón aplicado: ${appliedCoupon.code} (-$${discountAmount.toLocaleString("es-AR")})`
        : notes.trim() || null;

      await createOrder({
        customer_name: customerName.trim(),
        customer_phone: customerPhone.trim(),
        customer_email: customerEmail.trim() || null,
        shipping_address: shippingAddress.trim() || null,
        payment_method: paymentMethod,
        notes: noteWithCoupon,
        total_amount: finalTotal,
        items: orderItems,
      });

      const itemsListText = items
        .map((item) => {
          const variantStr = item.selectedVariant
            ? ` (${Object.entries(item.selectedVariant)
                .map(([k, v]) => `${k}: ${v}`)
                .join(", ")})`
            : "";
          return `• ${item.quantity}x ${item.product.name}${variantStr} - $${(
            item.product.price * item.quantity
          ).toLocaleString("es-AR")}`;
        })
        .join("\n");

      const payMethodLabel =
        paymentMethod === "transfer" ? "Transferencia Bancaria" : "MercadoPago";

      const couponText = appliedCoupon
        ? `\n🎟️ *Cupón (${appliedCoupon.code}):* -$${discountAmount.toLocaleString("es-AR")}`
        : "";

      const message = `📋 *SOLICITUD DE PEDIDO - SABBATEX*\n\n👤 *Cliente:* ${customerName.trim()}\n📞 *Teléfono:* ${customerPhone.trim()}\n✉️ *Email:* ${customerEmail.trim() || "No especificado"}\n📍 *Dirección:* ${shippingAddress.trim() || "Saladillo / Retiro en fábrica"}\n\n*Productos:*\n${itemsListText}${couponText}\n\n💰 *Total:* $${finalTotal.toLocaleString(
        "es-AR",
        { minimumFractionDigits: 2 }
      )}\n💳 *Pago:* ${payMethodLabel}\n${notes.trim() ? `📝 *Medidas/Notas:* ${notes.trim()}\n` : ""}\n_Hola! Adjunto los datos de mi pedido realizado en la web._`;

      const targetPhone = (settings?.whatsapp_phone || "+5492345665997").replace(/\D/g, "");
      const whatsappUrl = `https://wa.me/${targetPhone}?text=${encodeURIComponent(message)}`;

      setCompleted(true);
      clearCart();

      setTimeout(() => {
        window.open(whatsappUrl, "_blank");
      }, 1000);
    } catch (err: any) {
      showToast("Error al procesar", err.message, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#faf9f7] text-[#1b1c1b] flex flex-col font-sans antialiased">
      <Navbar />

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-10 space-y-8">
        {/* Simple Header */}
        <div className="border-b border-[#e9e8e6] pb-5 flex items-center justify-between">
          <div>
            <span className="text-xs text-[#747878] font-mono uppercase tracking-wider block mb-1">
              Sabbatex Checkout
            </span>
            <h1 className="text-2xl font-serif font-semibold text-[#1b1c1b]">
              Finalizar Pedido
            </h1>
          </div>

          {/* Clean Text-based Step Indicator */}
          {!completed && (
            <div className="flex items-center space-x-2 text-xs text-[#747878] font-mono">
              <span className={step === 1 ? "text-[#1b1c1b] font-bold underline" : ""}>
                1. Datos
              </span>
              <span>/</span>
              <span className={step === 2 ? "text-[#1b1c1b] font-bold underline" : ""}>
                2. Pago
              </span>
              <span>/</span>
              <span className={step === 3 ? "text-[#1b1c1b] font-bold underline" : ""}>
                3. Confirmar
              </span>
            </div>
          )}
        </div>

        {completed ? (
          <div className="bg-white border border-[#e9e8e6] rounded-lg p-8 text-center space-y-4">
            <CheckCircle className="w-10 h-10 text-emerald-600 mx-auto" />
            <h2 className="text-xl font-serif font-semibold">¡Pedido Registrado con Éxito!</h2>
            <p className="text-xs text-[#747878] max-w-sm mx-auto leading-relaxed">
              El pedido ha sido registrado en el sistema. Abriendo WhatsApp para enviar la información...
            </p>
            <div className="pt-2">
              <Link
                href="/"
                className="inline-flex items-center px-5 py-2.5 bg-[#1b1c1b] text-white text-xs font-medium rounded-md hover:bg-[#303130] transition-colors"
              >
                Volver al inicio
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Step Content */}
            <div className="md:col-span-7 space-y-6">
              {step === 1 && (
                <form onSubmit={handleStep1Submit} className="space-y-4 bg-white p-6 rounded-lg border border-[#e9e8e6]">
                  <h2 className="text-sm font-semibold uppercase tracking-wider text-[#444748] border-b border-[#efeeec] pb-2">
                    1. Tus Datos de Contacto
                  </h2>

                  <div className="space-y-1">
                    <label className="text-xs text-[#444748] font-medium block">
                      Nombre y Apellido *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Juan Pérez"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-[#faf9f7] border border-[#c4c7c7] focus:border-[#1b1c1b] rounded-md px-3 py-2 text-xs outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-xs text-[#444748] font-medium block">
                        Teléfono / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="2345 66-5997"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="w-full bg-[#faf9f7] border border-[#c4c7c7] focus:border-[#1b1c1b] rounded-md px-3 py-2 text-xs outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs text-[#444748] font-medium block">
                        Email (Opcional)
                      </label>
                      <input
                        type="email"
                        placeholder="juan@ejemplo.com"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="w-full bg-[#faf9f7] border border-[#c4c7c7] focus:border-[#1b1c1b] rounded-md px-3 py-2 text-xs outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs text-[#444748] font-medium block">
                      Dirección de Envío / Localidad
                    </label>
                    <input
                      type="text"
                      placeholder="Saladillo / Envío a domicilio..."
                      value={shippingAddress}
                      onChange={(e) => setShippingAddress(e.target.value)}
                      className="w-full bg-[#faf9f7] border border-[#c4c7c7] focus:border-[#1b1c1b] rounded-md px-3 py-2 text-xs outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs text-[#444748] font-medium block">
                      Medidas o Notas para Confección
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Ej: Ancho 1.80m x Alto 2.10m..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full bg-[#faf9f7] border border-[#c4c7c7] focus:border-[#1b1c1b] rounded-md px-3 py-2 text-xs outline-none resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full bg-[#1b1c1b] hover:bg-[#303130] text-white font-medium text-xs py-3 rounded-md transition-colors flex items-center justify-center space-x-2"
                    >
                      <span>Siguiente: Selección de Pago</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}

              {step === 2 && (
                <form onSubmit={handleStep2Submit} className="space-y-4 bg-white p-6 rounded-lg border border-[#e9e8e6]">
                  <h2 className="text-sm font-semibold uppercase tracking-wider text-[#444748] border-b border-[#efeeec] pb-2">
                    2. Forma de Pago
                  </h2>

                  <div className="p-4 bg-[#faf9f7] border border-[#e9e8e6] rounded-md space-y-3 text-xs">
                    <div className="flex items-center space-x-2 text-[#1b1c1b] font-semibold text-sm border-b border-[#e9e8e6] pb-2">
                      <Building2 className="w-4 h-4 text-[#000000]" />
                      <span>Transferencia Bancaria Directa</span>
                    </div>

                    <p className="text-[#625e54] text-xs">
                      Al finalizar tu solicitud recibirás las instrucciones completas y podrás enviar el comprobante de transferencia a través de nuestro chat directo de WhatsApp.
                    </p>

                    {settings && (
                      <div className="space-y-1.5 text-xs font-mono text-[#1b1c1b] pt-1 bg-white p-3.5 rounded border border-[#e9e8e6]">
                        <p><strong>Banco:</strong> {settings.bank_name}</p>
                        <p><strong>Titular:</strong> {settings.bank_holder}</p>
                        <div className="flex items-center space-x-2 pt-1 border-t border-[#efeeec]">
                          <span><strong>Alias:</strong> {settings.bank_alias}</span>
                          <button
                            type="button"
                            onClick={() => copyToClipboard(settings.bank_alias, "alias")}
                            className="p-1 text-[#747878] hover:text-[#1b1c1b] cursor-pointer"
                            title="Copiar Alias"
                          >
                            {copiedAlias ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span><strong>CBU:</strong> {settings.bank_cbu}</span>
                          <button
                            type="button"
                            onClick={() => copyToClipboard(settings.bank_cbu, "cbu")}
                            className="p-1 text-[#747878] hover:text-[#1b1c1b] cursor-pointer"
                            title="Copiar CBU"
                          >
                            {copiedCbu ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="text-xs text-[#747878] hover:text-[#1b1c1b] font-medium flex items-center space-x-1"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Volver a datos</span>
                    </button>
                    <button
                      type="submit"
                      className="bg-[#1b1c1b] hover:bg-[#303130] text-white font-medium text-xs px-5 py-2.5 rounded-md transition-colors flex items-center space-x-1.5"
                    >
                      <span>Revisar pedido</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </form>
              )}

              {step === 3 && (
                <div className="space-y-4 bg-white p-6 rounded-lg border border-[#e9e8e6]">
                  <h2 className="text-sm font-semibold uppercase tracking-wider text-[#444748] border-b border-[#efeeec] pb-2">
                    3. Resumen y Confirmación
                  </h2>

                  <div className="space-y-2 text-xs text-[#444748] bg-[#faf9f7] p-3.5 rounded-md border border-[#e9e8e6]">
                    <p><strong className="text-[#1b1c1b]">Cliente:</strong> {customerName} ({customerPhone})</p>
                    {customerEmail && <p><strong className="text-[#1b1c1b]">Email:</strong> {customerEmail}</p>}
                    {shippingAddress && <p><strong className="text-[#1b1c1b]">Envío:</strong> {shippingAddress}</p>}
                    {notes && <p><strong className="text-[#1b1c1b]">Notas:</strong> {notes}</p>}
                    <p><strong className="text-[#1b1c1b]">Pago:</strong> Transferencia Bancaria</p>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="text-xs text-[#747878] hover:text-[#1b1c1b] font-medium flex items-center space-x-1"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Cambiar pago</span>
                    </button>
                    <button
                      onClick={handleFinalSubmit}
                      disabled={loading}
                      className="bg-[#1b1c1b] hover:bg-[#303130] text-white font-medium text-xs px-6 py-3 rounded-md transition-colors flex items-center space-x-2 disabled:opacity-50"
                    >
                      {loading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <span>Confirmar y Enviar a WhatsApp</span>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar Summary */}
            <div className="md:col-span-5 bg-white border border-[#e9e8e6] rounded-lg p-5 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#444748] border-b border-[#efeeec] pb-2">
                Resumen de Cotización
              </h3>

              <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
                {items.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs py-1 border-b border-[#efeeec] last:border-b-0">
                    <div className="min-w-0 pr-2">
                      <p className="font-medium text-[#1b1c1b] truncate">{item.product.name}</p>
                      <p className="text-[11px] text-[#747878] font-mono">{item.quantity} x ${item.product.price.toLocaleString("es-AR")}</p>
                    </div>
                    <span className="font-bold tabular shrink-0">${(item.product.price * item.quantity).toLocaleString("es-AR")}</span>
                  </div>
                ))}
              </div>

              {/* Formulario de Cupón */}
              <div className="pt-3 border-t border-[#efeeec] space-y-2">
                <label className="text-[11px] font-semibold text-[#625e54] flex items-center space-x-1">
                  <Ticket className="w-3.5 h-3.5 text-[#000000]" />
                  <span>¿Tenés un cupón de descuento?</span>
                </label>
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Código de cupón"
                    className="flex-1 px-3 py-2 text-xs rounded-md bg-[#faf9f7] border border-[#e9e8e6] uppercase font-mono font-bold focus:outline-none focus:border-black"
                  />
                  <button
                    type="submit"
                    disabled={validatingCoupon || !couponInput.trim()}
                    className="px-3 py-2 bg-[#000000] hover:bg-[#303130] disabled:opacity-50 text-white text-xs font-semibold rounded-md transition-colors shrink-0"
                  >
                    {validatingCoupon ? "..." : "Aplicar"}
                  </button>
                </form>

                {couponMsg && (
                  <p className={`text-[11px] font-medium ${couponMsg.isError ? "text-rose-600" : "text-emerald-700"}`}>
                    {couponMsg.text}
                  </p>
                )}
              </div>

              <div className="pt-3 border-t border-[#e9e8e6] space-y-1.5 text-xs">
                <div className="flex items-center justify-between text-[#747878]">
                  <span>Subtotal</span>
                  <span className="font-mono tabular font-medium">${totalAmount.toLocaleString("es-AR", { minimumFractionDigits: 2 })}</span>
                </div>

                {appliedCoupon && (
                  <div className="flex items-center justify-between text-emerald-700 font-medium">
                    <span className="flex items-center space-x-1">
                      <Tag className="w-3 h-3" />
                      <span>Descuento ({appliedCoupon.code})</span>
                    </span>
                    <span className="font-mono tabular">-${discountAmount.toLocaleString("es-AR", { minimumFractionDigits: 2 })}</span>
                  </div>
                )}

                <div className="flex items-center justify-between text-base font-bold text-[#1b1c1b] pt-2 border-t border-[#efeeec]">
                  <span>Total Final</span>
                  <span className="font-mono tabular text-xl">
                    ${finalTotal.toLocaleString("es-AR", { minimumFractionDigits: 2 })}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
