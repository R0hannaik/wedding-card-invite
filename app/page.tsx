import Intro from "@/components/Intro";
import Petals from "@/components/Petals";
import ScratchCard from "@/components/ScratchCard";
import Countdown from "@/components/Countdown";
import Story from "@/components/Story";
import RoyalCards from "@/components/RoyalCards";
import Celebrations from "@/components/Celebrations";
import Itinerary from "@/components/Itinerary";
import Venue from "@/components/Venue";
import RsvpForm from "@/components/RsvpForm";
import { Monogram } from "@/components/art";
import { coupleNames, wedding } from "@/lib/wedding";

export default function Home() {
  const { first, second, initials } = wedding.couple;
  return (
    <>
      <Petals />
      <Intro />
      <main>
        <section className="hero" id="invite">
          <Monogram a={initials[0]} b={initials[1]} />
          <div className="deva" style={{ fontSize: 22 }}>॥ शुभ विवाह ॥</div>
          <p className="lead">With hearts full of joy, the {wedding.families} families invite you to bless the wedding of</p>
          <h1 className="names">
            {first}
            <span>&amp;</span>
            {second}
          </h1>
          <ScratchCard date={wedding.dateDigits} line={wedding.dateLine} />
          <p className="when">
            <b>{wedding.dateRange}</b>
            <br />
            {wedding.venueLine}
          </p>
          <Countdown to={wedding.weddingAt} />
          <a className="down" href="#story">scroll for the celebrations</a>
        </section>

        <Story />
        <RoyalCards />
        <Celebrations />
        <Itinerary />
        <Venue />
        <RsvpForm />
      </main>

      <footer>
        <p style={{ fontSize: 20 }}>We can’t wait to celebrate with you!</p>
        <div className="h2">{coupleNames}</div>
        <div className="deva" style={{ margin: "14px 0 6px", fontSize: 18 }}>॥ शुभ मंगल सावधान ॥</div>
        <p>With love, the {wedding.families} families</p>
      </footer>
      <a className="fab" href="#rsvp">RSVP</a>
    </>
  );
}
