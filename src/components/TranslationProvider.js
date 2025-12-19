"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { NextIntlClientProvider } from "next-intl";

// Import all locale files
import enMessages from "../locales/en.json";
import frMessages from "../locales/fr.json";
import arMessages from "../locales/ar.json";
import hiMessages from "../locales/hi.json";
import afMessages from "../locales/af.json";
import ptMessages from "../locales/pt.json";
import swMessages from "../locales/sw.json";
import zuMessages from "../locales/zu.json";
import filMessages from "../locales/fil.json";
import nlMessages from "../locales/nl.json";
import esMessages from "../locales/es.json";
import bnMessages from "../locales/bn.json";
import deMessages from "../locales/de.json";
import idMessages from "../locales/id.json";
import jaMessages from "../locales/ja.json";
import mrMessages from "../locales/mr.json";
import ruMessages from "../locales/ru.json";
import teMessages from "../locales/te.json";
import trMessages from "../locales/tr.json";
import viMessages from "../locales/vi.json";
import zhMessages from "../locales/zh.json";
import stMessage from "../locales/st.json";
import pcmMessage from "../locales/pcm.json";
import taMessages from "../locales/ta.json";
import roMessage from "../locales/ro.json";
import plMessage from "../locales/pl.json";
import ukMessage from "../locales/uk.json";
import itMessage from "../locales/it.json";
import koMessage from "../locales/ko.json";
import thMessage from "../locales/th.json";

// Context to share locale + setter
const TranslationContext = createContext();

export const useTranslationContext = () => useContext(TranslationContext);

export default function TranslationProvider({ children }) {
  // Default: English
  const [locale, setLocale] = useState("en");
  const [messages, setMessages] = useState(enMessages);

  // Update messages when locale changes
  useEffect(() => {
    switch (locale) {
      case "fr":
        setMessages(frMessages);
        break;
      case "ar":
        setMessages(arMessages);
        break;
      case "hi":
        setMessages(hiMessages);
        break;
      case "es":
        setMessages(esMessages);
        break;
      case "af":
        setMessages(afMessages);
        break;
      case "bn":
        setMessages(bnMessages);
        break;
      case "de":
        setMessages(deMessages);
        break;
      case "id":
        setMessages(idMessages);
        break;
      case "ja":
        setMessages(jaMessages);
        break;
      case "mr":
        setMessages(mrMessages);
        break;
      case "pt":
        setMessages(ptMessages);
        break;
      case "ru":
        setMessages(ruMessages);
        break;
      case "sw":
        setMessages(swMessages);
        break;
      case "te":
        setMessages(teMessages);
        break;
      case "tr":
        setMessages(trMessages);
        break;
      case "vi":
        setMessages(viMessages);
        break;
      case "zh":
        setMessages(zhMessages);
        break;
      case "zu":
        setMessages(zuMessages);
        break;
      case "st":
        setMessages(stMessage);
        break;
      case "pcm":
        setMessages(pcmMessage);
        break;
      case "ta":
        setMessages(taMessages);
        break;
      case "ro":
        setMessages(roMessage);
        break;
      case "pl":
        setMessages(plMessage);
        break;
      case "uk":
        setMessages(ukMessage);
        break;
      case "it":
        setMessages(itMessage);
        break;
      case "ko":
        setMessages(koMessage);
        break;
      case "th":
        setMessages(thMessage);
        break;
      case "fil":
        setMessages(filMessages);
        break;
      case "nl":
        setMessages(nlMessages);
        break;
      default:
        setMessages(enMessages);
    }
  }, [locale]);

  return (
    <TranslationContext.Provider value={{ locale, setLocale }}>
      <NextIntlClientProvider locale={locale} messages={messages}>
        {children}
      </NextIntlClientProvider>
    </TranslationContext.Provider>
  );
}
