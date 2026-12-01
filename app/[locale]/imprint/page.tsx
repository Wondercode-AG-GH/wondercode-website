import React from "react";
import { Metadata } from "next";
import { LegalPage } from "@/components/site/subpages/LegalPage";
import { getContent } from "@/content";
import { buildMetadata } from "@/lib/seo";
import { isLocale } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return buildMetadata({
    locale,
    path: "/imprint",
    title: locale === "de" ? "Impressum der Wondercode AG, Zürich" : "Imprint of Wondercode AG, Zurich",
    description:
      locale === "de"
        ? "Impressum der Wondercode AG, Auf der Mauer 7, 8001 Zürich: Kontakt, vertretungsberechtigte Person, Handelsregistereintrag und UID."
        : "Imprint of Wondercode AG, Auf der Mauer 7, 8001 Zurich: contact, authorised representative, commercial register entry and UID.",
  });
}

export default async function ImprintPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isGerman = locale === "de";
  const content = getContent(isGerman ? "de" : "en");
  const labels = { home: content.servicePage.breadcrumbHome, title: content.subpages.imprint };

  return (
    <LegalPage locale={isGerman ? "de" : "en"} home={labels.home} title={labels.title}>
        <div className="prose-static max-w-none">
          <h2>Angaben gemäss Art. 3 Abs. 1 Bst. s UWG und Art. 5 DSG</h2>

          <p>
            <strong>Wondercode AG</strong>
            <br />
            Auf der Mauer 7<br />
            8001 Zürich
            <br />
            Schweiz
          </p>

          <p>
            <strong>Kontakt</strong>
            <br />
            E-Mail: <a href="mailto:info@wondercode.ch">info@wondercode.ch</a>
          </p>

          <p>
            <strong>Vertretungsberechtigte Person</strong>
            <br />
            Bayram Sahin, Geschäftsführer
          </p>

          <p>
            <strong>Handelsregistereintrag</strong>
            <br />
            Handelsregisteramt des Kantons Zürich
            <br />
            UID: CHE-184.529.198
          </p>

          <h2>Haftungsausschluss</h2>

          <p>
            Die Inhalte dieser Website werden mit Sorgfalt erstellt. Wondercode
            AG übernimmt jedoch keine Gewähr für Richtigkeit, Vollständigkeit
            oder Aktualität der bereitgestellten Inhalte. Die Nutzung der
            Inhalte erfolgt auf eigene Verantwortung. Haftungsansprüche gegen
            Wondercode AG, die sich auf Schäden materieller oder ideeller Art
            beziehen, welche durch die Nutzung oder Nichtnutzung der
            dargebotenen Informationen verursacht wurden, sind grundsätzlich
            ausgeschlossen, sofern kein nachweislich vorsätzliches oder grob
            fahrlässiges Verschulden vorliegt.
          </p>

          <h2>Verweise und Links</h2>

          <p>
            Diese Website kann Links zu externen Websites Dritter enthalten. Auf
            deren Inhalte hat Wondercode AG keinen Einfluss. Für die Inhalte
            verlinkter Seiten ist stets der jeweilige Anbieter verantwortlich.
            Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf
            mögliche Rechtsverstösse überprüft. Rechtswidrige Inhalte waren zu
            diesem Zeitpunkt nicht erkennbar. Bei Bekanntwerden von
            Rechtsverletzungen werden entsprechende Links umgehend entfernt.
          </p>

          <h2>Urheberrecht</h2>

          <p>
            Sämtliche Inhalte und Gestaltungselemente dieser Website sind
            urheberrechtlich geschützt. Die Vervielfältigung, Bearbeitung,
            Verbreitung oder sonstige Nutzung ausserhalb der Grenzen des
            Urheberrechts bedarf der schriftlichen Zustimmung von Wondercode AG.
          </p>
        </div>
    </LegalPage>
  );
}
