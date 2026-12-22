import {
  Leaf,
  HeartPulse,
  TrendingUp,
  Sprout,
  GraduationCap,
  Brain,
  type LucideIcon,
} from "lucide-react";

export const contact = {
  address: "P. O. Box 19281 - 40100, Kisumu, Kenya",
  addressLine1: "P. O. Box 19281 - 40100",
  addressLine2: "Kisumu, Kenya",
  phone: "+254 740 413 218",
  phoneHref: "tel:+254740413218",
  email: "acdowestkenya@gmail.com",
  website: "www.acdo-ke.org",
  paybill: "522522",
  account: "6093828",
  // The live site links to the generic social homepages. Replace with ACDO's own pages.
  socials: {
    facebook: "https://facebook.com",
    twitter: "https://twitter.com",
    instagram: "https://instagram.com",
  },
};

export type FocusArea = {
  id: string;
  title: string;
  footerLabel: string;
  summary: string;
  image: string;
  icon: LucideIcon;
  body: string[];
  bullets?: { intro: string; items: string[] };
  closing?: string;
};

export const focusAreas: FocusArea[] = [
  {
    id: "climate",
    title: "Climate Adaptation & Mitigation",
    footerLabel: "Climate Adaptation",
    summary:
      "We join the global quest to save the planet by reducing pollution, safeguarding water resources, and enriching ecosystems through nature-based solutions.",
    image: "images/focus/climate.jpg",
    icon: Leaf,
    body: [
      "ACDO-West Kenya joins the global quest to save the planet by contributing to efforts aimed at: reducing pollution, safeguarding water resources and enrichment of the ecosystem by promotion of nature based solutions, environment friendly farming practices, organic farming and research-based crop species.",
      "ACDO further invests in sharing and dissemination of knowledge, skills and information towards shaping attitudes and practices of environmental conservation at the grassroot level to achieve resilient climate, while also influencing service delivery through government ministries and related partners' engagement.",
      "We therefore give due attention to tree planting in churches, schools and other identified areas that require afforestation and beautification such as hospitals and other institutions. ACDO offers promotion and training at the community level on tree husbandry targeting: nurseries, fruit trees, water-friendly species, as well as access and linkages to important information and relevant partners.",
    ],
  },
  {
    id: "health",
    title: "Health Promotion",
    footerLabel: "Health Promotion",
    summary:
      "We support both private and public health service providers through policy advocacy and improving accessibility of health services at the grassroot level.",
    image: "images/focus/health.jpg",
    icon: HeartPulse,
    body: [
      "ACDO-West Kenya supports both private and public health service providers through participation and promotion of policies that will result into better services. This is achieved through policy advocacy and offering technical support to the structures and health systems that have been established.",
      "We are also supporting local communities by improving availability and accessibility of health services while also promoting preventive health at the grass root level. ACDO-West Kenya supports the Kenyan government in its quest to achieve Universal Health Coverage, decentralization of the health system, and greater involvement and inclusion of the private sector and communities in providing health services.",
    ],
    bullets: {
      intro:
        "It does this by strengthening the private sector, supporting decentralized structures, supporting local communities, and improving governance in the health sectors from the grass roots. ACDO-West Kenya makes strategic investments to build partnerships and stakeholders' capacity that will have a sustainable impact on key public health priorities leveraging on technology to:",
      items: [
        "Increase access to quality health services",
        "Increasing the engagement of individuals and communities in the management of their own health and health systems",
        "Improving the management and performance of the health system",
      ],
    },
  },
  {
    id: "economic",
    title: "Economic Empowerment",
    footerLabel: "Economic Empowerment",
    summary:
      "We focus on women and young people as sustainable change agents, supporting them through revolving fund schemes and labor force in group work.",
    image: "images/focus/economic.jpg",
    icon: TrendingUp,
    body: [
      "Globally the women population has proven sustainable change agents especially in set ups where orphans and the vulnerable populations are concerned, this has informed our leaning towards women and young people who possess the potential to further strategies and interventions implemented. In fact, sixty percent of farm related activities, revolving fund schemes and labour force in group work has been the preserve of this category.",
      "The homeless, hungry and oppressed communities have found natural support and economic boost courtesy of the empowered women populations supported by ACDO. An empowered woman denotes an empowered generation as has been confirmed in these homesteads.",
    ],
    bullets: {
      intro: "Our economic empowerment programs include:",
      items: [
        "Financial literacy training",
        "Microfinance and savings groups",
        "Entrepreneurship development",
        "Market access facilitation",
        "Skills development and vocational training",
      ],
    },
  },
  {
    id: "agriculture",
    title: "Smart Agriculture",
    footerLabel: "Smart Agriculture",
    summary:
      "We improve agricultural productivity and profitability through innovation, technology, and environment-friendly farming practices.",
    image: "images/focus/agriculture.jpg",
    icon: Sprout,
    body: [
      "ACDO-West Kenya is committed to increasing and improving agricultural productivity and profitability through innovation and technology. Our smart agriculture initiatives focus on sustainable farming practices that are both environmentally friendly and economically viable.",
    ],
    bullets: {
      intro: "Our approach includes:",
      items: [
        "Promotion of climate-smart agricultural techniques",
        "Training on organic farming methods",
        "Introduction of drought-resistant crop varieties",
        "Water conservation and irrigation technologies",
        "Post-harvest handling and value addition",
        "Market linkages for agricultural products",
      ],
    },
    closing:
      "We work with smallholder farmers to enhance food security while ensuring sustainable land use and environmental conservation. Through demonstration farms and farmer field schools, we showcase best practices and encourage adoption of improved agricultural methods.",
  },
  {
    id: "education",
    title: "Education",
    footerLabel: "Education",
    summary:
      "We focus on holistic education as a pathway to community development, equipping present and future generations for unprecedented opportunities.",
    image: "images/focus/education.jpg",
    icon: GraduationCap,
    body: [
      "The best leverage to any given people is knowledge and skills inculcation, this opens to the society a wide vista for improvement in areas of concern: health, food security, and general development. This is the basis for ACDO's focus on holistic education as one way to foster community development.",
      "ACDO uses a holistic approach to education and lifelong skills development, as a measure to equip the present generation and the future ones for unprecedented opportunities and challenges occasioned by social change. The future demands all rounded communities for development trends to remain sustainable, our empowerment methods thus focus on the: physical, mental, social, spiritual and emotional education or training for community members and individuals.",
      "Both formal and informal approaches are promoted in this facet because communities have varying capacity and needs; apprenticeship and school fee support or subsidy for school-age beneficiaries are embraced, while adults are also given proper trainings toward greater financial independence and self-reliance. The professionals also influence desired change through curriculum support services.",
    ],
  },
  {
    id: "mental",
    title: "Mental Health",
    footerLabel: "Mental Health",
    summary:
      "We provide affordable, appropriate, available and accessible mental health services, addressing various disorders and promoting wellbeing.",
    image: "images/focus/mental.jpg",
    icon: Brain,
    body: [
      "Using data collected we are able to come up with policy and best practice in the provision of affordable, appropriate, available and accessible mental health services. Until few years ago we have seen an increasing acknowledgement of the important role mental health plays in achieving global development goals, as illustrated by the inclusion of mental health in the Sustainable Development Goals.",
      "In keeping with the Sustainable Development Goals (SDG) ambitions to reduce Non Communicable Diseases (NCDs) through prevention and treatment of mental disorders, promoting mental health and wellbeing, and efforts towards ending stigma and discrimination against people with mental health problems. People from all walks of life with severe mental health conditions die prematurely as much as decades early due to preventable mental conditions.",
    ],
    bullets: {
      intro: "Our activities and pillars include:",
      items: ["Awareness", "Education", "Advocacy", "Connection", "Community"],
    },
    closing:
      "ACDO brings together professionals both in mental health Team and non-mental health fields to work together in research and interventions in mental health. Some of the common areas that we are concerned with include but are not limited to: Mood disorders (depression, bipolar depression), Anxiety disorders, Personality disorders, Substance abuse disorders, Trauma related disorders (PTSD, trauma), Eating disorders, Community Mental Health, School Mental health, Mental health in children, Family conflict/violence, Mental health in old age, and Mental health in pregnancy & after delivery.",
  },
];

