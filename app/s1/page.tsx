import { AquariumCanvas } from "@/components/features/AquariumCanvas";

export default function ScreenOnePage() {
  return (
    <main className="screen">
      <header className="screenHeader">
        <div>
          <p className="screenTag">S1</p>
          <h1>Interactive Aquarium</h1>
        </div>
        <p className="screenHint">Click the top-left filter switch and the blue fish.</p>
      </header>
      <section className="tankViewport">
        <AquariumCanvas />
      </section>
    </main>
  );
}
