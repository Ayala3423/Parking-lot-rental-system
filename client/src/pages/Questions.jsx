import React from "react";
import { useTranslation } from "react-i18next";
import * as Accordion from '@radix-ui/react-accordion';
import '../styles/Questions.css'; // Assuming you have a CSS file for styling

export default function FAQ() {
  const { t, i18n } = useTranslation("faq");
  const isHebrew = i18n.language === "he";
  const items = t("items", { returnObjects: true });

  console.log('items:', items);
  console.log('typeof items:', typeof items);
  console.log('Array.isArray(items):', Array.isArray(items));

  return (
    <div className={`faq-container ${isHebrew ? "text-right" : "text-left"}`} dir={isHebrew ? "rtl" : "ltr"}>
      <h2 className="text-2xl font-bold mb-4 text-center">{t("title")}</h2>
      <Accordion.Root type="multiple" className="space-y-2">
        {items.map((faq, index) => (
          <Accordion.Item
            key={index}
            value={`item-${index}`}
            className="radix-accordion-item"
          >
            <Accordion.Header>
              <Accordion.Trigger className="radix-accordion-trigger">
                {faq.q}
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="radix-accordion-content">
              {faq.a}
            </Accordion.Content>
          </Accordion.Item>

        ))}
      </Accordion.Root>
    </div>
  );
}
