import { wedding } from "@/lib/wedding";

export default function Venue() {
  const { intro, places, facts } = wedding.venue;
  return (
    <section className="band" id="venue">
      <h2 className="h2">Venue &amp; stay</h2>
      <p className="sub">{intro}</p>
      <div className="rule" />
      <div className="venues">
        {places.map((p) => (
          <div className="vc" key={p.name}>
            <span className="tag">{p.tag}</span>
            <h3>{p.name}</h3>
            <p>{p.address.map((l, i) => <span key={l}>{l}{i < p.address.length - 1 && <br />}</span>)}</p>
            <a href={p.maps} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
          </div>
        ))}
      </div>
      <div className="facts">
        {facts.map((f) => (
          <div key={f.title}><b>{f.title}</b><span>{f.text}</span></div>
        ))}
      </div>
    </section>
  );
}
