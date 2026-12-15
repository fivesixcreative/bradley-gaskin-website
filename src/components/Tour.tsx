import Script from "next/script";

// Bandsintown widget, exactly as configured for Bradley's current site.
export default function Tour() {
  return (
    <section id="tour" className="scroll-mt-20 bg-black px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-title text-5xl leading-none md:text-6xl">Tour Dates</h2>
        <div className="mt-10">
          <a
            className="bit-widget-initializer"
            data-artist-name="id_1372949"
            data-app-id="36b62e7bd68ec9adb922dfdaed951d6f"
            data-background-color="rgba(0,0,0,1)"
            data-text-color="rgba(255,255,255,1)"
            data-bit-logo-color="rgba(255,255,255,1)"
            data-separator-color="rgba(255,255,255,1)"
            data-font="Arial Black"
          />
        </div>
      </div>
      <Script src="https://widgetv3.bandsintown.com/main.min.js" charSet="utf-8" strategy="lazyOnload" />
    </section>
  );
}
