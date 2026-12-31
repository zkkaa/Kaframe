import { t } from "../../core/i18n";
import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { HeroAska } from "./HeroAska";

export function Hero() {
  return (
    <>
      <section className="hero">
        <div style={{ position: "relative" } as CSSProperties}>
          <svg
            className="d"
            style={
              {
                left: "-12px",
                top: "70px",
                width: "38px",
                height: "38px",
              } as CSSProperties
            }
            viewBox="0 0 38 38"
            aria-hidden="true"
          >
            <path
              d="M8 28l8-18M18 30l10-16"
              stroke="#F2C44D"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </svg>
          <div className="pill sk">
            <svg aria-hidden="true">
              <use href="#star" style={{ "--fill": "#fff" } as CSSProperties} />
            </svg>
            {t("YOUR ONLINE PHOTOBOOTH")}
          </div>
          <h1>
            {t("Little moments,")}{" "}
            <em>
              {t("lovely frames.")}
              <svg
                viewBox="0 0 300 14"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 8c30-8 60 6 90 0s60-6 90 0 60 6 116-2"
                  stroke="#E5604C"
                  strokeWidth="4"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </em>
          </h1>
          <p className="lead">
            {t(
              "Step in, strike a pose, and capture all your favorite moments.",
            )}
          </p>
          <div className="acts">
            <Link className="btn sk" to="/solo">
              {t("Enter the booth →")}
            </Link>
            <a className="lnk" href="#how">
              {t("How it works")}
            </a>
          </div>
        </div>
        <div className="sw0">
          <div className="stage hs">
            <div className="hs-win" aria-hidden="true" />
            <div id="hero">
              <HeroAska />
            </div>
            <img className="hero-strip back" src="/art/strip.webp" alt="" />
            <img className="hero-strip" src="/art/strip.webp" alt="" />
            <img className="hs-cam" src="/art/elements/retro-01.webp" alt="" />
            {[
              "deco-02 s1",
              "deco-03 s2",
              "deco-01 s3",
              "deco-02 s4",
              "deco-03 s5",
            ].map((x) => {
              const [file, pos] = x.split(" ");
              return (
                <img
                  key={pos}
                  className={`hs-fx ${pos}`}
                  src={`/art/elements/${file}.webp`}
                  alt=""
                />
              );
            })}
            <div className="bubble sk">
              {t("Hi! I’m Aska")}{" "}
              <span style={{ color: "var(--coral)" } as CSSProperties}>♥</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
