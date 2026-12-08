import React from "react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { DirectAnswer } from "@/components/seo/DirectAnswer";
import { Cpu, ShieldCheck, ArrowRight } from "lucide-react";
import { Locale, getLocalizedPath } from "@/i18n";

interface AboutViewProps {
  locale?: Locale;
}

export function AboutView({ locale = "en" }: AboutViewProps) {
  const content = getAboutViewContent(locale);
  const canonicalUrl = getLocalizedPath(locale, "/about");

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        pageType="website"
        title={content.seoTitle}
        description={content.seoDesc}
        url={canonicalUrl}
        locale={locale}
        breadcrumbs={[{ label: content.breadcrumbLabel, href: canonicalUrl }]}
      />

      <Breadcrumbs items={[{ label: content.breadcrumbLabel, href: canonicalUrl }]} />

      <div className="space-y-4">
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-zinc-100">
          {content.pageTitle}
        </h1>
        <p className="text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
          {content.pageSubtitle}
        </p>
      </div>

      <DirectAnswer
        question={content.directAnswerQuestion}
        answer={content.directAnswerAnswer}
        badge={content.overviewBadge}
      />

      {/* The Problem & Our Solution */}
      <section className="space-y-4 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121215] p-6 sm:p-8 shadow-xs">
        <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-100">{content.whyBuiltTitle}</h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
          {content.whyBuiltP1}
        </p>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
          {content.whyBuiltP2} <strong>{content.whyBuiltP2Strong}</strong>
        </p>
      </section>

      {/* How it Works */}
      <section className="space-y-6">
        <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-100">{content.howWorksTitle}</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121215] p-5 shadow-xs space-y-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400">
              <Cpu className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-zinc-100">{content.engineCardTitle}</h3>
            <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed">
              {content.engineCardDesc}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121215] p-5 shadow-xs space-y-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-zinc-100">{content.privacyCardTitle}</h3>
            <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed">
              {content.privacyCardDesc}
            </p>
          </div>
        </div>
      </section>

      {/* Core Principles */}
      <section className="space-y-4 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121215] p-6 sm:p-8 shadow-xs">
        <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-100">{content.principlesTitle}</h2>
        <ul className="space-y-3 text-xs sm:text-sm text-slate-600 dark:text-zinc-400">
          <li className="flex items-start gap-2.5">
            <span className="h-2 w-2 rounded-full bg-brand-600 mt-2 shrink-0"></span>
            <span><strong>{content.p1Title}</strong> {content.p1Desc}</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="h-2 w-2 rounded-full bg-brand-600 mt-2 shrink-0"></span>
            <span><strong>{content.p2Title}</strong> {content.p2Desc}</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="h-2 w-2 rounded-full bg-brand-600 mt-2 shrink-0"></span>
            <span><strong>{content.p3Title}</strong> {content.p3Desc}</span>
          </li>
        </ul>
      </section>

      {/* Who runs it, how it is funded, how it is tested (transparency: who / how / why) */}
      <section className="space-y-4 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121215] p-6 sm:p-8 shadow-xs">
        <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-100">{content.whoTitle}</h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">{content.whoP1}</p>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">{content.whoP2}</p>
      </section>

      <section className="space-y-4 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121215] p-6 sm:p-8 shadow-xs">
        <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-100">{content.moneyTitle}</h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">{content.moneyP1}</p>
        <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-600 dark:text-zinc-400">
          <li>{content.moneyLi1}</li>
          <li>{content.moneyLi2}</li>
          <li>{content.moneyLi3}</li>
        </ul>
      </section>

      <section className="space-y-4 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121215] p-6 sm:p-8 shadow-xs">
        <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-100">{content.testTitle}</h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">{content.testP1}</p>
        <Link href="/how-it-works" className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700">
          <span>{content.testLink}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </section>

      {/* Navigation Links */}
      <div className="pt-4 flex flex-wrap gap-4 text-xs font-semibold text-brand-600 dark:text-brand-400">
        <Link href={getLocalizedPath(locale, "/audio-converter")} className="inline-flex items-center gap-1 hover:text-brand-700">
          <span>{content.linkConverter}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <Link href={getLocalizedPath(locale, "/format-guide")} className="inline-flex items-center gap-1 hover:text-brand-700">
          <span>{content.linkGuide}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <Link href={getLocalizedPath(locale, "/privacy")} className="inline-flex items-center gap-1 hover:text-brand-700">
          <span>{content.linkPrivacy}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}