export type Member = {
  name: string;
  role: string;
  photo: string;
  profile: { label: string; text: string }[];
};

export const board: Member[] = [
  {
    name: "Dr. Victor Shikuku",
    role: "Board Chair",
    photo: "images/team/victor-shikuku.jpg",
    profile: [
      { label: "Current Role", text: "Lecturer, Department of Physical Sciences, Kaimosi Friends University (KAFU)" },
      { label: "Education", text: "PhD, MSc, BSc in Chemistry (Maseno University)" },
      { label: "Expertise", text: "Water resource management, wastewater treatment, climate change mitigation, environmental health, low-carbon materials, food safety, and emerging contaminants." },
      { label: "Focus", text: "Sustainable development goals and public health outcomes." },
    ],
  },
  {
    name: "Dr. Samuel Aguyo",
    role: "Board Secretary/Executive Director",
    photo: "images/team/samuel-aguyo.jpg",
    profile: [
      { label: "Current Role", text: "Director and Lecturer, Kisii University" },
      { label: "Education", text: "PhD & MBA (Management Information Systems — University of Nairobi), BA (Socioeconomics — Lucknow University), Diploma in ICT" },
      { label: "Expertise", text: "ICT integration in education, curriculum design, systems analysis, internet technologies, policy support, collaborative learning, and digital inclusion." },
      { label: "Notable Roles", text: "Research Manager (Konza Technopolis project), National Coordinator (Global Teenager Project)" },
    ],
  },
  {
    name: "Maria Ogoi",
    role: "Board Treasurer",
    photo: "images/team/maria-ogoi.jpg",
    profile: [
      { label: "Current Role", text: "Finance Officer, Mercy Corps" },
      { label: "Education", text: "Bachelor’s degree in Accounting" },
      { label: "Expertise", text: "Financial management, budgeting, compliance, donor fund management, financial reporting." },
      { label: "Focus", text: "Transparency, accountability, and operational efficiency in development programs." },
    ],
  },
  {
    name: "Dr. Marilyn Apella",
    role: "Board Member",
    photo: "images/team/marilyn-apella.jpg",
    profile: [
      { label: "Current Role", text: "Academic & Researcher" },
      { label: "Education", text: "PhD (Planning — Maseno University), MA (Project Planning & Management), BA (Housing & Interior Design), BA (Music with IT)" },
      { label: "Expertise", text: "Urban planning, interior design, inclusive spatial design, accessibility for persons with disabilities, and universal design." },
    ],
  },
  {
    name: "Joan Aikan",
    role: "Board Member",
    photo: "images/team/joan-aikan.jpg",
    profile: [
      { label: "Current Role", text: "Public Administrator" },
      { label: "Education", text: "MBA, Bachelor’s in Public Administration" },
      { label: "Expertise", text: "Administration, finance, organizational management across private, government, and NGO sectors." },
      { label: "Focus", text: "Service delivery, operational management, and sustainable development initiatives." },
    ],
  },
  {
    name: "James Okura",
    role: "Board Member",
    photo: "images/team/james-okura.jpg",
    profile: [
      { label: "Current Role", text: "Head of ICT Department, Nyakach Technical and Vocational College" },
      { label: "Education", text: "MBA (Management of Information Systems), Bachelor’s in Computer Science" },
      { label: "Expertise", text: "ICT infrastructure, communication systems, digital content creation, project M&E, and digital transformation initiatives." },
    ],
  },
  {
    name: "Dr. Rosebenter Owuor",
    role: "Board Member",
    photo: "images/team/rosebenter-owuor.jpg",
    profile: [
      { label: "Current Role", text: "Lecturer and Chair, Department of Nursing Education, Leadership & Research, Maseno University" },
      { label: "Education", text: "PhD (Nursing Science — University of Nairobi), MSc Nursing (Chiang Mai University, Thailand), BSc Nursing (University of Eastern Africa, Baraton)" },
      { label: "Expertise", text: "Over 15 years in nursing research and education, health systems management, implementation research, policy and advocacy, systematic reviews, and monitoring and evaluation." },
      { label: "Research", text: "Burnout and quality of work life among nurses, maternal health, and evidence reviews for Cochrane and other systematic reviews." },
      { label: "Notable Roles", text: "Advisory board member on a grant testing MARBAR-Africa, a dashboard for improving psychotherapy outcomes in public health care; member of the Sigma Theta Tau International Nursing Honor Society." },
    ],
  },
  {
    name: "Dr. Eric Magero",
    role: "Board Member",
    photo: "images/team/placeholder.svg",
    profile: [
      { label: "Current Role", text: "Lecturer, Department of Applied Statistics, Financial Mathematics and Actuarial Sciences, Jaramogi Oginga Odinga University of Science and Technology (JOOUST)" },
      { label: "Education", text: "PhD (Applied Statistics — JOOUST), MSc (Actuarial Science — University of Nairobi), BSc (Actuarial Science with IT — JOOUST); Certified Professional Mediator (Peace and Mediation Africa)" },
      { label: "Expertise", text: "Actuarial science, financial mathematics, statistical and mathematical modelling, investment and financial risk, curriculum development, and mediation." },
      { label: "Research", text: "Led community research on malaria in Western Kenya, HIV/AIDS awareness in Migori County, and the challenges facing learners with special needs in Kenya." },
      { label: "Membership", text: "The Actuarial Society of Kenya (TASK)" },
    ],
  },
];

