import { useState } from "react";
import {
  PiBarbellLight, PiBriefcaseLight, PiBroomLight, PiCarLight, PiCookingPotLight, PiFireExtinguisherLight,
  PiForkKnifeLight, PiLightbulbLight, PiMotorcycleLight, PiScissorsLight, PiSecurityCameraLight,
  PiShieldCheckLight, PiSignpostLight, PiStorefrontLight, PiUmbrellaLight,
} from "react-icons/pi";
import { Banner, CallBand } from "../components/Parts";
import { Title } from "../components/Motion";
import dusk from "../Images/site/dusk.webp";
import evening from "../Images/site/evening.webp";
import food from "../Images/site/food.webp";
import front from "../Images/site/front.webp";
import parking from "../Images/site/parking.webp";

const TABS = [
  {
    id: "safety", label: "Safety", image: evening, alt: "Central Avenue lit up in the evening",
    intro: "Your shop, staff and customers are looked after through the day and after closing time.",
    items: [
      [PiSecurityCameraLight, "CCTV, day and night", "Cameras cover the common areas, entry and exit points and parking."],
      [PiShieldCheckLight, "Security staff", "Trained guards are on site during business hours."],
      [PiFireExtinguisherLight, "Fire safety", "Extinguishers, suppression systems and marked exits as per statutory norms."],
      [PiLightbulbLight, "Good lighting", "Lobbies, corridors, stairs and parking stay well lit."],
    ],
  },
  {
    id: "parking", label: "Parking", image: parking, alt: "Parking around the Central Avenue blocks",
    intro: "Customers who can park easily come back. The parking here is laid out with that in mind.",
    items: [
      [PiCarLight, "Car bays", "Clearly marked bays with smooth movement between them."],
      [PiMotorcycleLight, "Two-wheeler zone", "Separate parking for motorcycles and scooters."],
      [PiSignpostLight, "Walkways and signs", "Footpaths, drop-off points and signs show visitors the way."],
      [PiSecurityCameraLight, "Watched parking", "CCTV and security staff cover the parking zones too."],
    ],
  },
  {
    id: "dining", label: "Food and dining", image: food, alt: "Outdoor dining at Central Avenue",
    intro: "A place to eat for residents, office staff and shoppers, with units made for food businesses.",
    items: [
      [PiForkKnifeLight, "Food court", "A dedicated zone for different cuisines and quick-service brands."],
      [PiUmbrellaLight, "Outdoor seating", "Landscaped open areas where guests can sit outside."],
      [PiStorefrontLight, "Units for food brands", "Ready to fit out for restaurants, cloud kitchens and cafés."],
      [PiCookingPotLight, "Kitchen provisions", "Power, water and ventilation planned for commercial kitchens."],
    ],
  },
  {
    id: "business", label: "Business spaces", image: front, alt: "Front of a Central Avenue block",
    intro: "Different businesses need different spaces. These are the ones the buildings suit best.",
    items: [
      [PiBarbellLight, "Gyms and studios", "Large units with high ceilings and enough power for equipment."],
      [PiScissorsLight, "Salons and clinics", "Visible units with steady customer movement."],
      [PiBriefcaseLight, "Offices", "Suites with natural light for teams and client meetings."],
      [PiBroomLight, "Upkeep", "Lobbies, corridors, façades and landscaping are maintained for you."],
    ],
  },
];

export default function Amenities() {
  const [active, setActive] = useState(0);
  const tab = TABS[active];

  const onKeyDown = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const next = (active + step + TABS.length) % TABS.length;
    setActive(next);
    document.getElementById(`tab-${TABS[next].id}`)?.focus();
  };

  return (
    <main>
      <Banner title="Amenities" text="What is already in place when you take a unit at Central Avenue." image={dusk} />

      <section className="sec">
        <div className="wrap">
          <Title>The basics are taken care of</Title>
          <div className="tabs" role="tablist" aria-label="Amenities" onKeyDown={onKeyDown}>
            {TABS.map((t, i) => (
              <button
                key={t.id} id={`tab-${t.id}`} type="button" role="tab" aria-controls="tab-panel"
                aria-selected={i === active} tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="panel" id="tab-panel" role="tabpanel" aria-labelledby={`tab-${tab.id}`} key={tab.id}>
            <img src={tab.image} alt={tab.alt} />
            <div>
              <p className="lead">{tab.intro}</p>
              <ul className="feats">
                {tab.items.map(([Icon, title, text]) => (
                  <li key={title}><Icon aria-hidden="true" /><h3>{title}</h3><p>{text}</p></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CallBand />
    </main>
  );
}