function getAboutViewContent(locale: Locale) {
  switch (locale) {
    case "de":
      return {
        seoTitle: "Über BrowserConvert - Mission, Technologie & Datenschutz",
        seoDesc: "Erfahren Sie, wie BrowserConvert 100% private Audio-Konvertierung im Browser ohne Server-Uploads ermöglicht.",
        breadcrumbLabel: "Über uns",
        pageTitle: "Über BrowserConvert",
        pageSubtitle: "BrowserConvert ist ein kostenloses, modernes Web-Tool zur Konvertierung von Audioformaten und Extraktion von Ton aus Videos mit absolutem Schutz der Privatsphäre.",
        overviewBadge: "Übersicht",
        directAnswerQuestion: "Was ist BrowserConvert und wie schützt es meine Daten?",
        directAnswerAnswer: "BrowserConvert ist ein kostenloser Online-Audiokonverter, der Dateien vollständig lokal in Ihrem Webbrowser mit WebAssembly verarbeitet. Im Gegensatz zu herkömmlichen Diensten, die Audio- und Videodateien auf entfernte Server hochladen, führt BrowserConvert alle Vorgänge im RAM Ihres eigenen Geräts aus. Null Bytes Ihrer Mediendaten verlassen Ihr Gerät.",
        whyBuiltTitle: "Warum wir BrowserConvert entwickelt haben",
        whyBuiltP1: "Jahrelang bedeutete das Konvertieren von Audiodateien entweder die Installation sperriger Desktop-Programme oder das Hochladen persönlicher Aufnahmen auf ungesicherte Cloud-Server. Dies birgt erhebliche Risiken für vertrauliche Sprachmemos, Interviews, unveröffentlichte Musik oder private Videos.",
        whyBuiltP2: "Wir haben BrowserConvert aus einer klaren Überzeugung heraus gebaut:",
        whyBuiltP2Strong: "Ihre Mediendateien sollten Ihr Gerät niemals verlassen.",
        howWorksTitle: "So funktioniert die lokale Verarbeitung",
        engineCardTitle: "Verarbeitung direkt im Browser",
        engineCardDesc: "Unsere Konvertierungs-Engine nutzt WebAssembly und Web Worker, um Audiospuren lokal mit maximaler Geschwindigkeit zu kodieren.",
        privacyCardTitle: "100% Privat & Lokal",
        privacyCardDesc: "Wenn Sie eine Datei auswählen, wird kein einziges Byte über das Internet übertragen. Alles verbleibt im geschützten Speicher Ihres Geräts.",
        principlesTitle: "Unsere Grundsätze",
        p1Title: "Keine Registrierung:",
        p1Desc: "Wir fordern niemals E-Mail-Adressen, Passwörter oder Zahlungsdaten, um Audiodateien zu konvertieren.",
        p2Title: "Ehrliche Werbung:",
        p2Desc: "Ein gekennzeichnetes Werbebanner sowie eine Sponsorenseite, die sich beim Klick auf „Herunterladen“ in einem neuen Tab öffnet – darauf weisen wir direkt neben dem Button hin. Keine Fake-Download-Buttons, keine falschen Virenwarnungen und keine blockierten Downloads.",
        p3Title: "Ethisches Werkzeug:",
        p3Desc: "Fokus auf die Konvertierung eigener Mediendateien unter Wahrung von Urheberrechten.",
        linkConverter: "Audio-Konverter entdecken",
        linkGuide: "Format-Ratgeber lesen",
        whoTitle: "Wer hinter BrowserConvert steht",
        whoP1: "BrowserConvert wird von einem einzelnen unabhängigen Entwickler gebaut und betreut, der unter dem Namen BrowserConvert statt unter seinem eigenen Namen veröffentlicht. Dahinter stehen weder ein Unternehmen noch Investoren oder ein Geschäft mit Daten. Sie erreichen den Entwickler direkt unter contact@browserconvert.net – jede Nachricht wird gelesen.",
        whoP2: "Die Seite entstand als persönliches Werkzeug, um Sprachmemos und Bildschirmaufnahmen umzuwandeln, ohne sie irgendwo hochzuladen. Manche Seitentexte werden mithilfe von KI-Schreibwerkzeugen entworfen; jede Einstellung, jedes Limit und jede Aussage wird anschließend mit dem tatsächlichen Verhalten des Konverters abgeglichen, und der Konverter selbst wird vor jedem Release mit echten Dateien getestet.",
        moneyTitle: "Wie sich BrowserConvert finanziert",
        moneyP1: "Der Betrieb der Seite kostet Geld (Domain, Hosting und Bandbreite für die 32 MB große Konvertierungs-Engine). Kostenlos bleibt sie durch:",
        moneyLi1: "Ein Werbebanner unter dem Konverter, deutlich als „Sponsored“ gekennzeichnet.",
        moneyLi2: "Eine Sponsorenseite, die sich beim Klick auf „Herunterladen“ in einem neuen Tab öffnet. Darauf weisen wir neben jedem Download-Button hin, und Ihre Datei wird trotzdem ganz normal heruntergeladen.",
        moneyLi3: "Freiwillige Spenden über Ko-fi. Es gibt kein Bezahlmodell und keine gesperrten Funktionen.",
        testTitle: "Wie wir testen",
        testP1: "Jedes Release wird mit einer automatisierten Testsuite geprüft, die echte Audio- und Videodateien in Chrome konvertiert – inklusive eines Tests, der bestätigt, dass keine Dateidaten den Browser verlassen. Außerdem veröffentlichen wir gemessene Konvertierungszeiten, damit Sie wissen, was Sie auf einem typischen Laptop erwarten können.",
        testLink: "Funktionsweise und Benchmark-Ergebnisse ansehen",
        linkPrivacy: "Datenschutzerklärung lesen",
      };
    case "es":
      return {
        seoTitle: "Acerca de BrowserConvert - Misión, Tecnología y Privacidad",
        seoDesc: "Descubre cómo BrowserConvert ofrece conversión de audio 100% privada en el navegador sin subir archivos a servidores.",
        breadcrumbLabel: "Acerca de",
        pageTitle: "Acerca de BrowserConvert",
        pageSubtitle: "BrowserConvert es una herramienta web gratuita diseñada para simplificar la conversión de formatos de audio y la extracción de video manteniendo la total confidencialidad de tus archivos.",
        overviewBadge: "Resumen",
        directAnswerQuestion: "¿Qué es BrowserConvert y cómo protege tu privacidad?",
        directAnswerAnswer: "BrowserConvert es un convertidor de audio online gratuito que procesa tus archivos directamente en tu navegador. A diferencia de las herramientas tradicionales que suben tus grabaciones a servidores en la nube, BrowserConvert ejecuta todo el procesamiento localmente en la memoria de tu dispositivo. Cero bytes de tus archivos viajan a través de la red.",
        whyBuiltTitle: "Por qué creamos BrowserConvert",
        whyBuiltP1: "Durante años, convertir un archivo de audio o extraer sonido de un video requería instalar software pesado o subir grabaciones sensibles a servidores remotos. Los convertidores en la nube presentan serios riesgos de privacidad para notas de voz, entrevistas corporativas o música confidencial.",
        whyBuiltP2: "Construimos BrowserConvert con una convicción fundamental:",
        whyBuiltP2Strong: "Tus archivos nunca deberían salir de tu ordenador o teléfono.",
        howWorksTitle: "Cómo funciona el procesamiento local",
        engineCardTitle: "Motor integrado en el navegador",
        engineCardDesc: "Nuestro motor ejecuta WebAssembly dentro de la pestaña de tu navegador para ofrecer conversiones de alta fidelidad al instante sin servidores.",
        privacyCardTitle: "100% Privado y Local",
        privacyCardDesc: "Al seleccionar un archivo de video o audio, cero bytes se envían a la red. Todo el procesamiento ocurre en la memoria protegida de tu navegador.",
        principlesTitle: "Nuestros Principios Fundamentales",
        p1Title: "Sin Registro:",
        p1Desc: "Nunca te pediremos correo electrónico, contraseñas ni datos bancarios para convertir tus archivos.",
        p2Title: "Publicidad honesta:",
        p2Desc: "Un banner identificado como anuncio y una página de patrocinador que se abre en una pestaña nueva al pulsar Descargar, algo que indicamos junto al botón. Sin botones de descarga falsos, sin falsas alertas de virus y sin descargas bloqueadas.",
        p3Title: "Herramienta Ética:",
        p3Desc: "Nos enfocamos estrictamente en la conversión de archivos de propiedad del usuario con total respeto a la privacidad.",
        linkConverter: "Explorar Convertidor de Audio",
        linkGuide: "Leer Guía de Formatos",
        whoTitle: "Quién está detrás de BrowserConvert",
        whoP1: "BrowserConvert lo desarrolla y mantiene un único desarrollador independiente que publica bajo el nombre BrowserConvert en lugar de su nombre personal. No hay ninguna empresa, inversor ni negocio de datos detrás. Puedes escribir directamente al desarrollador a contact@browserconvert.net; todos los mensajes se leen.",
        whoP2: "El sitio nació como una herramienta personal para convertir notas de voz y grabaciones de pantalla sin subirlas a ningún sitio. Parte de los textos se redactan con ayuda de herramientas de escritura con IA; después, cada ajuste, límite y afirmación se comprueba con el comportamiento real del convertidor, y el propio convertidor se prueba con archivos reales antes de cada versión.",
        moneyTitle: "Cómo se financia BrowserConvert",
        moneyP1: "Mantener el sitio cuesta dinero (dominio, alojamiento y el ancho de banda del motor de conversión de 32 MB). Sigue siendo gratuito gracias a:",
        moneyLi1: "Un banner publicitario debajo del convertidor, claramente marcado como \"Sponsored\" (patrocinado).",
        moneyLi2: "Una página de patrocinador que se abre en una pestaña nueva al pulsar Descargar. Lo indicamos junto a cada botón de descarga, y tu archivo se descarga siempre con normalidad.",
        moneyLi3: "Propinas voluntarias a través de Ko-fi. No hay plan de pago ni funciones bloqueadas.",
        testTitle: "Cómo lo probamos",
        testP1: "Cada versión se verifica con un conjunto de pruebas automatizadas que convierte archivos reales de audio y video en Chrome, incluida una prueba que confirma que ningún dato del archivo sale del navegador. También publicamos velocidades de conversión medidas para que sepas qué esperar en un portátil típico.",
        testLink: "Ver cómo funciona y nuestros resultados de rendimiento",
        linkPrivacy: "Leer Política de Privacidad",
      };
    case "pt":
      return {
        seoTitle: "Sobre o BrowserConvert - Missão, Tecnologia e Privacidade",
        seoDesc: "Saiba como o BrowserConvert oferece conversão de áudio 100% privada no navegador sem uploads para servidores.",
        breadcrumbLabel: "Sobre",
        pageTitle: "Sobre o BrowserConvert",
        pageSubtitle: "O BrowserConvert é uma ferramenta web gratuita criada para simplificar a conversão de formatos de áudio e extração de vídeo com proteção total à privacidade.",
        overviewBadge: "Visão Geral",
        directAnswerQuestion: "O que é o BrowserConvert e como ele protege sua privacidade?",
        directAnswerAnswer: "O BrowserConvert é um conversor de áudio online gratuito que processa arquivos localmente no seu navegador. Diferente dos conversores tradicionais que enviam gravações para servidores na nuvem, o BrowserConvert realiza todo o processamento na memória do seu aparelho. Nenhum byte sai do seu computador.",
        whyBuiltTitle: "Por que criamos o BrowserConvert",
        whyBuiltP1: "Por anos, converter áudio ou extrair som de vídeos exigia instalar softwares pesados ou enviar gravações confidenciais para servidores na internet. Isso expõe áudios pessoais, entrevistas e músicas a riscos desnecessários.",
        whyBuiltP2: "Criamos o BrowserConvert com uma certeza simples:",
        whyBuiltP2Strong: "Seus arquivos nunca devem sair do seu computador ou celular.",
        howWorksTitle: "Como funciona o processamento local",
        engineCardTitle: "Motor no Navegador",
        engineCardDesc: "Nosso motor de conversão executa WebAssembly dentro da sua aba para entregar áudio de alta fidelidade sem servidores.",
        privacyCardTitle: "100% Privado e Local",
        privacyCardDesc: "Ao selecionar arquivos, zero bytes são transmitidos pela rede. Toda a codificação ocorre na memória do seu aparelho.",
        principlesTitle: "Nossos Princípios",
        p1Title: "Sem Cadastro:",
        p1Desc: "Nunca pediremos seu e-mail, senha ou cartões de crédito para converter áudios.",
        p2Title: "Anúncios honestos:",
        p2Desc: "Um banner identificado como anúncio e uma página de patrocinador que abre em uma nova aba quando você clica em Baixar, informada ao lado do botão. Sem botões de download falsos, sem alertas falsos de vírus e sem downloads bloqueados.",
        p3Title: "Utilidade Ética:",
        p3Desc: "Focado em permitir aos usuários converter seus próprios arquivos com segurança.",
        linkConverter: "Conhecer Conversor de Áudio",
        linkGuide: "Ler Guia de Formatos",
        whoTitle: "Quem mantém o BrowserConvert",
        whoP1: "O BrowserConvert é criado e mantido por um único desenvolvedor independente, que publica sob o nome BrowserConvert em vez do nome pessoal. Não há empresa, investidor ou negócio de dados por trás. Você pode falar diretamente com o desenvolvedor em contact@browserconvert.net, e todas as mensagens são lidas.",
        whoP2: "O site começou como uma ferramenta pessoal para converter áudios de voz e gravações de tela sem enviá-los para lugar nenhum. Parte dos textos é redigida com a ajuda de ferramentas de escrita com IA; depois, cada configuração, limite e afirmação é conferida com o comportamento real do conversor, e o próprio conversor é testado com arquivos reais antes de cada versão.",
        moneyTitle: "Como o BrowserConvert se mantém",
        moneyP1: "Manter o site no ar custa dinheiro (domínio, hospedagem e banda para o motor de conversão de 32 MB). Ele continua gratuito graças a:",
        moneyLi1: "Um banner de anúncio abaixo do conversor, claramente identificado como \"Sponsored\" (patrocinado).",
        moneyLi2: "Uma página de patrocinador que abre em uma nova aba quando você clica em Baixar. Avisamos isso ao lado de cada botão de download, e seu arquivo sempre é baixado normalmente.",
        moneyLi3: "Contribuições voluntárias pelo Ko-fi. Não existe plano pago nem recurso bloqueado.",
        testTitle: "Como testamos",
        testP1: "Cada versão é verificada com uma bateria de testes automatizados que converte arquivos reais de áudio e vídeo no Chrome, incluindo um teste que confirma que nenhum dado do arquivo sai do navegador. Também publicamos velocidades de conversão medidas para você saber o que esperar em um notebook comum.",
        testLink: "Veja como funciona e nossos resultados de benchmark",
        linkPrivacy: "Ler Política de Privacidade",
      };
    case "fr":
      return {
        seoTitle: "À propos de BrowserConvert - Mission, Technologie & Confidentialité",
        seoDesc: "Découvrez comment BrowserConvert permet la conversion audio 100% privée dans le navigateur sans aucun envoi sur serveur.",
        breadcrumbLabel: "À propos",
        pageTitle: "À propos de BrowserConvert",
        pageSubtitle: "BrowserConvert est un utilitaire web moderne et gratuit conçu pour convertir des formats audio et extraire le son de vidéos en préservant une confidentialité absolue.",
        overviewBadge: "Aperçu",
        directAnswerQuestion: "Qu'est-ce que BrowserConvert et comment protège-t-il votre vie privée ?",
        directAnswerAnswer: "BrowserConvert est un convertisseur audio en ligne gratuit qui traite les fichiers directement dans votre navigateur. Contrairement aux services traditionnels qui téléchargent vos enregistrements sur le cloud, BrowserConvert exécute l'intégralité du traitement dans la mémoire vive de votre appareil. Zéro octet n'est envoyé sur un serveur.",
        whyBuiltTitle: "Pourquoi nous avons créé BrowserConvert",
        whyBuiltP1: "Pendant des années, convertir un fichier audio nécessitait d'installer des logiciels lourds ou d'envoyer des enregistrements sensibles sur des serveurs distants. Les convertisseurs cloud présentent des risques majeurs pour vos mémos vocaux, interviews et créations musicales.",
        whyBuiltP2: "Nous avons créé BrowserConvert avec une conviction simple :",
        whyBuiltP2Strong: "Vos fichiers multimédias ne devraient jamais quitter votre ordinateur.",
        howWorksTitle: "Fonctionnement du traitement local",
        engineCardTitle: "Moteur intégré au navigateur",
        engineCardDesc: "Notre moteur utilise WebAssembly directement dans votre onglet pour délivrer des conversions instantanées de haute fidélité sans aucun serveur.",
        privacyCardTitle: "100% Privé & Local",
        privacyCardDesc: "Lorsque vous sélectionnez un fichier, aucun octet n'est transféré sur Internet. Tout le traitement se déroule dans la mémoire protégée de votre navigateur.",
        principlesTitle: "Nos principes fondateurs",
        p1Title: "Aucune inscription :",
        p1Desc: "Nous ne vous demanderons jamais votre adresse e-mail, mot de passe ou carte bancaire.",
        p2Title: "Publicité honnête :",
        p2Desc: "Une bannière clairement signalée, ainsi qu'une page sponsor qui s'ouvre dans un nouvel onglet lorsque vous cliquez sur Télécharger, ce que nous indiquons à côté du bouton. Aucun faux bouton de téléchargement, aucune fausse alerte virus et aucun téléchargement bloqué.",
        p3Title: "Outil éthique :",
        p3Desc: "Strictement conçu pour la conversion de vos propres fichiers en respectant les droits d'auteur.",
        linkConverter: "Découvrir le convertisseur audio",
        linkGuide: "Consulter le guide des formats",
        whoTitle: "Qui est derrière BrowserConvert",
        whoP1: "BrowserConvert est conçu et maintenu par un seul développeur indépendant, qui publie sous le nom BrowserConvert plutôt que sous son nom personnel. Il n'y a ni entreprise, ni investisseur, ni commerce de données derrière le site. Vous pouvez contacter directement le développeur à contact@browserconvert.net : chaque message est lu.",
        whoP2: "Le site est né d'un outil personnel pour convertir des mémos vocaux et des enregistrements d'écran sans les envoyer nulle part. Certains textes sont rédigés avec l'aide d'outils d'écriture IA ; chaque réglage, limite et affirmation est ensuite vérifié par rapport au comportement réel du convertisseur, et le convertisseur lui-même est testé avec de vrais fichiers avant chaque version.",
        moneyTitle: "Comment BrowserConvert se finance",
        moneyP1: "Faire tourner le site coûte de l'argent (nom de domaine, hébergement et bande passante pour le moteur de conversion de 32 Mo). Il reste gratuit grâce à :",
        moneyLi1: "Une bannière publicitaire sous le convertisseur, clairement marquée « Sponsored » (sponsorisé).",
        moneyLi2: "Une page sponsor qui s'ouvre dans un nouvel onglet lorsque vous cliquez sur Télécharger. Nous l'indiquons à côté de chaque bouton de téléchargement, et votre fichier se télécharge toujours normalement.",
        moneyLi3: "Des pourboires volontaires via Ko-fi. Il n'y a pas d'offre payante et aucune fonctionnalité n'est verrouillée.",
        testTitle: "Comment nous testons",
        testP1: "Chaque version est vérifiée par une suite de tests automatisés qui convertit de vrais fichiers audio et vidéo dans Chrome, y compris un test qui confirme qu'aucune donnée de fichier ne quitte le navigateur. Nous publions aussi des vitesses de conversion mesurées pour que vous sachiez à quoi vous attendre sur un ordinateur portable classique.",
        testLink: "Voir le fonctionnement et nos résultats de benchmark",
        linkPrivacy: "Lire la politique de confidentialité",
      };
    case "it":
      return {
        seoTitle: "Chi siamo - BrowserConvert, Tecnologia e Privacy",
        seoDesc: "Scopri come BrowserConvert garantisce la conversione audio 100% privata nel browser senza caricamenti su server.",
        breadcrumbLabel: "Chi siamo",
        pageTitle: "Chi siamo - BrowserConvert",
        pageSubtitle: "BrowserConvert è uno strumento web gratuito creato per convertire formati audio ed estrarre tracce video tutelando la privacy assoluta dell'utente.",
        overviewBadge: "Panoramica",
        directAnswerQuestion: "Cos'è BrowserConvert e come tutela la tua riservatezza?",
        directAnswerAnswer: "BrowserConvert è un convertitore audio online gratuito che elabora i file localmente nel tuo browser. A differenza dei convertitori tradizionali che inviano file a server remoti, BrowserConvert elabora tutto nella memoria RAM del tuo dispositivo. Zero byte vengono inviati su Internet.",
        whyBuiltTitle: "Perché abbiamo creato BrowserConvert",
        whyBuiltP1: "Per anni, convertire file audio ha richiesto l'installazione di programmi pesanti o il caricamento di registrazioni private su server cloud sconosciuti, esponendo note vocali e file personali a rischi di riservatezza.",
        whyBuiltP2: "Abbiamo sviluppato BrowserConvert con una chiara convinzione:",
        whyBuiltP2Strong: "I tuoi file non devono mai lasciare il tuo dispositivo.",
        howWorksTitle: "Come funziona l'elaborazione locale",
        engineCardTitle: "Motore integrato nel browser",
        engineCardDesc: "Il nostro motore esegue WebAssembly direttamente nella scheda del tuo browser, convertendo l'audio ad altissima velocità senza server esterni.",
        privacyCardTitle: "100% Privato e Locale",
        privacyCardDesc: "Quando selezioni un file, nessun dato viene trasmesso in rete. L'intera elaborazione avviene nella memoria protetta del tuo dispositivo.",
        principlesTitle: "I nostri principi fondamentali",
        p1Title: "Nessuna registrazione:",
        p1Desc: "Non ti chiederemo mai email, password o dati di pagamento per convertire i tuoi file.",
        p2Title: "Pubblicità onesta:",
        p2Desc: "Un banner chiaramente segnalato, più una pagina sponsor che si apre in una nuova scheda quando clicchi su Scarica, come indicato accanto al pulsante. Niente falsi pulsanti di download, finti avvisi di virus o download bloccati.",
        p3Title: "Strumento etico:",
        p3Desc: "Dedicato alla conversione dei file di proprietà dell'utente nel pieno rispetto delle norme.",
        linkConverter: "Esplora il Convertitore Audio",
        linkGuide: "Leggi la Guida ai Formati",
        whoTitle: "Chi gestisce BrowserConvert",
        whoP1: "BrowserConvert è sviluppato e mantenuto da un unico sviluppatore indipendente, che pubblica con il nome BrowserConvert invece che con il proprio nome. Non c'è alcuna azienda, investitore o commercio di dati alle spalle. Puoi contattare direttamente lo sviluppatore all'indirizzo contact@browserconvert.net: ogni messaggio viene letto.",
        whoP2: "Il sito è nato come strumento personale per convertire note vocali e registrazioni dello schermo senza caricarle da nessuna parte. Alcuni testi vengono redatti con l'aiuto di strumenti di scrittura basati sull'IA; ogni impostazione, limite e affermazione viene poi verificata rispetto al comportamento reale del convertitore, e il convertitore stesso viene testato con file reali prima di ogni rilascio.",
        moneyTitle: "Come si finanzia BrowserConvert",
        moneyP1: "Mantenere il sito ha dei costi (dominio, hosting e banda per il motore di conversione da 32 MB). Resta gratuito grazie a:",
        moneyLi1: "Un banner pubblicitario sotto il convertitore, chiaramente contrassegnato come \"Sponsored\" (sponsorizzato).",
        moneyLi2: "Una pagina sponsor che si apre in una nuova scheda quando clicchi su Scarica. Lo indichiamo accanto a ogni pulsante di download, e il tuo file viene sempre scaricato normalmente.",
        moneyLi3: "Donazioni volontarie tramite Ko-fi. Non esiste un piano a pagamento e nessuna funzione è bloccata.",
        testTitle: "Come testiamo",
        testP1: "Ogni rilascio viene verificato con una suite di test automatici che converte file audio e video reali in Chrome, incluso un test che conferma che nessun dato dei file lascia il browser. Pubblichiamo anche le velocità di conversione misurate, così sai cosa aspettarti su un normale portatile.",
        testLink: "Scopri come funziona e i nostri risultati di benchmark",
        linkPrivacy: "Leggi l'Informativa sulla Privacy",
      };
    default:
      return {
        seoTitle: "About BrowserConvert - Mission, Tech & Privacy",
        seoDesc: "Learn how BrowserConvert provides 100% private in-browser audio conversion without server storage.",
        breadcrumbLabel: "About",
        pageTitle: "About BrowserConvert",
        pageSubtitle: "BrowserConvert is a free, modern web utility built to simplify audio format conversion and video-to-audio extraction while protecting user confidentiality.",
        overviewBadge: "Overview",
        directAnswerQuestion: "What is BrowserConvert and how does it protect user privacy?",
        directAnswerAnswer: "BrowserConvert is a free online audio converter that processes files locally inside your browser. Unlike traditional converters that upload private audio and video recordings to cloud servers, BrowserConvert executes all conversion, trimming, and editing directly on your device. Zero bytes of your personal media are ever uploaded to any server.",
        whyBuiltTitle: "Why We Built BrowserConvert",
        whyBuiltP1: "For years, converting an audio file or extracting sound from a video required either installing bloated, adware-laden desktop software or uploading sensitive recordings to obscure cloud servers. Cloud-based converters present serious privacy risks: your personal voice notes, corporate interviews, unreleased music, and private family videos are uploaded over the internet, stored on third-party disks, and processed in unpredictable server environments.",
        whyBuiltP2: "We built BrowserConvert with a simple conviction:",
        whyBuiltP2Strong: "your media files should never leave your computer or phone.",
        howWorksTitle: "How On-Device Processing Works",
        engineCardTitle: "In-Browser Processing Engine",
        engineCardDesc: "Our conversion engine runs directly inside your web browser tab to deliver high-fidelity audio conversions at instant speeds without sending any files over the internet.",
        privacyCardTitle: "100% Private & Local",
        privacyCardDesc: "When you select a video or audio file, zero bytes of media content are sent over the network. All audio processing and conversion occurs entirely inside your device's protected browser memory.",
        principlesTitle: "Our Core Principles",
        p1Title: "No Registration:",
        p1Desc: "We will never ask for your email address, passwords, or credit card details to convert audio files.",
        p2Title: "Honest Ads:",
        p2Desc: "One labelled banner, plus a sponsor page that opens in a new tab when you click Download, disclosed next to the button. No fake download buttons, fake virus alerts or blocked downloads.",
        p3Title: "Ethical Utility:",
        p3Desc: "We focus strictly on converting user-owned files. We do not support downloading protected streaming media or circumventing platform rights.",
        linkConverter: "Explore Audio Converter",
        linkGuide: "Read Format Guide",
        whoTitle: "Who runs BrowserConvert",
        whoP1: "BrowserConvert is built and maintained by one independent developer who publishes under the BrowserConvert name instead of a personal name. There is no company, investor or data business behind it. You can reach the developer directly at contact@browserconvert.net, and every message is read.",
        whoP2: "The site started as a personal tool for converting voice memos and screen recordings without uploading them anywhere. Some page text is drafted with the help of AI writing tools; every setting, limit and claim is then checked against how the converter actually behaves, and the converter itself is tested with real files before each release.",
        moneyTitle: "How BrowserConvert makes money",
        moneyP1: "Running the site costs money (domain, hosting and bandwidth for the 32 MB conversion engine). It stays free through:",
        moneyLi1: "One banner ad below the converter, clearly labelled \"Sponsored\".",
        moneyLi2: "A sponsor page that opens in a new tab when you click Download. We tell you this next to every Download button, and your file always downloads normally.",
        moneyLi3: "Voluntary tips through Ko-fi. There is no paid plan and no feature is locked.",
        testTitle: "How we test",
        testP1: "Each release is checked with an automated test suite that converts real audio and video files in Chrome, including a test that confirms no file data leaves the browser. We also publish measured conversion speeds so you can see what to expect on a typical laptop.",
        testLink: "See how it works and our benchmark results",
        linkPrivacy: "Read Privacy Policy",
      };
  }
}