export const management: Member[] = [
  {
    name: "Sheila Okeyo",
    role: "Programs Manager",
    photo: "images/team/sheila-okeyo.jpg",
    profile: [
      { label: "Current Role", text: "Programs Manager, ACDO" },
      { label: "Education", text: "Master of Public Health (Maseno University — Ongoing), BA (Sociology — Moi University)" },
      { label: "Expertise", text: "Community development, health and education project management, infrastructure, gender inclusion, child rights advocacy, stakeholder engagement." },
    ],
  },
  {
    name: "Edward Miller",
    role: "Program Associate",
    photo: "images/team/edward-miller.jpg",
    profile: [
      { label: "Current Role", text: "Program Associate" },
      { label: "Education", text: "BA (Sociology — Maseno University)" },
      { label: "Expertise", text: "Community development, health services, humanitarian projects, stakeholder engagement, grievance management, socio-economic data analysis, child protection, and gender-based violence prevention." },
    ],
  },
  {
    name: "Christine Buuri",
    role: "Program Associate",
    photo: "images/team/christine-buuri.jpg",
    profile: [
      { label: "Current Role", text: "Program Associate" },
      { label: "Education", text: "Master’s in Education (Early Childhood), Bachelor’s in Counselling Psychology" },
      { label: "Expertise", text: "Christine stands out as a compassionate and enthusiastic counseling psychologist committed to fostering profound growth and healing in her clients. With a decade of dedicated experience, her passion lies in creating memorable learning experiences within the therapeutic process, empowering individuals to gain lasting insights and develop effective coping mechanisms. Christine brings a wealth of expertise in navigating a wide spectrum of challenges, including adolescent behavioral issues, family dynamics, depression, various disorders, anxiety, trauma, substance abuse, stress management, the impact of stigma and social pressures, grief and loss, and addiction recovery. Her warm and engaging approach creates a safe and supportive space for clients to explore their experiences and embark on a journey of positive change." },
    ],
  },
];

export const testimonials = [
  {
    name: "Jane Akinyi",
    role: "Community Member, Kisumu County",
    photo: "images/team/jane-akinyi.jpg" as string | undefined,
    quote:
      "ACDO's climate adaptation program has transformed our community. The tree planting initiative has not only beautified our area but also improved our local climate.",
  },
  {
    name: "John Omondi",
    role: "Entrepreneur, Homa Bay County",
    photo: "images/team/john-omondi.jpg" as string | undefined,
    quote:
      "The economic empowerment program has helped me start my own small business. The financial literacy training was particularly helpful in managing my finances.",
  },
  {
    name: "Mary Atieno",
    role: "Health Worker, Migori County",
    photo: "images/team/mary-atieno.jpg" as string | undefined,
    quote:
      "The mental health awareness campaigns by ACDO have helped reduce stigma in our community. More people are now seeking help for mental health issues.",
  },
];

export const gallery = Array.from({ length: 10 }, (_, i) => ({
  src: `images/gallery/gallery-${i + 1}.jpg`,
  alt: `Gallery ${i + 1}`,
}));
