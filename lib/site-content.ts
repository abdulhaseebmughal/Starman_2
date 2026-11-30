import type { Locale, PageKey } from "@/lib/site-routes"

export type Offering = {
  title: string
  body: string
  action: string
  route: PageKey
  image: string
  imageAlt: string
}

export type DetailSection = {
  heading: string
  body: string
  items?: string[]
  tone?: "dark" | "soft"
}

export type DetailPageCopy = {
  title: string
  lead: string
  image?: string
  imageAlt?: string
  sections: DetailSection[]
  related?: Offering[]
  closing?: string
}

export type SiteCopy = {
  tagline: string
  nav: Record<"home" | "work" | "academy" | "lectures" | "about" | "insights" | "contact", string>
  buttons: Record<"book" | "explore" | "learn" | "send" | "more", string>
  menuLabel: string
  home: {
    title: string
    emphasis: string
    intro: string
    body: string
    heroAlt: string
    recognitionTitle: string
    recognitionLines: string[]
    recognitionEnd: string
    expertiseTitle: string
    expertise: { title: string; body: string }[]
    offersTitle: string
    offerings: Offering[]
    aboutTitle: string
    aboutBody: string[]
    aboutAction: string
    retreatTitle: string
    retreatBody: string
    retreatDate: string
    retreatAction: string
    closingTitle: string
    closingBody: string
  }
  pages: Record<Exclude<PageKey, "home">, DetailPageCopy>
  form: {
    name: string
    email: string
    subject: string
    subjectOptions: string[]
    message: string
    submit: string
    note: string
  }
  footer: {
    heading: string
    line: string
    contact: string
    rights: string
    academy: string
  }
}

const svImages = {
  coaching: "/images/coaching-session.webp",
  kristin: "/images/kristin-portrait.webp",
  retreat: "/images/retreat-hanhals.webp",
  lecture: "/images/lecture-kristin.webp",
}

const enImages = svImages

