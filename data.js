// ============================================================
// ROOTS OF INDIA — data.js
// Comprehensive cultural data source
// ============================================================

const RootsData = {

  // ─── QUIZ QUESTIONS ────────────────────────────────────────
  quiz: [
    { q: "Which gharana of Kathak is known for the 'Tatkaar' footwork style?", options: ["Lucknow Gharana", "Jaipur Gharana", "Benaras Gharana", "Raigarh Gharana"], answer: 1 },
    { q: "Madhubani painting originates from which state?", options: ["Rajasthan", "Gujarat", "Bihar", "Odisha"], answer: 2 },
    { q: "The 'Carnatic' music system is primarily associated with which region?", options: ["North India", "South India", "East India", "West India"], answer: 1 },
    { q: "Which classical dance form uses 'Mudras' (hand gestures) most elaborately?", options: ["Bharatanatyam", "Kathak", "Kuchipudi", "Odissi"], answer: 0 },
    { q: "Banarasi saree is woven in which city?", options: ["Jaipur", "Varanasi", "Lucknow", "Surat"], answer: 1 },
    { q: "The Dhrupad style of singing belongs to which music tradition?", options: ["Carnatic", "Hindustani", "Folk", "Tribal"], answer: 1 },
    { q: "Warli art is a folk painting tradition from which state?", options: ["Rajasthan", "Maharashtra", "West Bengal", "Assam"], answer: 1 },
    { q: "Which instrument is central to Hindustani classical music?", options: ["Veena", "Mridangam", "Sitar", "Nadaswaram"], answer: 2 },
    { q: "Phulkari embroidery is associated with which state?", options: ["Punjab", "Haryana", "Himachal Pradesh", "Jammu & Kashmir"], answer: 0 },
    { q: "The 'Thumri' genre of Indian classical music was popularized by which gharana?", options: ["Agra Gharana", "Patiala Gharana", "Benaras Gharana", "Rampur-Sahaswan Gharana"], answer: 2 }
  ],

  // ─── MAP REGIONS ───────────────────────────────────────────
  regions: [
    { id: "north", label: "North India", states: ["Punjab", "Haryana", "Himachal Pradesh", "Uttarakhand", "Uttar Pradesh", "Delhi", "J&K"], color: "#E07B54" },
    { id: "south", label: "South India", states: ["Tamil Nadu", "Kerala", "Karnataka", "Andhra Pradesh", "Telangana"], color: "#C4522A" },
    { id: "east", label: "East India", states: ["West Bengal", "Bihar", "Jharkhand", "Odisha"], color: "#D4A84B" },
    { id: "west", label: "West India", states: ["Rajasthan", "Gujarat", "Maharashtra", "Goa"], color: "#8B6914" },
    { id: "central", label: "Central India", states: ["Madhya Pradesh", "Chhattisgarh"], color: "#B85C38" },
    { id: "northeast", label: "North East India", states: ["Assam", "Manipur", "Meghalaya", "Nagaland", "Mizoram", "Tripura", "Arunachal Pradesh", "Sikkim"], color: "#6B8F3E" }
  ],

  // ─── CATEGORIES ────────────────────────────────────────────
  categories: [

    // ══════════════════════════════════════════════════════════
    // FOLK ART
    // ══════════════════════════════════════════════════════════
    {
      id: "folk-art",
      label: "Folk Art",
      icon: "🎨",
      color: "#C4522A",
      description: "India's folk art traditions are a living tapestry of spiritual expression, community storytelling, and ancestral wisdom painted across every surface imaginable.",
      topics: [
        {
          id: "madhubani",
          title: "Madhubani Painting",
          region: "east",
          state: "Bihar",
          summary: "Madhubani (Mithila) painting is a centuries-old art from the Mithila region of Bihar. Originally painted on mud walls of homes, it depicts nature, mythology, and social events.",
          emoji: "🖌️",
          tags: ["Bihar", "Mithila", "Ritual", "Nature"],
          subtopics: [
            { title: "Bharni Style", content: "Characterized by filled-in bold colours, this style depicts gods, goddesses, and religious themes. The figures are outlined and filled with bright primary colours with no space left blank." },
            { title: "Kachni Style", content: "Uses fine line work with single or double line outlines. Minimal colours, focusing on intricate geometric patterns and hatch-fills. Demands extreme precision from the artist." },
            { title: "Tantrik Style", content: "Depicts tantric deities such as Kali and Durga with occult symbolism. The palette is deep and saturated, and the forms are powerful and dramatic." },
            { title: "Godna Style", content: "Inspired by tattoo patterns (Godna) traditionally made on the body. Uses bold black outlines on terracotta or white backgrounds with dotted textures." },
            { title: "Kohbar Style", content: "Painted traditionally in bridal chambers (Kohbar Ghar), this style features lotus flowers, bamboo groves, and fish — all fertility symbols." }
          ]
        },
        {
          id: "warli",
          title: "Warli Painting",
          region: "west",
          state: "Maharashtra",
          summary: "Originating from the Warli tribe of Maharashtra, these paintings use simple geometric shapes — circles, triangles, and squares — to depict daily life, harvests, and community rituals.",
          emoji: "🌾",
          tags: ["Maharashtra", "Tribal", "Geometric", "Ritual"],
          subtopics: [
            { title: "Tarpa Dance Motif", content: "The most iconic Warli motif — circles of people dancing around a central Tarpa (wind instrument) player. It symbolises community celebration and harvest." },
            { title: "Wedding Scene (Lagna Warli)", content: "Ceremonial paintings made for weddings. Features the goddess Palghat (Palaghata) who is central to marital rituals, surrounded by intricate geometric borders." },
            { title: "Nature & Wildlife", content: "Trees, animals, birds, fish, and rivers are common subjects. Drawn with white pigment (rice paste) on a mud/cow-dung coated surface." }
          ]
        },
        {
          id: "pattachitra",
          title: "Pattachitra",
          region: "east",
          state: "Odisha & West Bengal",
          summary: "Pattachitra (cloth painting) is a classical visual art rooted in Hindu mythology, primarily depicting Lord Jagannath and stories from the Mahabharata and Ramayana.",
          emoji: "📜",
          tags: ["Odisha", "West Bengal", "Classical", "Mythology"],
          subtopics: [
            { title: "Odisha Pattachitra", content: "Characterised by bold lines, intricate border designs called 'Nali', and natural colours from stone, conch shells, and vegetables. Often depicts the Jagannath Trinity." },
            { title: "Bengal Patachitra (Kalighat)", content: "Originating near Kalighat temple in Kolkata, these bold, expressive paintings evolved into social commentary. Pat figures have elongated faces and thick outlines." },
            { title: "Tala Pattachitra", content: "Miniature paintings on dried palm leaves (Tala). Scenes are incised with a stylus and highlighted with lamp black. A dying tradition preserved by a handful of families." }
          ]
        },
        {
          id: "gond",
          title: "Gond Art",
          region: "central",
          state: "Madhya Pradesh",
          summary: "Gond art comes from the Gondi people, one of India's largest Adivasi communities. The art uses dots and dashes to fill animals, trees, and deities, creating vibrant textural compositions.",
          emoji: "🌿",
          tags: ["Madhya Pradesh", "Tribal", "Adivasi", "Nature"],
          subtopics: [
            { title: "Jangarh Singh Shyam Style", content: "The founder of modern Gond art used acrylic on paper and canvas. His work brought Gond to international galleries. Characterised by dense dot-and-dash textures on stylised animals." },
            { title: "Digital & Contemporary Gond", content: "Third-generation Gond artists now work in digital media, using Adobe Illustrator while preserving traditional visual grammar of dot-matrix textures and mythological subjects." }
          ]
        },
        {
          id: "tanjore",
          title: "Tanjore Painting",
          region: "south",
          state: "Tamil Nadu",
          summary: "Tanjore (Thanjavur) painting is a classical South Indian art characterised by rich vivid colours, compact composition, and use of gold foil, semi-precious stones, and glass beads.",
          emoji: "✨",
          tags: ["Tamil Nadu", "Classical", "Gold Foil", "Devotional"],
          subtopics: [
            { title: "Navagraha Theme", content: "Depictions of the nine planetary deities arranged in celestial order. Commissioned for temples and home shrines. Gold foil dominates the jewellery and halo sections." },
            { title: "Dashavatara", content: "The ten avatars of Vishnu depicted in one grand panel. Each avatar has its characteristic colour, weapon, and vehicle, all rendered in vivid contrast." },
            { title: "Krishna Leela", content: "Scenes from Krishna's life — playing the flute on Kalindi banks, lifting Govardhan hill, or dancing Raas with gopis — are the most popular Tanjore subjects." }
          ]
        },
        {
          id: "phad",
          title: "Phad Painting",
          region: "west",
          state: "Rajasthan",
          summary: "Phad is a large-format scroll painting from Rajasthan, traditionally depicting the story of the folk deity Devnarayan. It is a portable temple, used by itinerant priests called Bhopas.",
          emoji: "📖",
          tags: ["Rajasthan", "Scroll", "Epic", "Narrative"],
          subtopics: [
            { title: "Devnarayan Phad", content: "The most sacred and long-form Phad (up to 30 feet). Depicts the entire life story of Devnarayan, a Gujjar folk deity. Painted only by the Joshi family of Shahpura, Bhilwara." },
            { title: "Pabuji Phad", content: "Depicts the life of Pabuji, a Rajput warrior-deity. Shorter and more accessible, it is performed with singing and kerosene lamps during all-night Bhopa performances." }
          ]
        },
        {
          id: "kalamkari",
          title: "Kalamkari",
          region: "south",
          state: "Andhra Pradesh",
          summary: "Kalamkari (kalam = pen, kari = work) is a hand-painted or block-printed cotton textile art depicting mythological narratives. Two distinct styles exist: Srikalahasti and Machilipatnam.",
          emoji: "🖊️",
          tags: ["Andhra Pradesh", "Textile", "Natural Dyes", "Mythology"],
          subtopics: [
            { title: "Srikalahasti Style", content: "Entirely hand-drawn using a bamboo pen dipped in fermented jaggery and water. Features temple themes — yalis, lotus, scenes from Ramayana and Mahabharata." },
            { title: "Machilipatnam Style", content: "Uses carved wooden blocks for printing. Influenced by Persian motifs due to Mughal patronage. Features floral patterns, paisleys, and bold geometric borders." }
          ]
        },
        {
          id: "pichwai",
          title: "Pichwai Painting",
          region: "west",
          state: "Rajasthan",
          summary: "Pichwai (Sanskrit: pich = back, wai = hanging) are large devotional paintings hung behind the idol of Shrinathji at Nathdwara temple. Each depicts a specific festival or season.",
          emoji: "🌺",
          tags: ["Rajasthan", "Devotional", "Nathdwara", "Temple Art"],
          subtopics: [
            { title: "Sharad Purnima Pichwai", content: "Depicts the full moon night of Sharad Purnima when Krishna danced the Maha Raas. Hundreds of gopis surround Krishna under a luminous moon, rendered in silver and white." },
            { title: "Lotus Pichwai", content: "An entire composition of blooming lotuses in the lake of Vrindavan. Used during the Pavitra Ekadashi festival. Intense blue and pink dominate the composition." }
          ]
        },
        {
          id: "miniature",
          title: "Mughal Miniature",
          region: "north",
          state: "Delhi / Rajasthan",
          summary: "Mughal miniature paintings emerged from the ateliers (karkhanas) of Mughal emperors blending Persian, Indian, and later European techniques. Akbar, Jahangir, and Shah Jahan were great patrons.",
          emoji: "🔍",
          tags: ["North India", "Mughal", "Persian Influence", "Court Art"],
          subtopics: [
            { title: "Akbari School", content: "Bold, vigorous, and narrative. Large battle scenes, court scenes, and illustrations of the Hamzanama and Akbarnama. Multiple artists collaborated on single pages." },
            { title: "Jahangiri School", content: "Jahangir insisted on naturalistic accuracy. Unprecedented scientific study of birds, plants, and animals. European influence visible in portraiture and perspective." },
            { title: "Rajput Miniature", content: "Developed parallel to Mughal painting in Rajput courts of Mewar, Bundi, Kishangarh, and Kangra. More lyrical, symbolic, and emotionally intense. Famous for Radha-Krishna bhakti themes." }
          ]
        },
        {
          id: "rangoli",
          title: "Rangoli / Kolam",
          region: "west",
          state: "Pan-India",
          summary: "Rangoli (North India) and Kolam (South India) are floor paintings made at thresholds and courtyards using rice flour, dry colours, or flower petals. They mark auspicious occasions and are redrawn daily.",
          emoji: "🌸",
          tags: ["Pan-India", "Ritual", "Daily Practice", "Geometric"],
          subtopics: [
            { title: "Kolam (Tamil Nadu)", content: "Drawn with rice flour every morning to invite prosperity and feed insects. Complex dot-matrix patterns (Pulli Kolam) require months to master. Some take hours to complete." },
            { title: "Rangoli (Rajasthan / Gujarat)", content: "Uses coloured powder, dry flowers, and pulses. More free-form than Kolam. Large competition-scale Rangolis drawn during Diwali can span 30–40 feet." },
            { title: "Alpana (West Bengal)", content: "Drawn with rice-paste on red-clay floors. Features conch shells, fish, lotus, and footprints of Lakshmi. Integral to Durga Puja and Kali Puja rituals." }
          ]
        }
      ]
    },

    // ══════════════════════════════════════════════════════════
    // DANCE
    // ══════════════════════════════════════════════════════════
    {
      id: "dance",
      label: "Dance",
      icon: "💃",
      color: "#8B2E8B",
      description: "India's classical and folk dances are languages unto themselves — each gesture, each footfall a word in an ancient conversation between devotee and divine.",
      topics: [
        {
          id: "bharatanatyam",
          title: "Bharatanatyam",
          region: "south",
          state: "Tamil Nadu",
          summary: "The oldest and most widely performed classical dance of India, originating in the temples of Tamil Nadu. Characterised by fixed upper torso, bent knees (Araimandi), and expressive gestures.",
          emoji: "🙏",
          tags: ["Tamil Nadu", "Classical", "Temple Dance", "Devadasi"],
          subtopics: [
            { title: "Nritta (Pure Dance)", content: "Non-representational sequences of footwork and body movements performed to rhythmic syllables (Jati) and musical notes. Showcases technical mastery and physical precision." },
            { title: "Nritya (Expressive Dance)", content: "Combines movement with expression (abhinaya) to interpret a song's meaning. Uses the 108 Karanas described in Natya Shastra and the 64 principal Mudras." },
            { title: "Natya (Drama)", content: "Full dramatic representation combining dance, acting, and music to tell a complete story or mythological episode. An entire solo production is called Margam." },
            { title: "Margam Structure", content: "The traditional concert format: Alaripu → Jatiswaram → Shabdam → Varnam → Padam → Tillana → Mangalam. The Varnam is the centrepiece — technically demanding and emotionally rich." }
          ]
        },
        {
          id: "kathak",
          title: "Kathak",
          region: "north",
          state: "Uttar Pradesh / Rajasthan",
          summary: "Kathak, deriving from 'Katha' (story), is the premier classical dance of North India. It uniquely blends Hindu devotional storytelling with Persian court elegance — product of centuries of Hindu-Muslim syncretism.",
          emoji: "🌀",
          tags: ["North India", "Classical", "Mughal Influence", "Storytelling"],
          subtopics: [
            { title: "Jaipur Gharana", content: "Founded by Bhanuji, associated with Rajput court patronage. Emphasises vigorous footwork (Tatkaar), powerful spins (Chakkar), and masculine energy. Preserves ancient temple-dance character. Notable exponents: Lachhu Maharaj, Kundanlal Gangani." },
            { title: "Lucknow Gharana", content: "Founded by Ishwari Prasad, it flourished under Nawabi patronage of Wajid Ali Shah. Emphasises grace, sensuality, and expressiveness (Abhinaya). Delicate hand gestures (Gat-nikas) and romantic thumris. Notable exponents: Birju Maharaj, Shambhu Maharaj." },
            { title: "Benaras Gharana", content: "Deeply rooted in Shaivite temple traditions of Varanasi. Combines the vigour of Jaipur with the grace of Lucknow. Known for 'Bhav' (emotional expression) and its own unique bols (syllabic patterns). Notable exponent: Sitara Devi." },
            { title: "Raigarh Gharana", content: "Developed under Raja Chakradhar Singh of Raigarh (Chhattisgarh), who was himself a Kathak master. Synthesises all three major gharanas with unique compositions. Not as widely known but historically significant." }
          ]
        },
        {
          id: "odissi",
          title: "Odissi",
          region: "east",
          state: "Odisha",
          summary: "One of the oldest surviving dance forms, depicted in sculptures of the Konark Sun Temple. Characterised by the Tribhangi posture (three-body-bend) and the Chowk stance. Deeply devotional — dedicated to Lord Jagannath.",
          emoji: "🏛️",
          tags: ["Odisha", "Classical", "Temple", "Sculpture"],
          subtopics: [
            { title: "Maharis (Temple Devadasis)", content: "The original custodians of Odissi. Maharis danced inside the Jagannath Temple at Puri as offerings. The tradition was suppressed under colonial rule but the dance was revived in the 1950s." },
            { title: "Gotipua Tradition", content: "Young male dancers dressed as female devotees of Jagannath. Known for acrobatic 'bandha nritya' (gymnastics within dance). Considered the seed tradition of classical Odissi." },
            { title: "Bhumika & Abhinaya", content: "Odissi abhinaya (expression) is among the most sophisticated in classical dance — eyes, neck, torso, and hands all express simultaneously. The Ashtapadis of Jayadeva's Gita Govinda are the primary repertoire." }
          ]
        },
        {
          id: "kuchipudi",
          title: "Kuchipudi",
          region: "south",
          state: "Andhra Pradesh",
          summary: "Named after the village of Kuchipudi in Andhra Pradesh, this classical dance-drama tradition features both solo and ensemble performances. Known for extraordinary footwork and the iconic brass-plate (Tarangam) dance.",
          emoji: "🎭",
          tags: ["Andhra Pradesh", "Classical", "Dance Drama", "Telugu"],
          subtopics: [
            { title: "Yakshagana Tradition", content: "Kuchipudi evolved from the Bhama Kalapam and Golla Kalapam dance-dramas. For centuries it was performed only by Brahmin men of the village, who played all roles including female ones." },
            { title: "Tarangam", content: "The signature piece of Kuchipudi — the dancer stands on the rim of a brass plate and dances while balancing a pot of water on the head. A display of extraordinary balance and skill." },
            { title: "Abhinaya in Kuchipudi", content: "Uses a blend of Lasya (graceful, feminine movements) and Tandava (vigorous, masculine energy). Known for elaborate eye movements and micro-expressions." }
          ]
        },
        {
          id: "manipuri",
          title: "Manipuri",
          region: "northeast",
          state: "Manipur",
          summary: "The most lyrical and gentle of India's classical dances, from the Valley of Manipur. Distinguished by fluid, circular body movements, soft footwork (no heavy stamping), and the elaborate costume of the Ras Lila.",
          emoji: "🌊",
          tags: ["Manipur", "Classical", "Vaishnavism", "Ras Lila"],
          subtopics: [
            { title: "Ras Lila", content: "Five types of Ras (Maharas, Vasantaras, Kunja Ras, Nitya Ras, Diba Ras) enact Krishna's divine love play with the gopis. Performed at night, they can last several hours. Costumes include the iconic barrel-shaped skirt (Potloi)." },
            { title: "Lai Haraoba", content: "The oldest performing tradition of Manipur predating Vaishnavism. Rituals invoking the pre-Hindu Meitei deities (Umang Lais). Dance-drama performed over 5–7 days in sacred groves." },
            { title: "Pung Cholom", content: "A percussive dance tradition where male dancers play the Pung (barrel drum) while simultaneously executing acrobatic leaps, spins, and gymnastic moves." }
          ]
        },
        {
          id: "kathakali",
          title: "Kathakali",
          region: "south",
          state: "Kerala",
          summary: "Kathakali is the spectacular dance-drama of Kerala, famous for its enormous painted faces, elaborate costumes, and all-night performances of epic stories from the Mahabharata and Ramayana.",
          emoji: "🎭",
          tags: ["Kerala", "Dance Drama", "Epic", "Mask Painting"],
          subtopics: [
            { title: "Chutti (Face Painting)", content: "The intricate makeup takes 2–4 hours. Each character type has a distinct colour code: Pacha (green) for noble heroes, Kathi (knife-shaped green+red) for villains, Kari (black) for demons. Made from rice paste, natural pigments, and chundanga leaf." },
            { title: "Nine Rasas in Kathakali", content: "Kathakali is considered the ultimate vehicle for the nine Rasas (emotional states). Eye movement (Navarasas through eyes alone) and facial muscle control are trained over a decade." },
            { title: "Kalasams", content: "Pure dance interludes between dramatic scenes. Performed to the Chenda and Maddalam drums. The footwork is thunderous and the body language is extreme — total contrast to lyrical Manipuri." }
          ]
        },
        {
          id: "mohiniyattam",
          title: "Mohiniyattam",
          region: "south",
          state: "Kerala",
          summary: "The Dance of the Enchantress — Mohini — is Kerala's feminine classical dance. Characterised by swaying, wave-like movements (lasya), white-and-gold costume, and themes of devotion and romantic love.",
          emoji: "🌙",
          tags: ["Kerala", "Classical", "Lasya", "Feminine"],
          subtopics: [
            { title: "Edam (Left-Right Sway)", content: "The Lasya movement of Mohiniyattam is built on the Edam — a pendular sway of the whole body that mimics ocean waves. This lateral weight shift distinguishes it from all other classical forms." },
            { title: "Chollu", content: "The rhythmic syllables unique to Mohiniyattam. Unlike Kathak bols or Bharatanatyam jatis, Chollu is softer and sung, not spoken. The accompanying music is based on Carnatic ragas." }
          ]
        },
        {
          id: "sattriya",
          title: "Sattriya",
          region: "northeast",
          state: "Assam",
          summary: "India's youngest classical dance, recognised in 2000. Created by the Vaishnavite saint-scholar Srimanta Shankardev in 15th-century Assam, Sattriya was performed exclusively by Brahmacharya monks in Sattra monasteries for 500 years.",
          emoji: "🕉️",
          tags: ["Assam", "Classical", "Vaishnavism", "Monastery"],
          subtopics: [
            { title: "Bardancer (Bhaona)", content: "Full-scale dramatic performance of episodes from Bhagavata Purana and Ramayana. Originally performed over an entire night in monastery courtyards by monks." },
            { title: "Female Sattriya", content: "Traditionally male-only, women were allowed from the 20th century. Female Sattriya emphasises Lasya aspects — now represented on international stages by artists like Anwesa Mahanta." }
          ]
        },

        // FOLK DANCES
        {
          id: "garba",
          title: "Garba / Dandiya Raas",
          region: "west",
          state: "Gujarat",
          summary: "Garba and Dandiya are folk dances of Gujarat performed during Navratri. Garba (circling the deity) is devotional; Dandiya (stick dance) is celebratory. Both involve concentric circles of dancers in elaborate traditional costume.",
          emoji: "🪄",
          tags: ["Gujarat", "Folk", "Navratri", "Community"],
          subtopics: [
            { title: "Garba", content: "Dancers move in circles around a clay lamp or image of Durga. Uses three clapping patterns and intricate footwork. Women wear Chaniya-Choli embroidered with mirrors." },
            { title: "Dandiya Raas", content: "Partners strike decorated sticks (Dandiya) to a rhythmic pattern while circling. Originated as a sword-and-shield simulation. Performed on the last night of Navratri." }
          ]
        },
        {
          id: "bhangra",
          title: "Bhangra / Giddha",
          region: "north",
          state: "Punjab",
          summary: "Bhangra is the exuberant harvest dance of Punjab performed by men, celebrated globally. Giddha is its female counterpart, known for playful boliyan (couplets) and intimate circular formations.",
          emoji: "🥁",
          tags: ["Punjab", "Folk", "Harvest", "Dhol"],
          subtopics: [
            { title: "Bhangra", content: "High-energy dance to the dhol drum. Performed at Baisakhi (harvest festival). Each region of Punjab has its own variation. The iconic shoulder-raise and arm-circle are universal." },
            { title: "Giddha", content: "Women's folk dance built around Boliyan — witty couplets about village life, husbands, in-laws, and nature. Performed in circles with clapping. More emotionally nuanced than Bhangra." }
          ]
        },
        {
          id: "bihu",
          title: "Bihu",
          region: "northeast",
          state: "Assam",
          summary: "Bihu is Assam's most beloved festival and its dance is performed at Rongali Bihu (spring harvest). The young dance in mixed groups, expressing joy, romance, and the bounty of nature.",
          emoji: "🌱",
          tags: ["Assam", "Folk", "Harvest", "Spring"],
          subtopics: [
            { title: "Rongali Bihu Dance", content: "Fast, energetic footwork with rhythmic hand and hip movements. Performed to Bihu songs (Husori) and the Dhol and Pepa (buffalo horn). Young unmarried men and women dance together — a rare feature in traditional dances." }
          ]
        },
        {
          id: "lavani",
          title: "Lavani",
          region: "west",
          state: "Maharashtra",
          summary: "Lavani is Maharashtra's traditional folk dance performed to Dholki rhythms. Known for its powerful expressions, fast-paced footwork, and nine-yard saree (Nauvari). Themes range from devotion to bold romantic expression.",
          emoji: "💫",
          tags: ["Maharashtra", "Folk", "Nauvari Saree", "Tamasha"],
          subtopics: [
            { title: "Shringarik Lavani", content: "Romantic Lavani dealing with themes of love, longing, and the pleasures of life. Performed in the Tamasha folk theatre tradition." },
            { title: "Nirguni Lavani", content: "Philosophical Lavani on themes of detachment, the nature of the soul, and Varkari devotional thought. Performed at religious gatherings." }
          ]
        },
        {
          id: "chhau",
          title: "Chhau",
          region: "east",
          state: "West Bengal / Jharkhand / Odisha",
          summary: "Chhau is a semi-classical martial dance from eastern India combining combat techniques with dance. Three distinct regional styles exist, each with a different approach to masking.",
          emoji: "⚔️",
          tags: ["East India", "Martial", "Mask Dance", "UNESCO"],
          subtopics: [
            { title: "Seraikella Chhau (Jharkhand)", content: "Uses stylised masks. Themes are lyrical — cosmic forces, seasons, birds, and animals. More refined and court-influenced." },
            { title: "Purulia Chhau (West Bengal)", content: "Uses highly colourful, papier-mâché masks depicting gods and demons. Most dramatic and vigorously acrobatic. UNESCO Intangible Heritage." },
            { title: "Mayurbhanj Chhau (Odisha)", content: "Performed without masks — the only un-masked Chhau. Closest to classical dance in its grammar. Deep connection to Odissi traditions." }
          ]
        },
        {
          id: "kalbelia",
          title: "Kalbelia",
          region: "west",
          state: "Rajasthan",
          summary: "Kalbelia is the snake-charmer folk dance of Rajasthan, performed by the Kalbelia community. Sinuous, fluid movements mimic the motion of a serpent. The costume is a flaring black skirt embroidered with silver.",
          emoji: "🐍",
          tags: ["Rajasthan", "Folk", "Snake Charmers", "UNESCO"],
          subtopics: [
            { title: "Sapera Dance", content: "The female dancer weaves serpentine body movements while male companions play the Poongi (been) and Dholak. The dance is improvised and spontaneous — no fixed choreography." }
          ]
        },
        {
          id: "theyyam",
          title: "Theyyam",
          region: "south",
          state: "Kerala (North Malabar)",
          summary: "Theyyam is a ritual performance tradition of North Kerala where the dancer transforms into the deity through elaborate body paint, towering headdresses, and possession. Over 400 forms exist.",
          emoji: "🔥",
          tags: ["Kerala", "Ritual", "Possession", "Deity"],
          subtopics: [
            { title: "Raktha Chamundi Theyyam", content: "One of the most powerful forms — the performer's face is painted red with intricate designs, and they carry a torch and sword while in a trance state." },
            { title: "Muthappan Theyyam", content: "A benevolent, approachable deity associated with hunting and forests. Unusually, this Theyyam accepts toddy and fish as offerings, crossing caste boundaries." }
          ]
        },
        {
          id: "yakshagana",
          title: "Yakshagana",
          region: "south",
          state: "Karnataka",
          summary: "Yakshagana is a theatre-dance tradition of coastal Karnataka. It combines exuberant dance, elaborate costumes, dramatic music, and improvised dialogue to narrate stories from epics and Puranas.",
          emoji: "🎪",
          tags: ["Karnataka", "Folk Theatre", "Coastal", "Epic"],
          subtopics: [
            { title: "Bayalata (Outdoor Theatre)", content: "All-night performances in open fields, lit by petromax lamps. The Bhagavatha (narrator-singer) and Maddale player command the show while actors improvise dialogue." },
            { title: "Tenkutittu vs Badagutittu", content: "Two major regional styles of Yakshagana — Tenkutittu from the south is more lyrical and graceful; Badagutittu from the north is more vigorous and acrobatic." }
          ]
        }
      ]
    },

    // ══════════════════════════════════════════════════════════
    // MUSIC
    // ══════════════════════════════════════════════════════════
    {
      id: "music",
      label: "Music",
      icon: "🎵",
      color: "#2E6B8B",
      description: "Indian classical music is one of the world's oldest and most sophisticated musical traditions — a living science of sound, time, and feeling passed mouth-to-ear across a hundred generations.",
      topics: [
        // ── THE 8 MAJOR MUSIC GHARANAS ─────────────────────────
        {
          id: "kirana",
          title: "Kirana Gharana",
          region: "north",
          state: "Uttar Pradesh / Karnataka",
          summary: "Founded by Ustad Abdul Karim Khan and Ustad Abdul Wahid Khan, the Kirana Gharana is renowned for its slow, meditative exploration of ragas with pure tone and deep emotional depth (bhava).",
          emoji: "🎤",
          tags: ["Gharana", "Hindustani", "Khayal", "North India"],
          subtopics: [
            { title: "Style & Philosophy", content: "Kirana emphasises on Swar Shuddhi (purity of notes), slow-paced vilambit (slow tempo) Khayal, and sustained Swara work. The mind is required to go inward with the note rather than dazzle with speed." },
            { title: "Key Exponents", content: "Ustad Abdul Karim Khan, Ustad Abdul Wahid Khan, Pandit Bhimsen Joshi, Gangubai Hangal, Hirabai Barodekar. Bhimsen Joshi's passionate rendition of Miyan ki Todi is considered the hallmark of Kirana mastery." },
            { title: "Signature Ragas", content: "Yaman, Darbari Kanada, Bhairav, Todi, Shree. Kirana particularly excels in serious, meditative evening ragas that require deep immersion." }
          ]
        },
        {
          id: "agra",
          title: "Agra Gharana",
          region: "north",
          state: "Uttar Pradesh",
          summary: "One of the oldest vocal gharanas, Agra has a powerful, robust style rooted in the Dhrupad tradition. Founded lineage traces to Haji Sujan Khan, it later became famous for Khayal through Ustad Faiyaz Khan.",
          emoji: "🏰",
          tags: ["Gharana", "Hindustani", "Khayal", "Dhrupad"],
          subtopics: [
            { title: "Style & Philosophy", content: "Agra emphasises strong rhythmic (layakari) development, powerful voice production, and a broad-chested approach to Khayal. The gharana retains Dhrupad's dignified architecture but applies it to the freer Khayal form." },
            { title: "Key Exponents", content: "Ustad Faiyaz Khan (Aftab-e-Mosiqi), Ustad Vilayat Hussain Khan, Yunus Hussain Khan. Faiyaz Khan's voice was legendarily resonant — described as 'the sun rising in music'." },
            { title: "Signature Ragas", content: "Shree, Bhairavi, Maru Bihag, Adana. The Agra interpretation of Shree Raga in the late afternoon is considered supreme." }
          ]
        },
        {
          id: "gwalior",
          title: "Gwalior Gharana",
          region: "north",
          state: "Madhya Pradesh",
          summary: "The oldest and most influential Khayal gharana, Gwalior is called the 'Grandfather of all gharanas'. All modern Khayal traditions trace some lineage to Gwalior. Founded by Nathan Pir Bakhsh.",
          emoji: "🎼",
          tags: ["Gharana", "Hindustani", "Khayal", "Mother Gharana"],
          subtopics: [
            { title: "Style & Philosophy", content: "Balanced, clear, and comprehensive. Gwalior preserves all elements equally — swar, rhythm, taan, and sur. Not extreme in any single direction, making it the ideal training foundation." },
            { title: "Key Exponents", content: "Ustad Haddu Khan, Ustad Hassu Khan, Pandit Vishnu Digambar Paluskar, Ustad Rajab Ali Khan. Paluskar founded the first public music school (Gandharva Mahavidyalaya) in 1901, opening classical music to the common people." },
            { title: "Contributions", content: "The Bandishes (compositions) of Gwalior form the backbone of Khayal repertoire. Most guru-shishya training across India begins with Gwalior compositions." }
          ]
        },
        {
          id: "patiala",
          title: "Patiala Gharana",
          region: "north",
          state: "Punjab",
          summary: "Known for its highly ornamented, taan-rich, emotionally intense style. Founded by Ustad Ali Bakhsh and Ustad Fateh Ali Khan. The Patiala style is exuberant, heavily embellished, and theatrical.",
          emoji: "🌟",
          tags: ["Gharana", "Hindustani", "Thumri", "Punjab"],
          subtopics: [
            { title: "Style & Philosophy", content: "Patiala is famous for lightning-fast, cascading taans (melodic runs) that seem to tumble over each other. Also the premier gharana for Thumri and Dadra light classical forms. Heavy use of Murki and Gamak ornamentations." },
            { title: "Key Exponents", content: "Ustad Bade Ghulam Ali Khan (the 'jewel of Patiala'), Ustad Barkat Ali Khan, Ustad Amanat Ali Khan. Bade Ghulam Ali Khan's rendering of Bhairavi Thumri is considered a jewel of Indian classical music." },
            { title: "Signature Style", content: "The characteristic Patiala gamak (heavy oscillation on a single note) and sargam (sol-fa singing) passages are immediately recognisable. The voice is used with an almost instrumental flexibility." }
          ]
        },
        {
          id: "jaipur-atrauli",
          title: "Jaipur-Atrauli Gharana",
          region: "north",
          state: "Rajasthan / Uttar Pradesh",
          summary: "Founded by Ustad Alladiya Khan, the Jaipur-Atrauli gharana is known for its rigorous academic approach, unusual raga grammar, and cultivation of rare ragas not found in other schools.",
          emoji: "💎",
          tags: ["Gharana", "Hindustani", "Rare Ragas", "Academic"],
          subtopics: [
            { title: "Style & Philosophy", content: "Jaipur treats each raga as a complete personality — no notes are shared casually between ragas. Slow, methodical raga development with no short cuts. Improvisation is highly structured." },
            { title: "Key Exponents", content: "Ustad Alladiya Khan, Kesarbai Kerkar, Mogubai Kurdikar, Kishori Amonkar. Kesarbai Kerkar's recordings are in the Golden Record aboard Voyager 1 — sent to outer space as representative of humanity's musical achievement." },
            { title: "Unique Contributions", content: "Preservation of rare ragas like Nayaki Kanada, Basant Mukhari, and Shuddha Nat. The gharana also uses unique tuning intervals not found in other schools." }
          ]
        },
        {
          id: "rampur-sahaswan",
          title: "Rampur-Sahaswan Gharana",
          region: "north",
          state: "Uttar Pradesh",
          summary: "A gharana with deep Dhrupad roots that transitioned to Khayal. Renowned for purity of melodic line, intellectual rigour, and the cultivation of rare bandishes (compositions).",
          emoji: "📚",
          tags: ["Gharana", "Hindustani", "Dhrupad", "Khayal"],
          subtopics: [
            { title: "Style & Philosophy", content: "Maintains a disciplined, pristine approach. Known for vilambit (very slow tempo) expansion of ragas and enormous repertoire of compositions. Values intellectual depth over surface ornament." },
            { title: "Key Exponents", content: "Ustad Wazir Khan, Ustad Mushtaq Hussain Khan, Ustad Ghulam Mustafa Khan. Ghulam Mustafa Khan taught across religious communities and was awarded the Bharat Ratna." }
          ]
        },
        {
          id: "benaras-music",
          title: "Benaras Gharana (Music)",
          region: "north",
          state: "Uttar Pradesh",
          summary: "The Benaras Gharana of music is distinct from its dance counterpart. Deeply connected to the Thumri, Chaiti, Kajri, and Hori forms of the Bhojpuri-speaking heartland. Known for emotional depth over technical acrobatics.",
          emoji: "🕌",
          tags: ["Gharana", "Thumri", "Bhojpuri", "Devotional"],
          subtopics: [
            { title: "Style & Philosophy", content: "The Benaras approach to Thumri is called 'Bol Banao' — musical elaboration closely tied to the meaning of the words. The voice mingles with the sarangi and harmonium for a quintessentially atmospheric sound." },
            { title: "Key Exponents", content: "Ustad Bade Ramdas, Girija Devi (Appajee), Siddheswari Devi. Girija Devi's Thumris and Kajris are the definitive recordings of the Benaras style — earthy, devotional, and deeply human." },
            { title: "Seasonal Genres", content: "Unique to Benaras: Chaiti (spring songs), Kajri (monsoon songs), Hori (Holi songs). These folk-classical hybrids are performed in their respective seasons and carry centuries of poetry." }
          ]
        },
        {
          id: "mewati",
          title: "Mewati Gharana",
          region: "north",
          state: "Rajasthan / Haryana",
          summary: "A relatively young gharana with strong Bhakti roots, founded by Ghagge Nazir Khan. It carries an ethos of devotion (rasa) over technical display. The Khayal is approached as a form of prayer.",
          emoji: "🙏",
          tags: ["Gharana", "Hindustani", "Bhakti", "Devotional"],
          subtopics: [
            { title: "Style & Philosophy", content: "Mewati is known for its lyrical quality, spiritual devotion, and clarity of swar. Pandit Jasraj reformed and popularised the gharana, introducing Haveli Sangeet (temple music) elements." },
            { title: "Key Exponents", content: "Ustad Ghagge Nazir Khan, Pandit Jasraj, Sanjeev Abhyankar. Pandit Jasraj's Mian ki Malhaar and Bhairavi are deeply meditative, accessible recordings that brought this gharana to international audiences." }
          ]
        },

        // ── OTHER MUSIC TRADITIONS ─────────────────────────────
        {
          id: "carnatic",
          title: "Carnatic Music",
          region: "south",
          state: "South India",
          summary: "The classical music tradition of South India, with an unbroken documented history of 2000+ years. More compositionally focused than Hindustani, with a vast repertoire of kritis (compositions) and unique rhythmic cycles.",
          emoji: "🎶",
          tags: ["South India", "Classical", "Carnatic", "Compositions"],
          subtopics: [
            { title: "Trinity of Carnatic Music", content: "Three composer-saints of 18th-century Tamil Nadu — Tyagaraja, Muthuswami Dikshitar, and Syama Sastri — created thousands of masterwork kritis that form the backbone of today's concert repertoire." },
            { title: "72 Melakarta Ragas", content: "Carnatic music is built on a rigorous system of 72 parent scales (Melakarta) from which hundreds of derivative ragas (Janya Ragas) are derived. This mathematical completeness is unique globally." },
            { title: "Tala (Rhythm)", content: "Carnatic tala system is among the most sophisticated in world music. The seven basic talas (Suladi Sapta Tala) generate 35 combinations, and contemporary composers work in talas with 127+ beats." },
            { title: "Major Instruments", content: "Veena (ancient plucked lute), Violin (adapted from Western tradition), Gottuvadyam, Mridangam (drum), Ghatam (clay pot), Kanjira, Nagaswaram." }
          ]
        },
        {
          id: "dhrupad",
          title: "Dhrupad",
          region: "north",
          state: "North India",
          summary: "The oldest surviving form of North Indian classical vocal music. Deeply sacred, severely disciplined, and meditatively slow. Dhrupad preceded Khayal and preserves an ancient grammatical purity.",
          emoji: "🕉️",
          tags: ["Hindustani", "Ancient", "Vocal", "Sacred"],
          subtopics: [
            { title: "Four Vaanis (Styles)", content: "Dhrupad has four ancient singing styles: Dagar Vani (meditative, favoured by Dagar brothers), Khandar Vani (heroic), Nauhar Vani (ornamental), Gobar Vani (fast, energetic)." },
            { title: "Nom Tom Aaalaap", content: "The defining feature of Dhrupad — an extended, un-metered improvisation using syllables from Sanskrit prayer, lasting 30 minutes to an hour, before the composition is introduced." },
            { title: "Key Exponents", content: "The Dagar Brothers (Moinuddin and Aminuddin), Zia Fariduddin Dagar, Gundecha Brothers. The Dagars' recordings are among the most transcendent audio documents in Indian music." }
          ]
        },
        {
          id: "folk-music",
          title: "Indian Folk Music",
          region: "north",
          state: "Pan-India",
          summary: "India's folk music traditions are as diverse as its geography — from the Sufi qawwalis of Punjab to the Baul songs of Bengal, the Lavani of Maharashtra to the Bihugeet of Assam.",
          emoji: "🌍",
          tags: ["Folk", "Regional", "Pan-India", "Community"],
          subtopics: [
            { title: "Baul Music (Bengal)", content: "The Bauls are wandering mystic minstrels of Bengal who sing of divine love through the metaphor of the human body as a vessel. Their simple one-stringed Ektara and Duggi carry the deepest philosophy." },
            { title: "Sufi / Qawwali", content: "Qawwali is devotional music of Sufi Islam, performed in dargahs. The escalating repetitions of the refrain (tekra) and the call-and-response between leader and chorus are designed to induce ecstatic spiritual states. Nusrat Fateh Ali Khan brought it to world audiences." },
            { title: "Rajasthani Folk", content: "Langa and Manganiyar communities are hereditary musicians of Rajasthan. Their instruments — Kamayacha, Sindhi Sarangi, Dholak — and their repertoire cover every occasion of life from birth to death." },
            { title: "Bihu Songs (Assam)", content: "Songs sung during the three Bihu festivals. Husori songs are sung in groups going house to house; Bihugeet are romantic songs of spring; Goalparia Lokgeet are lyrical ballads of the plains." }
          ]
        }
      ]
    },

    // ══════════════════════════════════════════════════════════
    // TRADITIONAL WEAR
    // ══════════════════════════════════════════════════════════
    {
      id: "traditional-wear",
      label: "Traditional Wear",
      icon: "👘",
      color: "#6B8B2E",
      description: "India's textiles and garments are among the world's most elaborate and varied — each thread, weave, and embroidery technique a story of geography, community, and centuries of craft knowledge.",
      topics: [
        {
          id: "banarasi-saree",
          title: "Banarasi Saree",
          region: "north",
          state: "Uttar Pradesh",
          summary: "Woven in Varanasi (Benaras), Banarasi sarees are celebrated for their fine silk, opulent gold and silver brocade (Zari) work, and intricate Mughal-inspired motifs. A GI-tagged heritage textile.",
          emoji: "🥻",
          tags: ["Uttar Pradesh", "Silk", "Zari", "Bridal", "GI Tag"],
          subtopics: [
            { title: "Pure Katan Silk", content: "The most prestigious variety — woven from pure silk threads with heavy zari. Takes 15 days to 6 months to weave on a hand loom. The weight of gold/silver thread is measured in grams per saree." },
            { title: "Shattir", content: "A lighter Banarasi variety using organza base — translucent and delicate. Favoured in summer and for festive occasions not requiring full bridal weight." },
            { title: "Jangla & Tanchoi", content: "Jangla features sprawling foliage motifs across the body. Tanchoi (Gujarati influence) has self-coloured woven motifs on satin weave without raised zari work." },
            { title: "Kaduwa Brocade", content: "Each motif in Kaduwa is individually handwoven (not shuttle-thrown) — the rarest and most labour-intensive technique. A single Kaduwa saree can take 6 months to complete." }
          ]
        },
        {
          id: "kanjivaram",
          title: "Kanjivaram Saree",
          region: "south",
          state: "Tamil Nadu",
          summary: "Woven in Kanchipuram, Tamil Nadu, these temple-city sarees are made from pure mulberry silk and real gold zari. Known for their weight, durability (passed down generations), and bold architectural borders.",
          emoji: "✨",
          tags: ["Tamil Nadu", "Silk", "Temple Weave", "GI Tag"],
          subtopics: [
            { title: "Three-Shuttle Weaving", content: "Body, border, and pallu are woven separately and then interlocked — not attached. This unique technique means the saree has three distinct weaves that become one inseparable fabric." },
            { title: "Korvai Border", content: "The interlocking technique that joins body and border. If the thread is pulled, the saree won't unravel — the interlocked warp threads hold everything together permanently." }
          ]
        },
        {
          id: "phulkari",
          title: "Phulkari",
          region: "north",
          state: "Punjab",
          summary: "Phulkari (flower-work) is a hand embroidery tradition of Punjab. Women historically made Phulkari shawls over years as trousseau items, covering the entire surface in silk thread with a single running stitch from the back.",
          emoji: "🌺",
          tags: ["Punjab", "Embroidery", "Trousseau", "Silk Thread"],
          subtopics: [
            { title: "Bagh (Garden)", content: "When the Phulkari covers the entire surface with no base fabric visible — a wall-to-wall garden of colour — it is called a Bagh. The most prestigious form, woven over years and gifted at weddings." },
            { title: "Darshan Dwar", content: "A special Phulkari made for the 'darshan' (first sight) ceremony when the bride is brought to the groom's home for the first time." }
          ]
        },
        {
          id: "chanderi",
          title: "Chanderi Saree",
          region: "central",
          state: "Madhya Pradesh",
          summary: "Woven in the ancient town of Chanderi, this sheer, luminous fabric combines silk and cotton warp and weft. Known for its featherweight texture and traditional motifs of coins, flora, and geometric patterns.",
          emoji: "🌿",
          tags: ["Madhya Pradesh", "Silk-Cotton", "Sheer", "GI Tag"],
          subtopics: [
            { title: "Tissue Chanderi", content: "The most luxurious variety — made with metallic thread giving it a metallic shimmer in natural light. The sheer body shows skin colour through, making it uniquely ethereal." },
            { title: "Traditional Motifs", content: "Dandidar (vine), Chameli ki bel (jasmine), Ashrafi (gold coin), Hansdhara (swan) — all motifs drawn from Mughal decorative vocabulary inherited from the town's medieval history." }
          ]
        },
        {
          id: "bandhani",
          title: "Bandhani (Tie-Dye)",
          region: "west",
          state: "Gujarat / Rajasthan",
          summary: "Bandhani (from Sanskrit: bandha = to tie) is one of India's oldest textile traditions. Small portions of fabric are tied with thread before dyeing, creating dot-matrix patterns of extraordinary precision.",
          emoji: "🎯",
          tags: ["Gujarat", "Rajasthan", "Tie-Dye", "Ancient"],
          subtopics: [
            { title: "Gharchola", content: "A special Bandhani saree woven in silk with gold squares created through ikat weaving and then Bandhani-dotted. Gifted by the groom's family to the bride, it is considered the most auspicious Gujarati textile." },
            { title: "Leheriya", content: "A Rajasthani tie-dye technique creating diagonal wave patterns. Done by rolling the fabric diagonally and tying at intervals. The distinctive diagonal stripes of multiple colours are unique to Rajasthan." }
          ]
        },
        {
          id: "kashmiri-pashmina",
          title: "Kashmiri Pashmina",
          region: "north",
          state: "Jammu & Kashmir",
          summary: "The world's finest shawl fabric, made from the under-fleece of the Changthangi goat of Ladakh. A single shawl requires 3–4 goats' annual yield. Real Pashmina is hand-spun and hand-woven — a GI tag protects the genuine article.",
          emoji: "🏔️",
          tags: ["Kashmir", "Pashmina", "Handwoven", "Luxury"],
          subtopics: [
            { title: "Kani Shawl", content: "Woven using small wooden spools (kani) to create intricate multicoloured tapestry patterns. A single Kani shawl can take 18 months to 3 years to complete. The technique produces a reversible fabric identical on both sides." },
            { title: "Sozni Embroidery", content: "Fine silk-thread embroidery on Pashmina using the Sozni needle. Designs include Chinar leaves, cypress trees, and paisley. The lightest embroidery touch is valued — the needle barely grazes the fabric." },
            { title: "Jamawar", content: "Literally 'robe fabric' — heavy woven Pashmina with dense tapestry designs historically commissioned for Mughal court robes. A single Jamawar Pashmina can weigh 1 kg due to the density of weaving." }
          ]
        },
        {
          id: "patola",
          title: "Patola Saree",
          region: "west",
          state: "Gujarat",
          summary: "Patola sarees from Patan, Gujarat are double ikat silk sarees — both warp and weft threads are individually resist-dyed before weaving, creating a design that is identical on both sides. Only three families in the world know the technique.",
          emoji: "🔷",
          tags: ["Gujarat", "Double Ikat", "Patan", "GI Tag"],
          subtopics: [
            { title: "Double Ikat Process", content: "Both warp and weft threads are individually tied and dyed in sequence before any weaving begins. The weaver must align thousands of pre-dyed threads precisely for the pattern to emerge. A mistake is irreversible." },
            { title: "Pan-Bhat Patola", content: "The iconic Patola design — a grid of betel leaves (pan). Historically exported to Southeast Asia where it influenced Indonesian batik traditions. A single Pan-Bhat saree takes a family 6 months to complete." }
          ]
        },
        {
          id: "mekhela-chador",
          title: "Mekhela Chador",
          region: "northeast",
          state: "Assam",
          summary: "The traditional two-piece garment of Assam — Mekhela (cylindrical lower skirt) and Chador (draped upper body). Woven with Muga silk (golden silk unique to Assam), Pat silk, and Eri silk.",
          emoji: "🌾",
          tags: ["Assam", "Muga Silk", "Two-piece", "Northeast"],
          subtopics: [
            { title: "Muga Silk", content: "Grown only in Assam, Muga silk has a natural golden lustre that deepens with age and washing (unique among all silks). Produced by Antheraea assamensis silkworms fed on Soalu leaves. A GI-tagged national treasure." },
            { title: "Traditional Motifs", content: "Gosa (flower cluster), Miri (hill tribe patterns), Bihuwan (motifs specific to Bihu festivals). Each community of Assam — Mishing, Bodo, Tiwa — has its own distinct weaving tradition." }
          ]
        },
        {
          id: "sambalpuri",
          title: "Sambalpuri Saree",
          region: "east",
          state: "Odisha",
          summary: "A hand-woven saree from Western Odisha using the traditional Bandha (ikat) technique. Features geometric and natural motifs — Shankha (conch), Chakra (wheel), phool (flower) — in silk and cotton.",
          emoji: "🌀",
          tags: ["Odisha", "Ikat", "Handwoven", "GI Tag"],
          subtopics: [
            { title: "Bomkai Saree", content: "A Sambalpuri sub-variant with extra weft temple borders. Features intricate threadwork inspired by Odishan temple architecture. Deep red and black with white resist-dyed patterns are classic." },
            { title: "Pasapali Pattern", content: "Chessboard-like pattern (Pasa = chess piece) in Sambalpuri — one of the most iconic Indian textile designs, recognised across the world as distinctly Odishan." }
          ]
        }
      ]
    }
  ]
};
