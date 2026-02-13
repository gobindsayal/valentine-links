"use client";

import { useState, useCallback } from "react";
import styles from "./BearTheme.module.css";

interface BearThemeProps {
  toName: string;
  fromName: string;
  message: string;
}

const NO_PHRASES = [
  "No",
  "Are you sure?",
  "Really sure?",
  "Think again!",
  "Last chance!",
  "Surely not?",
  "You might regret this!",
  "Give it another thought!",
  "Are you absolutely certain?",
  "This could be a mistake!",
  "Have a heart!",
  "Don't be so cold!",
  "Change of heart?",
  "Wouldn't you reconsider?",
  "Is that your final answer?",
  "You're breaking my heart ;(",
];

export default function BearTheme({
  toName,
  fromName,
  message,
}: BearThemeProps) {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);

  const yesButtonSize = noCount * 20 + 16;

  const handleNoClick = useCallback(() => {
    setNoCount((c) => c + 1);
  }, []);

  const handleYesClick = useCallback(() => {
    setYesPressed(true);
  }, []);

  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        {yesPressed ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif"
              alt="Bear kiss"
              className={styles.bearImage}
            />
            <div className={styles.textContainer}>Yay, {toName}!!!</div>
            <div className={styles.message}>{message}</div>
            <p className={styles.fromText}>&mdash; With love, {fromName}</p>
          </>
        ) : (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://gifdb.com/images/high/cute-love-bear-roses-ou7zho5oosxnpo6k.gif"
              alt="Bear with roses"
              className={styles.bearImage}
            />
            <h1 className={styles.textContainer}>
              {toName}, will you be my Valentine?
            </h1>
            <div className={styles.buttonRow}>
              <button
                className={styles.yesButton}
                style={{ fontSize: yesButtonSize }}
                onClick={handleYesClick}
              >
                Yes
              </button>
              <button className={styles.noButton} onClick={handleNoClick}>
                {NO_PHRASES[Math.min(noCount, NO_PHRASES.length - 1)]}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
