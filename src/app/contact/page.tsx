import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MessageFormContainer } from "@/modules/contact";
import { RaccoonMascot } from "@/shared/components/raccoon-mascot";
import { SITE } from "@/shared/constants/site.constants";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Escríbeme para hablar de un proyecto o colaboración.",
};

export default function Page() {
  return (
    <section className="contact-page">
      <header className="contact-hero">
        <div className="contact-hero__copy">
          <span className="eyebrow">Contacto · Lima, Perú</span>
          <h1>Hablemos de tu <em>próxima idea.</em></h1>
          <p>Un proyecto, una colaboración o una buena conversación sobre tecnología. Elige el canal que te resulte más cómodo.</p>
        </div>
        <div className="contact-hero__status">
          <span className="contact-hero__dot" aria-hidden="true" />
          <div>
            <strong>Abierto a conversar</strong>
            <small>Respondo personalmente por LinkedIn.</small>
          </div>
        </div>
      </header>

      <div className="contact-layout">
        <aside className="contact-aside">
          <div className="contact-note">
            <span className="eyebrow">¿Qué tienes en mente?</span>
            <h2>Las buenas ideas empiezan con una conversación.</h2>
            <p>Cuéntame un poco de tu propuesta y encontraremos el siguiente paso.</p>
          </div>

          <div className="contact-topics" aria-label="Temas de conversación">
            <span>Desarrollo web</span>
            <span>Colaboraciones</span>
            <span>Oportunidades</span>
          </div>

          <div className="contact-aside__foot">
            <RaccoonMascot pose="writing" className="contact-note__mascot" />
            <Link className="contact-social" href={SITE.linkedIn} target="_blank" rel="noreferrer">
              <span className="contact-social__mark" aria-hidden="true">in</span>
              <span>
                <small>Escríbeme por</small>
                <strong>LinkedIn</strong>
              </span>
              <ArrowUpRight aria-hidden="true" size={17} />
            </Link>
          </div>
        </aside>

        <div className="contact-form-card">
          <div className="contact-form-card__heading">
            <span className="eyebrow">Formulario en preparación</span>
            <h2>Deja tu mensaje</h2>
            <p>El envío por correo se está configurando. Mientras tanto, LinkedIn es la vía más rápida para contactarme.</p>
          </div>
          <MessageFormContainer />
          <p className="contact-form-card__footnote">El formulario valida tu mensaje, pero todavía no lo envía por correo.</p>
        </div>
      </div>
    </section>
  );
}
