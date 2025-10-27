import React from "react";
import { useTranslation } from "react-i18next";
import '../styles/About.css'; // Assuming you have a CSS file for styling

export default function About() {
  const { t, i18n } = useTranslation("about");
  const isHebrew = i18n.language === "he";

  // מניח שהתוכן ב־i18n.json הוא מחרוזת (string)
  const title = t("title");
  const text = t("text");

 return (
  <div
    className={`main-text max-w-3xl mx-auto p-4 ${isHebrew ? "text-right" : "text-left"}`}
    dir={isHebrew ? "rtl" : "ltr"}
    style={{ whiteSpace: "pre-line" }}
  >
    <h1 className="text-3xl font-bold mb-6 text-center">{title}</h1>
    <p className="text-lg leading-relaxed">{text}</p>
  </div>
);

}
