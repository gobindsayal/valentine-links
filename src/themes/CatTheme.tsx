"use client";

import { useState, useCallback } from "react";
import styles from "./CatTheme.module.css";

interface CatThemeProps {
  toName: string;
  fromName: string;
  message: string;
}

export default function CatTheme({ toName, fromName, message }: CatThemeProps) {
  const [screen, setScreen] = useState<"envelope" | "letter" | "accepted">(
    "envelope"
  );
  const [letterOpen, setLetterOpen] = useState(false);
  const [noTransform, setNoTransform] = useState("");

  const openLetter = useCallback(() => {
    setScreen("letter");
    // Trigger the open animation after the element mounts
    setTimeout(() => setLetterOpen(true), 50);
  }, []);

  const handleNoHover = useCallback(() => {
    const vw = window.innerWidth;
    const maxDist = Math.min(vw * 0.4, 200);
    const distance = Math.random() * maxDist + 80;
    const angle = Math.random() * Math.PI * 2;
    const moveX = Math.cos(angle) * distance;
    const moveY = Math.sin(angle) * distance;
    setNoTransform(`translate(${moveX}px, ${moveY}px)`);
  }, []);

  const handleYes = useCallback(() => {
    setScreen("accepted");
  }, []);

  return (
    <>
      {/* Google font */}
      <link
        href="https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@400..700&display=swap"
        rel="stylesheet"
      />

      <div className={styles.wrapper}>
        {/* Envelope Screen */}
        {screen === "envelope" && (
          <div className={styles.envelopeContainer} onClick={openLetter}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/themes/cat/envelope.png"
              alt="Envelope"
              className={styles.envelope}
            />
            <p className={styles.envelopeText}>
              &hearts; Letter for {toName} &hearts;
            </p>
          </div>
        )}

        {/* Letter Screen */}
        {screen === "letter" && (
          <div className={styles.letterContainer}>
            <div
              className={`${styles.letterWindow} ${letterOpen ? styles.letterWindowOpen : ""}`}
            >
              <h1 className={styles.title}>
                {toName}, will you be my Valentine?
              </h1>

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/themes/cat/cat_heart.gif"
                alt="Cat with heart"
                className={styles.cat}
              />

              <div className={styles.buttons}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/themes/cat/yes.png"
                  alt="Yes"
                  className={`${styles.btn} ${styles.yesBtn}`}
                  onClick={handleYes}
                />
                <div style={{ position: "relative" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/themes/cat/no.png"
                    alt="No"
                    className={`${styles.btn} ${styles.noBtn}`}
                    onMouseOver={handleNoHover}
                    onTouchStart={handleNoHover}
                    style={{
                      transform: noTransform,
                      transition: "transform 0.3s ease",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Accepted Screen */}
        {screen === "accepted" && (
          <div className={styles.letterContainer}>
            <div className={`${styles.letterWindow} ${styles.letterWindowOpen}`}>
              <h1 className={styles.title}>Yippeeee!</h1>

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/themes/cat/cat_dance.gif"
                alt="Cat dancing"
                className={`${styles.cat} ${styles.catFinal}`}
              />

              <div className={styles.message}>{message}</div>

              <p className={styles.finalText}>
                &mdash; With love, {fromName}
              </p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
