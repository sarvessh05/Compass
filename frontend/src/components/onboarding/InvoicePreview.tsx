import { useOnboarding } from "@/lib/onboarding-store";

export function InvoicePreview() {
  const s = useOnboarding();
  const accent = s.accentHex || "#2F4FB8";
  const company = s.companyName || "Your Company";
  const prefix = s.invoicePrefix || "INV-";

  const lines = [
    { item: "Sample item A", qty: 2, rate: 1500 },
    { item: "Sample item B", qty: 1, rate: 4200 },
  ];
  const subtotal = lines.reduce((a, l) => a + l.qty * l.rate, 0);
  const tax = Math.round(subtotal * 0.18);
  const total = subtotal + tax;

  const isClassic = s.invoiceTheme === "classic";
  const isMinimal = s.invoiceTheme === "minimal";

  return (
    <div>
      <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
        Invoice preview
      </p>
      <div
        className="relative overflow-hidden rounded-xl border border-border bg-white p-6 text-[11px] text-slate-800 shadow-[0_30px_60px_-30px_rgba(20,30,80,0.25)]"
        style={{ fontFamily: "ui-sans-serif, system-ui, sans-serif" }}
      >
        {/* Header bar */}
        {!isMinimal && (
          <div
            className="absolute inset-x-0 top-0 h-1.5"
            style={{ background: accent }}
          />
        )}

        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2.5">
            {s.logoDataUrl ? (
              <img src={s.logoDataUrl} alt="" className="h-9 w-9 rounded object-cover" />
            ) : (
              <div
                className="flex h-9 w-9 items-center justify-center rounded text-[10px] font-bold text-white"
                style={{ background: accent }}
              >
                {company.slice(0, 2).toUpperCase()}
              </div>
            )}
            <div>
              <div className={isClassic ? "text-sm font-bold tracking-wide uppercase" : "text-sm font-bold"}>
                {company}
              </div>
              <div className="text-[10px] text-slate-500">{s.gstin || "GSTIN —"}</div>
            </div>
          </div>
          <div className="text-right">
            <div
              className={
                isClassic
                  ? "text-[10px] font-semibold tracking-[0.3em] uppercase"
                  : "text-[10px] font-semibold tracking-wider uppercase"
              }
              style={{ color: accent }}
            >
              Invoice
            </div>
            <div className="mt-0.5 text-sm font-bold tabular-nums">{prefix}00042</div>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4 text-[10px]">
          <div>
            <div className="text-slate-500 uppercase">Bill to</div>
            <div className="mt-0.5 font-medium text-slate-800">Sample Customer Pvt Ltd</div>
            <div className="text-slate-500">Mumbai, MH</div>
          </div>
          <div className="text-right">
            <div className="text-slate-500 uppercase">Date</div>
            <div className="mt-0.5 font-medium text-slate-800">27 Jun 2026</div>
          </div>
        </div>

        <table className="mt-5 w-full border-collapse">
          <thead>
            <tr
              className="text-[9px] tracking-wider text-slate-500 uppercase"
              style={isMinimal ? undefined : { borderBottom: `1px solid ${accent}33` }}
            >
              <th className="py-1.5 text-left font-medium">Item</th>
              <th className="py-1.5 text-right font-medium">Qty</th>
              <th className="py-1.5 text-right font-medium">Rate</th>
              <th className="py-1.5 text-right font-medium">Amount</th>
            </tr>
          </thead>
          <tbody>
            {lines.map((l) => (
              <tr key={l.item} className="border-b border-slate-100 last:border-0">
                <td className="py-2">{l.item}</td>
                <td className="py-2 text-right tabular-nums">{l.qty}</td>
                <td className="py-2 text-right tabular-nums">₹{l.rate.toLocaleString("en-IN")}</td>
                <td className="py-2 text-right font-medium tabular-nums">
                  ₹{(l.qty * l.rate).toLocaleString("en-IN")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-3 flex justify-end">
          <div className="w-44 space-y-1 text-[10px]">
            <Line label="Subtotal" value={`₹${subtotal.toLocaleString("en-IN")}`} />
            <Line label={s.defaultTax || "GST 18%"} value={`₹${tax.toLocaleString("en-IN")}`} />
            <div
              className="mt-1 flex justify-between border-t pt-1.5 text-[12px] font-bold"
              style={{ borderColor: accent, color: accent }}
            >
              <span>Total</span>
              <span className="tabular-nums">₹{total.toLocaleString("en-IN")}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Line({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-slate-600">
      <span>{label}</span>
      <span className="tabular-nums">{value}</span>
    </div>
  );
}
