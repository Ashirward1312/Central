import { useEffect, useState } from "react";
import { PiArrowLeftBold, PiArrowRightBold, PiPauseBold, PiPlayBold } from "react-icons/pi";
import { Btn } from "../components/Parts";
import { Title } from "../components/Motion";
import aerial from "../Images/site/aerial.webp";
import food from "../Images/site/food.webp";
import parking from "../Images/site/parking.webp";

const SLIDES = [
  {
    image: aerial,
    title: "Shops, offices and restaurants in Kamal Vihar",
    text: "159 units across four blocks at CBD Chowk, Raipur. Possession is ready, so you can start your fit-out now.",
  },
  {
    image: food,
    title: "Space for your café, indoors and out",
    text: "Units with commercial kitchen provisions and room for outdoor seating.",
  },
  {
    image: parking,
    title: "Parking is sorted for you and your customers",
    text: "Marked car bays, a separate two-wheeler zone and wide lanes to move through.",
  },
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % SLIDES.length), 6500);
    return () => clearTimeout(timer);
  }, [playing, index]);

  const move = (step) => {
    setPlaying(false);
    setIndex((i) => (i + step + SLIDES.length) % SLIDES.length);
  };

  const slide = SLIDES[index];

  return (
    <section id="home" className="hero" aria-label="Central Avenue">
      {SLIDES.map((s, i) => (
        <img
          key={s.image}
          src={s.image}
          alt=""
          className={i === index ? "is-on" : ""}
          fetchPriority={i === 0 ? "high" : "low"}
        />
      ))}

      <div className="wrap hero__in">
        <h1 className="hero__name"><span>Central</span> <span>Avenue</span></h1>
        <div className="hero__text" key={index}>
          <Title>{slide.title}</Title>
          <p className="hero__lead">{slide.text}</p>
        </div>
        <div className="hero__btns">
          <Btn to="/contact">Enquire now</Btn>
          <Btn to="/about" variant="btn--line">See the project</Btn>
        </div>
      </div>
{/* 
      <div className="hero__ctrl">
        <span className="hero__num"><b>{index + 1}</b>/{SLIDES.length}</span>
        <span className="hero__track"><i key={index} className={playing ? "is-playing" : ""} /></span>
        <button type="button" aria-label="Previous slide" onClick={() => move(-1)}><PiArrowLeftBold /></button>
        <button type="button" aria-label={playing ? "Pause slides" : "Play slides"} onClick={() => setPlaying((p) => !p)}>
          {playing ? <PiPauseBold /> : <PiPlayBold />}
        </button>
        <button type="button" aria-label="Next slide" onClick={() => move(1)}><PiArrowRightBold /></button>
      </div> */}
    </section>
  );
}
