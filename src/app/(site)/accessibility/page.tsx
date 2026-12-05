import { PageIntro } from "@/components/bits";

export const metadata = { title: "Accessibility" };

export default function AccessibilityPage() {
  return (
    <div className="wrap prose" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="Access"
        title="The desk should be readable."
        lede="Yearmark uses stone and olive with a written point table, not colour alone, to show a lifestyle score."
      />
      <ul>
        <li>A skip link jumps to the main content.</li>
        <li>Form fields have visible labels. Errors sit in an alert above the form.</li>
        <li>Focus is outlined in olive.</li>
        <li>The theme can follow the system or be switched between limestone and night stone. The choice stays in this browser.</li>
        <li>Tables repeat the rule in words, so a mark is not only a colour chip.</li>
        <li>Motion is limited when the browser asks for reduced motion. The stamp does not tilt in that case.</li>
        <li>Pages can be printed without the navigation bars.</li>
      </ul>
      <p>If a control is hard to use, send a note from the contact page and name the screen.</p>
    </div>
  );
}
