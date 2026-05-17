import UnitConverter from "@/components/UnitConverter";
import { MdStraighten } from "react-icons/md";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://miguelacm.es/tools/unit-converter";
const EMBED_URL = process.env.NEXT_PUBLIC_EMBED_URL || "https://miguelacm.es/embed/unit-converter";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Convertidor de Unidades Gratis Online",
  url: SITE_URL,
  description:
    "Convierte más de 80 unidades en 9 categorías: longitud, peso, temperatura, área, volumen, velocidad, almacenamiento digital, tiempo y presión. Sin registro, 100% en el navegador.",
  applicationCategory: "UtilityApplication",
  operatingSystem: "Web",
  inLanguage: "es-ES",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  author: { "@type": "Person", name: "Miguel Ángel Colorado Marin", url: "https://miguelacm.es" },
  featureList: [
    "9 categorías: longitud, peso, temperatura, área, volumen, velocidad, almacenamiento, tiempo, presión",
    "Más de 80 unidades en total",
    "Tabla de todos los resultados simultáneos",
    "Botón de intercambio (swap) de unidades",
    "Copia resultado al portapapeles",
    "Notación científica para valores extremos",
    "Sin registro, 100% en el navegador",
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main className="min-h-screen px-4 py-12">
        <div className="mx-auto max-w-3xl">
          <div className="mb-10 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm text-primary">
              <MdStraighten className="text-base" />
              Herramienta gratuita · Código abierto
            </div>
            <h1 className="mb-3 text-4xl font-bold text-white md:text-5xl">
              Convertidor de Unidades
            </h1>
            <p className="mb-2 text-lg text-text-muted">
              Convierte más de 80 unidades en 9 categorías al instante, con tabla de resultados completa.
            </p>
            <p className="text-sm text-text-muted/60">
              Hecho por{" "}
              <a href="https://miguelacm.es" target="_blank" rel="noopener noreferrer" className="gradient-text font-medium hover:opacity-80 transition-opacity">
                MACM
              </a>{" "}
              · Sin registro · Sin anuncios · 100% en el navegador
            </p>
          </div>

          <div className="glass rounded-2xl border border-border/20 p-6 md:p-8">
            <UnitConverter />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              {
                icon: "📐",
                title: "9 categorías",
                desc: "Longitud, masa/peso, temperatura, área, volumen, velocidad, almacenamiento digital, tiempo y presión. Todo en una sola herramienta.",
              },
              {
                icon: "⚡",
                title: "Resultados simultáneos",
                desc: "Ver todos los resultados a la vez en la tabla inferior. No necesitas convertir una a una — todas las unidades de la categoría se muestran de golpe.",
              },
              {
                icon: "📋",
                title: "Copia al instante",
                desc: "Botón de copia en cada resultado para llevar el valor al portapapeles sin seleccionar texto. Compatible con notación científica para valores extremos.",
              },
            ].map((item) => (
              <div key={item.icon} className="glass rounded-xl border border-border/15 p-5">
                <span className="mb-3 block text-2xl">{item.icon}</span>
                <h3 className="mb-1 font-semibold text-white">{item.title}</h3>
                <p className="text-sm text-text-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-border/20 bg-white/3 p-6">
            <h2 className="mb-4 text-lg font-semibold text-white">Cómo usar el convertidor</h2>
            <ol className="space-y-3">
              {[
                { n: 1, text: "Selecciona la categoría de unidades usando los botones superiores (longitud, temperatura, velocidad, etc.)." },
                { n: 2, text: "Elige la unidad de origen en el selector izquierdo e introduce el valor que quieres convertir." },
                { n: 3, text: "Selecciona la unidad de destino en el selector derecho — el resultado aparece instantáneamente." },
                { n: 4, text: "Consulta la tabla inferior para ver el valor convertido a todas las unidades de esa categoría a la vez." },
              ].map((step) => (
                <li key={step.n} className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">{step.n}</span>
                  <p className="text-sm text-text-muted leading-relaxed">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-8 space-y-4">
            <h2 className="text-lg font-semibold text-white">Preguntas frecuentes</h2>
            {[
              {
                q: "¿Cuántas unidades incluye el convertidor?",
                a: "Más de 80 unidades repartidas en 9 categorías: longitud (12 unidades), masa/peso (10), temperatura (4), área (10), volumen (13), velocidad (7), almacenamiento digital (13), tiempo (12) y presión (8).",
              },
              {
                q: "¿Cómo se convierte la temperatura?",
                a: "La temperatura usa fórmulas algebraicas exactas, no factores lineales. Por ejemplo, de Celsius a Fahrenheit: (°C × 9/5) + 32. Se incluyen Celsius, Fahrenheit, Kelvin y Rankine.",
              },
              {
                q: "¿Qué significa la notación científica en los resultados?",
                a: "Para valores muy grandes (≥1×10¹⁵) o muy pequeños (<1×10⁻⁶), el convertidor muestra notación científica automáticamente. Por ejemplo, 1 año luz = 9.461e+15 metros.",
              },
              {
                q: "¿Es preciso para uso profesional?",
                a: "Sí. Los factores de conversión siguen los estándares internacionales SI. La precisión es de hasta 7 cifras significativas, suficiente para la mayoría de aplicaciones de ingeniería, ciencia y cotidianas.",
              },
              {
                q: "¿Puedo embeber el convertidor en mi web?",
                a: "Sí, con el iframe de la sección inferior. Es gratuito y con atribución a MACM.",
              },
            ].map((item) => (
              <div key={item.q} className="rounded-xl border border-border/20 bg-white/3 p-5">
                <h3 className="mb-2 font-medium text-white">{item.q}</h3>
                <p className="text-sm text-text-muted leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-border/20 bg-white/3 p-6">
            <h2 className="mb-2 font-semibold text-white">Integra el convertidor en tu web</h2>
            <p className="mb-4 text-sm text-text-muted">
              Puedes embeber este convertidor de unidades en cualquier web con un simple iframe.
            </p>
            <div className="mb-3 rounded-lg bg-black/40 p-3">
              <p className="mb-1 text-xs text-text-muted/60">Iframe (integración directa):</p>
              <code className="text-xs text-green-400 break-all">
                {`<iframe src="${EMBED_URL}" width="100%" height="700" style="border:none;border-radius:12px;" title="Convertidor de Unidades — miguelacm.es" loading="lazy"></iframe>`}
              </code>
            </div>
            <div className="rounded-lg bg-black/40 p-3">
              <p className="mb-1 text-xs text-text-muted/60">Enlace con atribución (recomendado para backlink):</p>
              <code className="text-xs text-green-400 break-all">
                {`<a href="${SITE_URL}" target="_blank" rel="noopener">Convertidor de unidades gratis por MACM</a>`}
              </code>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
