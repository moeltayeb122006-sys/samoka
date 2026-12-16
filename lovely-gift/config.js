/**
 * =====================================================================
 *  موقع محمد & إسراء الخاص | Mohamed & Esraa's Lovely Gift
 * =====================================================================
 */

window.LOVE_CONFIG = {
  // 1. الإعدادات الأساسية والأسماء
  coupleNames: {
    ar: "محمد & إسراء",
    en: "Mohamed & Esraa"
  },
  // تاريخ بداية حكايتكم: 25 أكتوبر 2026
  startDate: "2026-10-25T18:00:00",
  // رقم الواتساب بصيغة دولية عشان زر إرسال إجابات الأسئلة
  whatsappNumber: "201140707739",

  // 2. شاشة الظرف في البداية
  intro: {
    badge: { ar: "رسالة خاصة جداً لإسراء", en: "A Special Note For Esraa" },
    title: { ar: "عندك مفاجأة صغيرة يا سموكة", en: "I Made Something For You, Samoka" },
    subtitle: { ar: "اضغطي على الظرف عشان تدخلي عالمنا الصغير", en: "Tap the envelope to open our little world" },
    envelopePreview: { ar: "من محمد لإسراء ❤", en: "From Mohamed to Esraa ❤" },
    openButton: { ar: "افتحي الهدية ✨", en: "Open Your Gift ✨" },
    passcode: {
      enabled: false,
      code: "2510",
      hint: { ar: "تلميح: يوم ما بدأنا (2510)", en: "Hint: Our special day (2510)" },
      wrongMessage: { ar: "اممم، جربي تاني يا إسراء 💕", en: "Not quite, try again Esraa 💕" }
    }
  },

  // 3. رسالة البداية في الـ Hero
  hero: {
    pill: { ar: "✨ من أول لقاء في المنتزه وللأبد ✨", en: "✨ From Montazah & Forever On ✨" },
    title: { ar: "أهلاً بيكِ في عالمنا، يا أحلى إسراء", en: "Welcome to Our World, Esraa" },
    message: {
      ar: "عملتلك المكان ده عشان يفضل شايل صورنا، وفيديوهاتنا، والأغنية اللي بتفكرني بيكِ. أيوة بحب الكبدة والشاي والكورة وميسي… بس إنتِ أحلى وأغلى حاجة في حياتي كلها ❤️",
      en: "I made this space to hold our photos, videos, and favorite song. Sure, I love kebda, tea, football, and Messi… but you are the sweetest part of my entire life ❤️"
    },
    counterLabel: { ar: "حكايتنا بدأت بقى لها", en: "Our story has been going for" },
    sincePrefix: { ar: "من يوم", en: "Since" }
  },

  // 4. ألبوم الصور (10 صور حقيقية بدون نصوص على الصور)
  photos: [
    {
      id: "mem-1",
      src: "assets/photos/esraa-01-boat.jpg",
      category: "dates",
      categoryLabel: { ar: "خروجاتنا", en: "Our Dates" },
      date: "",
      title: "",
      caption: "",
      story: ""
    },
    {
      id: "mem-2",
      src: "assets/photos/esraa-02-park.jpg",
      category: "special",
      categoryLabel: { ar: "تواريخ مميزة", en: "Milestones" },
      date: "",
      title: "",
      caption: "",
      story: ""
    },
    {
      id: "mem-3",
      src: "assets/photos/esraa-03-sea.jpg",
      category: "dates",
      categoryLabel: { ar: "خروجاتنا", en: "Our Dates" },
      date: "",
      title: "",
      caption: "",
      story: ""
    },
    {
      id: "mem-4",
      src: "assets/photos/esraa-04-sunny.jpg",
      category: "cozy",
      categoryLabel: { ar: "لحظات حلوة", en: "Sweet Moments" },
      date: "",
      title: "",
      caption: "",
      story: ""
    },
    {
      id: "mem-5",
      src: "assets/photos/esraa-05-picnic.jpg",
      category: "dates",
      categoryLabel: { ar: "خروجاتنا", en: "Our Dates" },
      date: "",
      title: "",
      caption: "",
      story: ""
    },
    {
      id: "mem-6",
      src: "assets/photos/esraa-06-montazah-roses.jpg",
      category: "special",
      categoryLabel: { ar: "تواريخ مميزة", en: "Milestones" },
      date: "",
      title: "",
      caption: "",
      story: ""
    },
    {
      id: "mem-7",
      src: "assets/photos/esraa-07-smile.jpg",
      category: "cozy",
      categoryLabel: { ar: "لحظات حلوة", en: "Sweet Moments" },
      date: "",
      title: "",
      caption: "",
      story: ""
    },
    {
      id: "mem-8",
      src: "assets/photos/esraa-08-seaview.jpg",
      category: "cozy",
      categoryLabel: { ar: "لحظات حلوة", en: "Sweet Moments" },
      date: "",
      title: "",
      caption: "",
      story: ""
    },
    {
      id: "mem-9",
      src: "assets/photos/esraa-09-bouquet.jpg",
      category: "special",
      categoryLabel: { ar: "تواريخ مميزة", en: "Milestones" },
      date: "",
      title: "",
      caption: "",
      story: ""
    },
    {
      id: "mem-10",
      src: "assets/photos/esraa-10-birthday18.jpg",
      category: "special",
      categoryLabel: { ar: "تواريخ مميزة", en: "Milestones" },
      date: "",
      title: "",
      caption: "",
      story: ""
    }
  ],

  // 5. فيديوهاتنا (3 فيديوهات حقيقية بدون نصوص)
  videos: [
    {
      src: "assets/videos/video-01.mp4",
      poster: "assets/photos/esraa-06-montazah-roses.jpg",
      title: "",
      caption: ""
    },
    {
      src: "assets/videos/video-02.mp4",
      poster: "assets/photos/esraa-10-birthday18.jpg",
      title: "",
      caption: ""
    },
    {
      src: "assets/videos/video-03.mp4",
      poster: "assets/photos/esraa-03-sea.jpg",
      title: "",
      caption: ""
    }
  ],

  // 6. اختبار الذكريات (مخصص لمحمد وإسراء!)
  quiz: [
    {
      question: { ar: "أول مكان اتقابلنا فيه كان فين؟", en: "Where was the very first place we met?" },
      options: [
        { ar: "المنتزه", en: "Al Montazah" },
        { ar: "سيتي سنتر", en: "City Centre" },
        { ar: "ستانلي", en: "Stanley" }
      ],
      correctIndex: 0,
      feedbackCorrect: { ar: "صح طبعاً! المنتزه هيفضل أحلى مكان في الدنيا عشان جمعنا ❤️", en: "Yes! Montazah will forever be our special place ❤️" },
      feedbackWrong: { ar: "تؤ تؤ، إنتِ نسيتي المنتزه ولا إيه؟ 😂❤️", en: "Hey, how could you forget Montazah?! 😂❤️" }
    },
    {
      question: { ar: "إيه أكتر أكلة محمد بيحبها في الدنيا؟", en: "What is Mohamed's all-time favorite food?" },
      options: [
        { ar: "سوشي", en: "Sushi" },
        { ar: "الكبدة", en: "Kebda (Egyptian Liver)" },
        { ar: "مكرونة بشاميل", en: "Macaroni Bechamel" }
      ],
      correctIndex: 1,
      feedbackCorrect: { ar: "يا سلام عليكِ! الكبدة طبعاً مفيش كلام 😋", en: "Spot on! Kebda wins every single time 😋" },
      feedbackWrong: { ar: "لا يا سموكة، الكبدة هي التوب عندي 😋", en: "Nope, it's definitely Kebda! 😋" }
    },
    {
      question: { ar: "غيرك إنتِ، إيه أكتر 3 حاجات محمد بيحبهم؟", en: "Besides you, what are Mohamed's 3 favorite things?" },
      options: [
        { ar: "القهوة والأفلام والسباحة", en: "Coffee, movies & swimming" },
        { ar: "الشاي والكورة وميسي", en: "Tea, football & Messi" },
        { ar: "الجيمنج والسفر والنوم", en: "Gaming, travel & sleep" }
      ],
      correctIndex: 1,
      feedbackCorrect: { ar: "حافظاني صم! الشاي والكورة وميسي ⚽☕🐐", en: "You know me inside out! Tea, football & Messi ⚽☕🐐" },
      feedbackWrong: { ar: "الإجابة الصح: الشاي والكورة وميسي ⚽☕ (بس إنتِ قبلهم كلهم!)", en: "It's Tea, football & Messi ⚽☕ (and you come first!)" }
    },
    {
      question: { ar: "حكايتنا الحلوة بدأت يوم كام؟", en: "When did our story officially begin?" },
      options: [
        { ar: "25 / 10 / 2026", en: "25 / 10 / 2026" },
        { ar: "14 / 02 / 2026", en: "14 / 02 / 2026" },
        { ar: "01 / 01 / 2026", en: "01 / 01 / 2026" }
      ],
      correctIndex: 0,
      feedbackCorrect: { ar: "أحلى تاريخ في السنة كلها: 25/10/2026 🥰✨", en: "The best date on the calendar: 25/10/2026 🥰✨" },
      feedbackWrong: { ar: "التاريخ الغالي هو 25/10/2026 يا قمر 🥰", en: "Our special date is 25/10/2026 🥰" }
    }
  ],

  // 7. كروت أسئلة حوارية (تقدر تكتب إجابتها وتبعتهالك على 01140707739)
  promptCards: [
    {
      category: { ar: "أول لقاء", en: "First Meet" },
      question: { ar: "إيه أول انطباع أخدتيه عني أول ما شوفتيني في المنتزه؟", en: "What was your very first impression when we met in Montazah?" },
      note: { ar: "احكيلي بصراحة كاملة 😉", en: "Tell me with 100% honesty 😉" }
    },
    {
      category: { ar: "مشاريعنا", en: "Next Date" },
      question: { ar: "موافقة نعزم بعض على كبدة وبعدها كوباية شاي على البحر؟ ولا تختاري إيه؟", en: "Up for a Kebda date followed by tea by the sea—or what's your pick?" },
      note: { ar: "إجابتك هتتنفذ المرة الجاية 😌", en: "Your answer decides our next hangout 😌" }
    },
    {
      category: { ar: "أغنيتنا", en: "Our Song" },
      question: { ar: "حسيتي بإيه وإنتِ بتسمعي الأغنية اللي بعتهالك هنا؟", en: "How did you feel listening to the song I dedicated to you here?" },
      note: { ar: "اسمعيها الأول وبعدها اكتبيلي 💕", en: "Listen first, then tell me 💕" }
    },
    {
      category: { ar: "أسرار لطيفة", en: "Sweet Secrets" },
      question: { ar: "إيه أكتر تفصيلة فيا بتحبيها ومبتقوليش عليها كتير؟", en: "What's one thing about me you secretly love?" },
      note: { ar: "ابعتيلي الإجابة على واتساب لما تخلصي 💬", en: "Send me your answer on WhatsApp when done 💬" }
    },
    {
      category: { ar: "كورة وميسي", en: "Fun Question" },
      question: { ar: "لو ميسي جاب جون وإنتِ بتكلميني، تتوقعي هركز مع مين الأول؟ 😂", en: "If Messi scores while we're talking, who gets my attention first? 😂" },
      note: { ar: "الصح طبعاً إنتِ… بس قولي توقعك 😂⚽", en: "Obviously you… but let's hear your guess 😂⚽" }
    }
  ],

  // 8. الأغاني + تضمين Spotify
  spotifyEmbedUrl: "https://open.spotify.com/embed/track/5yYq9T3fVb4oGloo5ejkXn?utm_source=generator",
  songs: [
    {
      title: { ar: "أغنيتنا الخاصة ❤️", en: "Our Special Song ❤️" },
      artist: { ar: "إهداء من محمد لإسراء", en: "From Mohamed to Esraa" },
      cover: "assets/photos/esraa-06-montazah-roses.jpg",
      src: "assets/songs/our-song.mp3",
      demoSynth: "melody1",
      externalUrl: "https://open.spotify.com/track/5yYq9T3fVb4oGloo5ejkXn?si=D0ZbYbluSfGasIlwvDc8mg",
      dedication: {
        ar: "اسمعي الأغنية دي… كل كلمة فيها بتفكرني بيكِ يا إسراء.",
        en: "Listen to this song… every note reminds me of you, Esraa."
      }
    },
    {
      title: { ar: "أغنيتنا التانية 💕", en: "Our Second Song 💕" },
      artist: { ar: "إهداء من محمد لإسراء", en: "From Mohamed to Esraa" },
      cover: "assets/photos/esraa-02-park.jpg",
      src: "assets/songs/oudio.mp3",
      demoSynth: "melody2",
      externalUrl: "https://open.spotify.com/track/5yYq9T3fVb4oGloo5ejkXn?si=D0ZbYbluSfGasIlwvDc8mg",
      dedication: {
        ar: "كل نغمة فيها بتحكي قد إيه بحبك يا إسراء.",
        en: "Every note tells you how much I love you, Esraa."
      }
    },
    {
      title: { ar: "تحت النجوم", en: "Under Starry Skies" },
      artist: { ar: "لآخر الليل", en: "Late Night Chords" },
      cover: "assets/photos/esraa-09-bouquet.jpg",
      src: "",
      demoSynth: "melody3",
      externalUrl: "",
      dedication: {
        ar: "عشان لما نسهر نحكي في تفاصيل يومنا قبل ما تنامي.",
        en: "For our late-night talks before falling asleep."
      }
    }
  ],

  // 9. برطمان "ليه بحبك؟"
  reasons: [
    { ar: "عشان ضحكتك في المنتزه خطفت قلبي من أول يوم، ومش هتروح من بالي أبداً.", en: "Because your smile in Montazah stole my heart from day one." },
    { ar: "عشان حتى وأنا بشرب شاي وبتفرج على ميسي، بالي دايماً بيكون معاكِ يا إسراء.", en: "Because even over tea and a Messi match, my mind is always on you, Esraa." },
    { ar: "عشان طيبتك ورقتك بتخلي أصعب يوم يعدي بهدوء وابتسامة.", en: "Because your kindness and grace make even the hardest day feel peaceful." },
    { ar: "عشان وجودك بيخلي أي قعدة بسيطة — حتى لو على رصيف أو مفرش — أحلى خروجة في الدنيا.", en: "Because being with you turns the simplest hangout into my favorite memory." },
    { ar: "عشان عيونك لما بتفرح بتنسيني الدنيا وما فيها.", en: "Because when your eyes light up, nothing else in the world matters." },
    { ar: "عشان من يوم 25/10 حياتي بقى ليها طعم ومعنى تاني خالص بوجودك.", en: "Because since October 25th, life has felt warmer and brighter with you in it." }
  ],

  // 10. رسائل "افتحيها لما..."
  openWhen: [
    {
      emoji: "🥺",
      title: { ar: "افتحيها لما توحشيني", en: "Open when you miss me" },
      hint: { ar: "رسالة سريعة من محمد", en: "A quick hug from Mohamed" },
      body: {
        ar: "يا إسراء، لو بتقرأي الرسالة دي دلوقتي فإعرفي إني بفكر فيكِ أنا كمان في نفس اللحظة. كلميني أو ابعتيلي فويس نوت فوراً، أنا دايماً مستنيكِ ❤️",
        en: "Esraa, if you're reading this right now, know that I'm thinking of you too. Text or call me right away—I'm always here for you ❤️"
      }
    },
    {
      emoji: "🌧️",
      title: { ar: "افتحيها لما تكوني مضايقة", en: "Open when you're upset" },
      hint: { ar: "طبطبة في ظرف", en: "Gentle reminder for you" },
      body: {
        ar: "إنتِ غالية أوي عندي ومش بحب أشوف زعل في عينك أبداً. أي حاجة مضايقاكِ هنتكلم فيها سوا ونعديها، وهجبلك كوباية شاي وأسمعك لحد ما تضحكي من قلبك.",
        en: "You mean the world to me and I never want to see you sad. Whatever is bothering you, we'll face it together until you're smiling again."
      }
    },
    {
      emoji: "🌙",
      title: { ar: "افتحيها قبل ما تنامي", en: "Open before sleeping" },
      hint: { ar: "تصبحي على خير يا سموكة", en: "Sweet dreams, Samoka" },
      body: {
        ar: "تصبحي على ألف خير يا أحلى حاجة في يومي. نامي وإنتِ مطمنة إن فيه حد بيحبك وبيفكر فيكِ كل يوم وبيدعيلك بالخير دايماً ✨",
        en: "Goodnight to the sweetest part of my day. Sleep peacefully knowing how deeply loved you are ✨"
      }
    },
    {
      emoji: "🎂",
      title: { ar: "افتحيها لما تحبي تحتفلي", en: "Open when you want to smile" },
      hint: { ar: "فخور بيكِ دايماً", en: "Forever proud of you" },
      body: {
        ar: "كل سنة وإنتِ منورة الدنيا يا أحلى 18 سنة! أنا فخور بيكِ وبوجودك في حياتي، ويارب دايماً نحتفل بكل لحظة حلوة مع بعض 🎉❤️",
        en: "Here's to your sweetest 18th year and every milestone ahead! So proud of you and grateful to celebrate life with you 🎉❤️"
      }
    }
  ],

  footer: {
    text: { ar: "اتعمل مخصوص بكل حب لإسراء", en: "Made with all my love for Esraa" },
    signature: { ar: "محمد ❤ إسراء — من 25/10/2026 وللأبد", en: "Mohamed ❤ Esraa — Since 25/10/2026" }
  }
};