export const siteCopy: Record<Locale, SiteCopy> = {
  sv: {
    tagline: "Kommunikation som når ut. Och in.",
    nav: {
      home: "Hem",
      work: "Arbeta med mig",
      academy: "Starman Academy",
      lectures: "Föreläsningar",
      about: "Om Kristin",
      insights: "Insikter",
      contact: "Kontakt",
    },
    buttons: {
      book: "Boka ett samtal",
      explore: "Utforska möjligheterna",
      learn: "Lär känna mig",
      send: "Skicka meddelande",
      more: "Läs mer",
    },
    menuLabel: "Öppna meny",
    home: {
      title: "Du är inte fast i den du har",
      emphasis: "lärt dig att vara.",
      intro: "Dina erfarenheter och övertygelser och invanda beteenden har format dig till den du är idag.",
      body: "Mycket har hjälpt dig framåt. Annat kanske begränsar dig mer än du är medveten om. Jag hjälper dig att förstå dina mönster och utveckla din kommunikation. Så får du större frihet att välja hur du vill tänka och agera och leva.",
      heroAlt: "Kristin Starman tittar ut mot ett fönster med torkade blommor i ett ljust rum.",
      recognitionTitle: "Du vet vad du borde göra. Så varför gör du något annat?",
      recognitionLines: [
        "Du vet att du inte behöver ta ansvar för andras känslor. Ändå gör du det.",
        "Du vet att du kan säga nej. Ändå hör du dig själv säga ja.",
        "Du vet att du är kompetent. Ändå kan en enda kommentar få dig att tvivla.",
        "Du vet att hårdhet mot dig själv inte hjälper. Ändå är det ibland precis vad du möter dig själv med.",
      ],
      recognitionEnd: "Det är inte alltid mer kunskap du behöver. Ibland behöver du förstå vad som händer mellan det du vet och det du faktiskt gör. Det är där mitt arbete börjar.",
      expertiseTitle: "Tre sätt att skapa större handlingsfrihet",
      expertise: [
        {
          title: "Förstå dina mönster",
          body: "Vi synliggör invanda strategier och föreställningar så att du kan göra mer medvetna val.",
        },
        {
          title: "Utveckla din kommunikation",
          body: "Uttryck vad du vill och förstå dina reaktioner och bli tydligare utan att tappa relationen.",
        },
        {
          title: "Skapa medveten förändring",
          body: "Omsätt nya perspektiv i konkreta beteenden och val som håller över tid.",
        },
      ],
      offersTitle: "Vägar till utveckling",
      offerings: [
        {
          title: "Individuell coachning",
          body: "För dig som vill förstå dina mönster på djupet. Fatta mer medvetna beslut och förändra det som inte längre hjälper dig.",
          action: "Utforska coachning",
          route: "work",
          image: svImages.coaching,
          imageAlt: "Kristin i ett coachande samtal",
        },
        {
          title: "Starman Academy",
          body: "Kurser och program för dig som vill utveckla din självkännedom och bli skickligare på kommunikation.",
          action: "Upptäck Academy",
          route: "academy",
          image: svImages.kristin,
          imageAlt: "Kristin Starman i en varm och personlig miljö",
        },
        {
          title: "Retreat och upplevelser",
          body: "Ge dig själv tid att stanna upp. Tänk nytt och utforska vad som verkligen betyder något.",
          action: "Se kommande retreat",
          route: "retreat",
          image: svImages.retreat,
          imageAlt: "En liten grupp samlas för reflektion vid havet",
        },
        {
          title: "Föreläsningar",
          body: "Tankeväckande föreläsningar om kommunikation och identitet och självledarskap och förändring.",
          action: "Läs mer",
          route: "lectures",
          image: svImages.lecture,
          imageAlt: "Kristin Starman på scen vid en mikrofon",
        },
      ],
      aboutTitle: "Mer intresserad av varför du gör som du gör än av hur du borde göra.",
      aboutBody: [
        "Jag heter Kristin Starman och arbetar med kommunikation och beteenden och förändring.",
        "Som utbildare och förändringsledare och coach möter jag människor som vill förstå sig själva och andra. De vill bli tydligare i sin kommunikation och skapa förändring som håller över tid.",
        "Jag kombinerar erfarenhet från arbetslivet med kunskap inom NLP och psykosyntes. Jag har också utbildning i kommunikation och coachning. Med värme och humor och ibland lite obekväma frågor.",
      ],
      aboutAction: "Mer om Kristin",
      retreatTitle: "Ge plats åt det som är viktigt för dig.",
      retreatBody: "Små grupper och verkliga samtal och tid att lyssna på dina egna tankar. En dag med reflektion och nya perspektiv och utrymme för både allvar och skratt.",
      retreatDate: "Nyårsretreat i Hanhals  ·  6 januari 2027  ·  högst 8 deltagare",
      retreatAction: "Läs om retreatet",
      closingTitle: "Det behöver inte vara något fel för att du ska vilja förändra något.",
      closingBody: "Du behöver inte ha alla svar innan vi börjar. Berätta vad du vill utforska så börjar vi där.",
    },
    pages: {
      work: {
        title: "Du kan vara väldigt bra på att leda andra.",
        lead: "Men hur bra är du på att förstå dig själv? Coachning är för dig som vill utvecklas. Inte för att något måste vara fel.",
        image: "/hero/clean/work.png",
        imageAlt: "Kristin Starman står vid en whiteboard i ett ljust rum",
        sections: [
          {
            heading: "När de vanliga strategierna inte räcker",
            body: "Du är van att ta ansvar och lösa problem och få saker att fungera. Men ibland återkommer samma konflikter. Du tar mer ansvar än du vill eller fortsätter göra något du redan vet att du vill förändra.",
            tone: "soft",
          },
          {
            heading: "Vi arbetar med det som styr dig",
            body: "I våra samtal utforskar vi hur erfarenheter och föreställningar och invanda beteenden påverkar ditt sätt att tänka och känna och agera.",
            items: ["Självbild och begränsande föreställningar", "Gränssättning och ansvar och relationer", "Kommunikation och svåra samtal", "Återkommande beteendemönster", "Beslut och förändring och självledarskap"],
          },
          {
            heading: "Så går det till",
            body: "Vi börjar med ett samtal om vad du vill utforska och vad du hoppas få ut av vårt arbete. Därefter kommer vi överens om ett upplägg som passar dina behov och mål. Jag använder bland annat coachande samtal och NLP och psykosyntes. Coachning ersätter inte psykologisk eller medicinsk behandling.",
            tone: "dark",
          },
        ],
        closing: "Jag kommer inte att berätta vem du ska vara. Jag hjälper dig att undersöka hur du fungerar och vilka alternativ som faktiskt finns.",
      },
      academy: {
        title: "Välkommen till Starman Academy.",
        lead: "För dig som vill förstå människor bättre. Inte minst dig själv.",
        image: "/hero/clean/academy.png",
        imageAlt: "Kristin Starman föreläser i ett ljust rum",
        sections: [
          {
            heading: "Frågorna bakom våra beteenden",
            body: "Varför reagerar vi som vi gör? Varför är vissa beteenden svåra att förändra trots att vi vet att de inte hjälper oss? På Starman Academy utforskar vi tankarna och känslorna och relationerna bakom vardagen.",
            tone: "soft",
          },
          {
            heading: "Hitta din väg till utveckling",
            body: "Välj ett första steg eller fördjupa dig i ett längre sammanhang. Varje program kombinerar kunskap med reflektion och övningar och verktyg att använda i verkliga situationer.",
            items: ["Kurser och workshops för ny kunskap och konkreta verktyg", "Star Your Life: ett fördjupande grupprogram", "Retreat med tid för reflektion och nya perspektiv"],
          },
          {
            heading: "Insikt är början. Förändring märks i det du gör.",
            body: "Du behöver inte bli någon annan. Du kan utveckla din förmåga att förstå dig själv och kommunicera och välja hur du vill agera.",
            tone: "dark",
          },
        ],
        related: [
          { title: "Kurser och workshops", body: "Utforska grundläggande modeller och verktyg för vardagen.", action: "Se kurser", route: "courses", image: svImages.coaching, imageAlt: "Kristin leder ett samtal" },
          { title: "Star Your Life", body: "Arbeta med berättelser och mönster som påverkar dina val.", action: "Upptäck programmet", route: "starYourLife", image: svImages.kristin, imageAlt: "Kristin Starman" },
          { title: "Retreat", body: "Stanna upp och utforska var du befinner dig och vad du vill framåt.", action: "Läs om retreat", route: "retreat", image: svImages.retreat, imageAlt: "En grupp samlas för reflektion" },
        ],
      },
      courses: {
        title: "Kunskap som gör skillnad i vardagen.",
        lead: "Kurser och workshops för dig som vill börja utforska hur du fungerar och förstå mänskliga beteenden och kommunicera tydligare.",
        image: svImages.coaching,
        imageAlt: "Kristin i ett samtal",
        sections: [
          {
            heading: "Små steg med plats för eftertanke",
            body: "Här får du möta användbara modeller och reflektera över dina egna situationer och prova nya sätt att agera. Innehållet utgår från verkliga vardagsfrågor och omsätter teori till praktik.",
            items: ["Självkännedom och beteendemönster", "Kommunikation och relationer", "Självledarskap och förändring"],
            tone: "soft",
          },
          {
            heading: "Aktuellt innehåll och kommande datum",
            body: "Program och datum publiceras när nästa omgång är fastställd. Skriv till Kristin om du vill få information om upplägg som passar dina behov.",
            tone: "dark",
          },
        ],
        closing: "Du behöver inte kunna allt från början. Nyfikenhet räcker långt.",
      },
      starYourLife: {
        title: "Star Your Life · Storyhealing™",
        lead: "Du kan inte skriva om det som har hänt. Men du kan förändra vad det betyder för dig idag.",
        image: svImages.kristin,
        imageAlt: "Kristin Starman i ett ljust rum",
        sections: [
          {
            heading: "Från gamla berättelser till nya möjligheter",
            body: "Vi bär på berättelser om vem vi är och vad vi klarar och vad som är möjligt. En del hjälper oss framåt. Andra har vi vuxit ur men fortsätter att leva efter dem.",
            tone: "soft",
          },
          {
            heading: "Under tre månader utforskar vi bland annat",
            body: "I en mindre grupp arbetar vi med självbild och invanda mönster och berättelser som påverkar våra val. Reflektion och samtal och praktiska övningar ger utrymme att pröva nya perspektiv mellan träffarna.",
            items: ["Hur din självbild har formats", "Föreställningar och återkommande reaktioner", "Inre dialog och kommunikation och gränser", "Vad du vill ta med dig och vad du är redo att förändra"],
          },
          {
            heading: "Större frihet att välja",
            body: "Det handlar inte om att bli den bästa versionen av dig själv. Det handlar om att få större frihet att vara den människa du vill vara utan att automatiskt styras av gamla mönster.",
            tone: "dark",
          },
          {
            heading: "Nästa omgång",
            body: "Nästa start och omfattning och pris publiceras när de är beslutade. Hör av dig om du vill anmäla intresse och få information när detaljerna är klara.",
          },
        ],
        closing: "Nyfiken på nästa omgång? Berätta vad du vill utforska så återkommer Kristin med information när den finns.",
      },
      retreat: {
        title: "När gav du dig själv tid att lyssna på dina egna tankar?",
        lead: "Inte mellan två möten. Inte samtidigt som du planerar nästa vecka. Utan på riktigt.",
        image: svImages.retreat,
        imageAlt: "En liten grupp deltar i en reflekterande retreat vid havet",
        sections: [
          {
            heading: "En dag med utrymme för dig",
            body: "Mina retreat är skapade för dig som är van att ta ansvar och få saker att hända men också vill ge utrymme åt din egen utveckling. Vi varvar reflektion och samtal och upplevelsebaserade övningar och nya perspektiv.",
            tone: "soft",
          },
          {
            heading: "Nyårsretreat i Hanhals",
            body: "6 januari 2027. En heldag för att reflektera över det som varit och utforska det som är viktigt och skapa en mer medveten riktning framåt. Antalet platser är begränsat till åtta deltagare.",
            items: ["Plats: Hanhals", "Datum: 6 januari 2027", "Högst åtta deltagare"],
          },
          {
            heading: "Praktisk information",
            body: "Nyårsretreaten kostar 2 795 kr. Program och tider och vad som ingår och information om uppföljningssamtalet fylls på här när detaljerna är bekräftade. Lunch och fika får sin slutliga formulering innan sidan går live. Kontakta Kristin om du vill anmäla intresse.",
            tone: "dark",
          },
        ],
        closing: "Du behöver inte komma med färdiga mål. Det räcker med nyfikenheten att utforska var du befinner dig och vad du vill framåt.",
      },
      lectures: {
        title: "Föreläsningar som väcker tankar. Och ibland lite obekväma frågor.",
        lead: "Om kommunikation och självledarskap. Om beteenden och förändring. Med kunskap och personliga berättelser. Med humor och reflektion.",
        image: "/hero/clean/speaking.png",
        imageAlt: "Kristin Starman sitter i en soffa med sin dator",
        sections: [
          {
            heading: "Nya insikter som följer med ut ur rummet",
            body: "Vad får oss att reagera som vi gör? Hur påverkas vi av invanda föreställningar? Och hur kan vi skapa större handlingsfrihet även när livet inte blir som vi tänkt oss? Mitt mål är att publiken ska börja se på sig själva och andra med nya ögon.",
            tone: "soft",
          },
          {
            heading: "Med leendet i halsgropen",
            body: "När livet skriver om manuset. Efter min canceroperation förändrades min röst. I den här personliga föreställningen väver jag samman min berättelse med perspektiv på självbild och acceptans och kommunikation och det vi inte kan kontrollera. En föreställning om livet och förmågan att hitta nya vägar. Med plats för både skratt och allvar.",
          },
          {
            heading: "För arrangörer",
            body: "Föreläsningen anpassas efter sammanhang och målgrupp och de frågor ni vill utforska. Kontakta Kristin för att prata om format och tillgänglighet.",
            tone: "dark",
          },
        ],
      },
      about: {
        title: "Jag är intresserad av vad som får människor att fungera. Och ibland inte.",
        lead: "Jag heter Kristin Starman. Jag arbetar med kommunikation och beteenden och förändring.",
        image: "/hero/clean/about.png",
        imageAlt: "Kristin Starman med ett glas rödvin",
        sections: [
          {
            heading: "Nyfikenhet på människan",
            body: "Varför gör vi ibland tvärtemot det vi vet är bra för oss? Varför fastnar vi i gamla mönster? Och varför kan samma situation betyda helt olika saker för två personer? Jag är intresserad av vad som händer när vi börjar förstå våra egna svar.",
            tone: "soft",
          },
          {
            heading: "Kunskap och erfarenhet och nyfikenhet",
            body: "Jag arbetar som utbildare och förändringsledare och coach. Jag är certifierad NLP Trainer (INLPTA) och NLP Master Practitioner och diplomerad coach. Min utbildning omfattar bland annat psykosyntes och kommunikation och pedagogik. Jag använder gärna upplevelsebaserade övningar för att göra det som händer inom oss begripligt.",
          },
          {
            heading: "Livet följer inte alltid vårt manus",
            body: "2023 fick jag sköldkörtelcancer och genomgick en operation som förändrade min röst. Erfarenheten påverkade en stor del av min identitet och fördjupade min förståelse för självledarskap och förändring och vad vi faktiskt kan påverka. Vi behöver inte gå igenom en livskris för att börja utvecklas. Vi kan göra det av nyfikenhet och lust och för att det finns fler möjligheter än dem vi hittills sett.",
            tone: "dark",
          },
        ],
        closing: "Jag kommer inte med alla svar. Däremot kommer jag ofta med frågor som hjälper dig att se nya perspektiv.",
      },
      insights: {
        title: "Det vi tar för givet är ofta det mest intressanta att undersöka.",
        lead: "Tankar om kommunikation och självledarskap. Om beteenden och förändring. Mänskligt beteende finns överallt när vi börjar lägga märke till det.",
        image: "/hero/clean/insights.png",
        imageAlt: "Kristin Starman ler mot kameran",
        sections: [
          {
            heading: "Kommunikation och relationer",
            body: "Små missförstånd och svåra samtal och det som händer mellan människor i vardagen.",
            tone: "soft",
          },
          {
            heading: "Självbild och beteendemönster",
            body: "Perspektiv på våra invanda strategier och den inre dialogen och berättelserna vi lever efter.",
          },
          {
            heading: "Självledarskap",
            body: "Tankar om ansvar och riktning och gränser och att göra medvetna val i arbetslivet och privat.",
            tone: "soft",
          },
          {
            heading: "Förändring och nya perspektiv",
            body: "Forskning och modeller och vardagliga händelser som kan öppna för ett annat sätt att se.",
            tone: "dark",
          },
        ],
        closing: "Nya artiklar publiceras här när de är klara. Under tiden är du varmt välkommen att höra av dig med en fråga eller ett ämne du vill läsa mer om.",
      },
      contact: {
        title: "Nyfiken på vad vi skulle kunna åstadkomma?",
        lead: "Du behöver inte veta exakt vilken kurs eller vilket program eller vilket upplägg som passar dig. Berätta lite om vad du vill utforska så börjar vi där.",
        sections: [
          {
            heading: "Ett första samtal",
            body: "Skicka ett meddelande så återkommer Kristin för att prata om vad du söker och vilket nästa steg som kan passa.",
            tone: "soft",
          },
        ],
        closing: "Jag ser fram emot att höra från dig.",
      },
    },
    form: {
      name: "Namn",
      email: "Mejl",
      subject: "Vad gäller din fråga?",
      subjectOptions: ["Välj ett område", "Individuell coachning", "Starman Academy", "Föreläsning", "Retreat", "Annat"],
      message: "Meddelande",
      submit: "Skicka meddelande",
      note: "Ditt mejlprogram öppnas med meddelandet förberett. Inget skickas förrän du själv väljer att skicka det.",
    },
    footer: {
      heading: "STARMAN COMMUNICATION",
      line: "Kommunikation som når ut. Och in.",
      contact: "Skriv till Kristin",
      rights: "All rights reserved.",
      academy: "Utforska Academy",
    },
  },
  en: {
    tagline: "Communication that reaches out. And in.",
    nav: {
      home: "Home",
      work: "Work with me",
      academy: "Starman Academy",
      lectures: "Speaking",
      about: "About Kristin",
      insights: "Insights",
      contact: "Contact",
    },
    buttons: {
      book: "Start a conversation",
      explore: "Explore the possibilities",
      learn: "Meet Kristin",
      send: "Send a message",
      more: "Read more",
    },
    menuLabel: "Open menu",
    home: {
      title: "You are not stuck in who you have",
      emphasis: "learned to be.",
      intro: "Your experiences and beliefs and habits have shaped who you are today.",
      body: "Much of it has helped you move forward. Some of it may be holding you back more than you realise. I help you understand your patterns and develop your communication. That gives you more freedom to choose how you want to think and act and live.",
      heroAlt: "Kristin Starman looking toward a window with dried flowers in a bright room.",
      recognitionTitle: "You know what you should do. So why do something else?",
      recognitionLines: [
        "You know you do not have to take responsibility for how everyone else feels. And yet you do.",
        "You know you can say no. And yet you hear yourself say yes.",
        "You know you are capable. And yet one comment can make you doubt yourself.",
        "You know being hard on yourself does not help. And yet it is sometimes exactly how you respond.",
      ],
      recognitionEnd: "More information is not always what you need. Sometimes you need to understand what happens between what you know and what you actually do. That is where my work begins.",
      expertiseTitle: "Three ways to create more room to choose",
      expertise: [
        {
          title: "Understand your patterns",
          body: "We make familiar strategies and beliefs visible so you can make more conscious choices.",
        },
        {
          title: "Develop your communication",
          body: "Express what you want and understand your reactions and be clearer without losing the relationship.",
        },
        {
          title: "Create conscious change",
          body: "Turn new perspectives into practical behaviours and choices that last.",
        },
      ],
      offersTitle: "Ways to grow",
      offerings: [
        {
          title: "One to one coaching",
          body: "For you who want to understand your patterns and make more considered decisions and change what no longer helps.",
          action: "Explore coaching",
          route: "work",
          image: enImages.coaching,
          imageAlt: "Kristin in a coaching conversation",
        },
        {
          title: "Starman Academy",
          body: "Courses and programmes to develop self awareness and become more confident in communication.",
          action: "Discover the Academy",
          route: "academy",
          image: enImages.kristin,
          imageAlt: "Kristin Starman in a warm, personal setting",
        },
        {
          title: "Retreats and experiences",
          body: "Give yourself time to pause and think differently and explore what matters most.",
          action: "Explore the retreat",
          route: "retreat",
          image: enImages.retreat,
          imageAlt: "A small group gathers for reflection by the sea",
        },
        {
          title: "Speaking",
          body: "Thought provoking talks on communication and identity and self leadership and change.",
          action: "Read more",
          route: "lectures",
          image: enImages.lecture,
          imageAlt: "Kristin Starman on stage beside a microphone",
        },
      ],
      aboutTitle: "More interested in why you do what you do than in telling you what you should do.",
      aboutBody: [
        "I am Kristin Starman. My work is about communication and behaviour and change.",
        "As a trainer and change facilitator and coach I work with people who want to understand themselves and others and communicate more clearly and create change that lasts.",
        "I bring together professional experience with knowledge of NLP and psychosynthesis. I am also trained in communication and coaching. With warmth and humour and the occasional uncomfortable question.",
      ],
      aboutAction: "More about Kristin",
      retreatTitle: "Make space for what matters to you.",
      retreatBody: "Small groups and honest conversations and time to listen to your own thoughts. A day of reflection and new perspectives and room for both seriousness and laughter.",
      retreatDate: "New Year retreat in Hanhals  ·  6 January 2027  ·  maximum 8 people",
      retreatAction: "Explore the retreat",
      closingTitle: "Nothing has to be wrong for you to want something to change.",
      closingBody: "You do not need all the answers before we begin. Tell me what you would like to explore and we can start there.",
    },
    pages: {
      work: {
        title: "You may be very good at leading other people.",
        lead: "But how well do you understand yourself? Coaching is for people who want to grow. Not only for times when something is wrong.",
        image: "/hero/clean/work.png",
        imageAlt: "Kristin Starman standing by a whiteboard in a bright room",
        sections: [
          { heading: "When familiar strategies stop helping", body: "You are used to taking responsibility and solving problems and making things work. Sometimes the same conflicts keep returning. You take on more than you want or keep doing something you already know you would like to change.", tone: "soft" },
          { heading: "We explore what is shaping you", body: "In our conversations we look at how experiences and beliefs and familiar behaviours influence the way you think and feel and act.", items: ["Self image and limiting beliefs", "Boundaries and responsibility and relationships", "Communication and difficult conversations", "Recurring behavioural patterns", "Decisions and change and self leadership"] },
          { heading: "How it works", body: "We start with a conversation about what you want to explore and what you hope to get from our work. Then we agree on an approach that fits your needs and goals. My work includes coaching conversations and NLP and psychosynthesis. Coaching is not a substitute for psychological or medical treatment.", tone: "dark" },
        ],
        closing: "I will not tell you who to be. I will help you explore how you work and what other choices may be available.",
      },
      academy: {
        title: "Welcome to Starman Academy.",
        lead: "For people who want to understand others better. And themselves too.",
        image: "/hero/clean/academy.png",
        imageAlt: "Kristin Starman speaking in a bright room",
        sections: [
          { heading: "Questions behind our behaviour", body: "Why do we react the way we do? Why can some behaviours be hard to change even when we know they are not helping? At Starman Academy we explore the thoughts and feelings and relationships behind everyday life.", tone: "soft" },
          { heading: "Find your way to grow", body: "Choose a first step or go deeper in a longer programme. Every experience combines knowledge with reflection and exercises and tools for real situations.", items: ["Courses and workshops for practical tools", "Star Your Life: an in depth group programme", "Retreats with time for reflection and new perspectives"] },
          { heading: "Insight is the beginning. Change shows in what you do.", body: "You do not need to become someone else. You can develop your ability to understand yourself and communicate and choose how you want to act.", tone: "dark" },
        ],
        related: [
          { title: "Courses and workshops", body: "Explore core models and practical tools for everyday life.", action: "Explore courses", route: "courses", image: enImages.coaching, imageAlt: "Kristin leading a conversation" },
          { title: "Star Your Life", body: "Work with the stories and patterns that influence your choices.", action: "Discover the programme", route: "starYourLife", image: enImages.kristin, imageAlt: "Kristin Starman" },
          { title: "Retreat", body: "Pause and explore where you are and where you want to go.", action: "Explore the retreat", route: "retreat", image: enImages.retreat, imageAlt: "A small group gathers to reflect" },
        ],
      },
      courses: {
        title: "Knowledge that makes a difference in everyday life.",
        lead: "Courses and workshops for people who want to understand behaviour and explore how they work and communicate with greater clarity.",
        image: enImages.coaching,
        imageAlt: "Kristin in conversation",
        sections: [
          { heading: "Small steps with room to reflect", body: "Explore useful models and reflect on your own situations and try new ways of acting. The content connects ideas with practical everyday situations.", items: ["Self awareness and behavioural patterns", "Communication and relationships", "Self leadership and change"], tone: "soft" },
          { heading: "Current courses and dates", body: "Programmes and dates will be shared once the next sessions are confirmed. Contact Kristin if you would like information about an approach that fits your needs.", tone: "dark" },
        ],
        closing: "You do not have to know everything before you begin. Curiosity is a good place to start.",
      },
      starYourLife: {
        title: "Star Your Life · Storyhealing™",
        lead: "You cannot rewrite what happened. But you can change what it means to you today.",
        image: enImages.kristin,
        imageAlt: "Kristin Starman in a light room",
        sections: [
          { heading: "From old stories to new possibilities", body: "We all carry stories about who we are and what we can do and what is possible. Some help us move forward. Others are stories we have outgrown but still live by.", tone: "soft" },
          { heading: "Over three months we explore", body: "In a small group we work with self image and familiar patterns and the stories that shape our choices. Reflection and conversations and practical exercises make room to try new perspectives between sessions.", items: ["How your self image has taken shape", "Beliefs and recurring reactions", "Inner dialogue and communication and boundaries", "What you want to carry forward and what you are ready to change"] },
          { heading: "More freedom to choose", body: "This is not about becoming the best version of yourself. It is about having more freedom to be the person you want to be without old patterns automatically taking over.", tone: "dark" },
          { heading: "The next programme", body: "The next start date and format and price will be shared once confirmed. Get in touch if you would like to hear when the details are ready." },
        ],
        closing: "Curious about the next programme? Tell Kristin what you would like to explore and she will share details when they are available.",
      },
      retreat: {
        title: "When did you last give yourself time to listen to your own thoughts?",
        lead: "Not between meetings. Not while planning next week. Properly.",
        image: enImages.retreat,
        imageAlt: "A small group takes part in a reflective retreat by the sea",
        sections: [
          { heading: "A day with room for you", body: "These retreats are for people who are used to taking responsibility and getting things done and who also want to make room for their own growth. We bring together reflection and conversation and experiential exercises and new perspectives.", tone: "soft" },
          { heading: "New Year retreat in Hanhals", body: "6 January 2027. A full day to reflect on what has been and explore what matters and create a more conscious direction for what comes next. Limited to eight participants.", items: ["Location: Hanhals", "Date: 6 January 2027", "Maximum of eight participants"] },
          { heading: "Practical information", body: "The New Year retreat is 2 795 SEK. The full programme and schedule and included items and follow up conversation details will be added once confirmed. Lunch and refreshments will be described when the wording is final. Contact Kristin to register your interest.", tone: "dark" },
        ],
        closing: "You do not need to arrive with finished goals. Curiosity about where you are and where you want to go is enough.",
      },
      lectures: {
        title: "Talks that make you think. And sometimes ask the uncomfortable questions.",
        lead: "On communication and self leadership. On behaviour and change. With knowledge and personal stories. With humour and reflection.",
        image: "/hero/clean/speaking.png",
        imageAlt: "Kristin Starman on a sofa with her laptop",
        sections: [
          { heading: "Ideas that stay with you after the room", body: "What makes us react the way we do? How do familiar beliefs shape us? And how can we create more freedom to act when life does not go to plan? I want audiences to see themselves and others with fresh eyes.", tone: "soft" },
          { heading: "With a smile in my throat", body: "When life rewrites the script. After cancer surgery my voice changed. In this personal performance I bring my story together with perspectives on self image and acceptance and communication and what we cannot control. A story about life and finding new paths. With room for both laughter and seriousness." },
          { heading: "For event organisers", body: "Each talk is shaped around your context and audience and the questions you want to explore. Contact Kristin to discuss the format and availability.", tone: "dark" },
        ],
      },
      about: {
        title: "I am curious about what makes people work. And sometimes not.",
        lead: "My name is Kristin Starman. I work with communication and behaviour and change.",
        image: "/hero/clean/about.png",
        imageAlt: "Kristin Starman holding a glass of red wine",
        sections: [
          { heading: "Curiosity about people", body: "Why do we sometimes do the opposite of what we know is good for us? Why do old patterns hold on? And why can one situation mean very different things to two people? I am interested in what happens when we start to understand our own answers.", tone: "soft" },
          { heading: "Knowledge and experience and curiosity", body: "I work as a trainer and change facilitator and coach. I am a certified NLP Trainer (INLPTA) and NLP Master Practitioner and diploma qualified coach. My training includes psychosynthesis and communication and education. I use experiential exercises to make what happens within us easier to understand." },
          { heading: "Life does not always follow our script", body: "In 2023 I had thyroid cancer and underwent an operation that changed my voice. It affected a large part of my identity and deepened my understanding of self leadership and change and what we can influence. We do not need to go through a crisis to grow. We can do it out of curiosity and desire and a sense that more possibilities may be available than we have seen so far.", tone: "dark" },
        ],
        closing: "I do not come with every answer. I do come with questions that can help you see a new perspective.",
      },
      insights: {
        title: "What we take for granted is often the most interesting thing to explore.",
        lead: "Thoughts on communication and self leadership. On behaviour and change. Human behaviour is everywhere once we begin to notice it.",
        image: "/hero/clean/insights.png",
        imageAlt: "Kristin Starman smiling at the camera",
        sections: [
          { heading: "Communication and relationships", body: "Small misunderstandings and difficult conversations and the everyday moments between people.", tone: "soft" },
          { heading: "Self image and behavioural patterns", body: "Perspectives on familiar strategies and inner dialogue and the stories we live by." },
          { heading: "Self leadership", body: "Thoughts on responsibility and direction and boundaries and making conscious choices at work and in life.", tone: "soft" },
          { heading: "Change and new perspectives", body: "Research and models and ordinary moments that can open up another way of seeing.", tone: "dark" },
        ],
        closing: "New articles will appear here when they are ready. In the meantime get in touch with a question or a subject you would like to explore.",
      },
      contact: {
        title: "Curious about what we could make possible?",
        lead: "You do not need to know which course or programme or approach is right for you. Tell me a little about what you would like to explore and we can start there.",
        sections: [
          { heading: "A first conversation", body: "Send a message and Kristin will get back to you to talk about what you are looking for and what a helpful next step might be.", tone: "soft" },
        ],
        closing: "I look forward to hearing from you.",
      },
    },
    form: {
      name: "Name",
      email: "Email",
      subject: "What is your enquiry about?",
      subjectOptions: ["Choose a topic", "One to one coaching", "Starman Academy", "Speaking", "Retreat", "Something else"],
      message: "Message",
      submit: "Prepare email",
      note: "Your email app will open with your message ready. Nothing is sent until you choose to send it.",
    },
    footer: {
      heading: "STARMAN COMMUNICATION",
      line: "Communication that reaches out. And in.",
      contact: "Email Kristin",
      rights: "All rights reserved.",
      academy: "Explore the Academy",
    },
  },
}
