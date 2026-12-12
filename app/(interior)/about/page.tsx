import { links } from "../../content";
import { EditorialLink, PageCta, PageHero, pageMetadata } from "../editorial";
import { PageJsonLd } from "../../page-json-ld";
import { PersonCard, type Person, type PersonPortrait } from "../person-card";

export const metadata = pageMetadata("/about");

const principles = [
  {
    title: "Affordability",
    copy: "We look for ways to reduce the cost of providing care and pass savings on to patients.",
  },
  {
    title: "Dignity",
    copy: "We consider the emotional and financial realities of living with kidney disease alongside treatment.",
  },
  {
    title: "Frontline innovation",
    copy: "Our work draws on the experience of nurses and the wider teams who care for patients every day.",
  },
  {
    title: "Environmental responsibility",
    copy: "We are exploring how renewable energy can support kidney care with less dependence on grid electricity.",
  },
  {
    title: "Evidence and accountability",
    copy: "We will evaluate the model, share what we learn, and use the findings to guide future growth.",
  },
];

function portrait(
  file: string,
  width: number,
  height: number,
  folder = "leadership",
): PersonPortrait {
  return { src: `/images/${folder}/${file}`, width, height };
}

const leadership: Person[] = [
  {
    id: "bernard-mensah",
    image: portrait("bernard-mensah.webp", 640, 895),
    name: "Bernard Abeiku Mensah, MN, RN",
    role: "Founder & Chief Executive Officer",
    linkedin: "https://www.linkedin.com/in/bernard-abeiku-mensah-87b222185",
    bio: "Bernard Mensah is the founder and project lead of NephroHaven Foundation. He is a registered nurse and PhD candidate at Yale University, with experience in clinical nursing, health equity, chronic disease management, and global health research. At NephroHaven, Bernard leads strategic partnerships, sustainable healthcare initiatives, and the integration of renewable energy and psychosocial support into dialysis care. He is committed to reducing healthcare disparities, addressing the financial burden of kidney disease, and advancing innovative, sustainable, and equitable solutions that improve access to quality kidney care for underserved populations.",
  },
  {
    id: "faisal-adomako-duku",
    image: portrait("faisal-adomako-duku.png", 1078, 1459),
    name: "Faisal Adomako Duku",
    role: "Director, Operations & Implementation Support",
    bio: "Faisal Adomako Duku is a founding team member of NephroHaven, a Registered Nurse, and a Nursing Instructor at NorQuest College in Edmonton, Canada. Faisal holds a Master of Nursing from the University of Alberta and brings nearly two decades of experience in clinical practice, nursing education, research, and healthcare leadership across Ghana and Canada. At NephroHaven, he supports initiatives that integrate solar energy into dialysis services to reduce operational costs and improve affordability. He is committed to advancing sustainable healthcare solutions and expanding equitable access to affordable, high-quality kidney care, particularly in underserved communities.",
  },
  {
    id: "jeanelle-forson",
    image: portrait("jeanelle-forson.webp", 640, 959),
    name: "Jeanelle Forson",
    role: "Chief Operations Officer",
    bio: "Jeanelle leads operational coordination and supports program development and delivery.",
  },
  {
    id: "brian-fleischer",
    image: portrait("brian-fleischer.webp", 1080, 864),
    name: "Brian Amu Fleischer, MD",
    role: "Chief Strategy Officer",
    bio: "Dr. Brian Fleischer is a Ghanaian physician and internal medicine–primary care resident at Yale. As Chief Strategy Officer, he shapes long-term strategy, builds partnerships, and helps bring new ideas into practice. His vision is for people across Ghana to have access to affordable kidney care, from early detection and prevention to dialysis and mental health support. He also serves as president of Akomapa Health Foundation, where he works with universities and local health teams to strengthen chronic disease prevention and care in underserved communities.",
  },
  {
    id: "samuel-appiagyei",
    image: portrait("samuel-appiagyei.jpeg", 896, 1200),
    name: "Dr. Samuel Appiagyei",
    role: "Director, Programs & Country Manager",
    linkedin: "https://www.linkedin.com/in/samuel-appiagyei-md-9050191a6",
    bio: "Dr. Samuel Appiagyei is Director of Programs, Clinical Quality and Community Engagement Lead, and Country Manager at NephroHaven. He is a medical doctor with a background in nursing and experience in clinical care, healthcare delivery, and hospital operations. At NephroHaven, he leads program implementation, clinical quality initiatives, and community engagement while overseeing country-level operations. He is committed to improving access to affordable, sustainable, and quality kidney care through innovative healthcare solutions, strategic partnerships, and community-centred initiatives.",
  },
  {
    id: "bernard-frempong",
    image: portrait("bernard-frempong.png", 1085, 1450),
    name: "Bernard Frempong",
    role: "Director, Partnerships, Fundraising & External Relations",
    linkedin: "https://www.linkedin.com/in/bernardfrempong",
    bio: "Bernard Frempong is Director of Research, Fundraising & External Relations and a founding team member of NephroHaven. Bernard is a PhD student in Nursing at Yale University with experience in implementation science and HIV prevention research. At NephroHaven, Bernard leads the research and implementation work that turns kidney care ideas into services patients can actually reach. Bernard is committed to making kidney care easier to access for people in Ghana and other under-resourced settings, so that where someone lives does not decide whether they get timely, quality treatment.",
  },
  {
    id: "esther-gyebi",
    image: portrait("esther-gyebi.jpeg", 2368, 2656),
    name: "Esther Ansaah Gyebi",
    role: "Treasurer & Director, Communications",
    linkedin: "https://www.linkedin.com/in/esther-ansaah-g-8034b5115",
    bio: "Esther Ansaah Gyebi is Treasurer, Director of Communications, Media & Advocacy, and a founding team member of NephroHaven. She is a Ghanaian and Canadian Registered Nurse with a Master of Nursing in Leadership from the University of Alberta and experience in clinical nursing, healthcare leadership, and health systems development in Ghana and Canada. At NephroHaven, she oversees financial governance and risk management, leads strategic communications and advocacy, and supports clinical quality and community engagement initiatives. She is committed to advancing equitable, accessible, and sustainable kidney care in Ghana.",
  },
  {
    id: "frederick-agaaya-adongo",
    image: portrait("frederick-agaaya-adongo.jpeg", 1170, 733),
    name: "Frederick Agaaya Adongo",
    role: "Director, Legal and Compliance",
    linkedin: "https://www.linkedin.com/in/frederickagaaya",
    bio: "Frederick Agaaya Adongo is the Director of Legal and Compliance and a founding team member of NephroHaven. He is a lawyer and a Doctor of the Science of Law (JSD) Candidate at Yale Law School. At NephroHaven, he provides legal and compliance leadership, helping ensure that the organization operates responsibly and effectively in pursuit of its objectives. Agaaya is passionate about contributing to initiatives that strengthen healthcare delivery and is committed to supporting NephroHaven’s mission of improving access to quality and accessible kidney care.",
  },
];

const advisory: Person[] = [
  {
    id: "laron-nelson",
    image: portrait("laron-nelson.jpg", 1086, 724, "advisory-board"),
    name: "Prof. LaRon E. Nelson, PhD",
    role: "Independence Foundation Professor of Nursing, Yale University, USA",
    bio: "Expertise in global health, research, and implementation science. He advises on designing, piloting, and scaling NephroHaven’s nurse-led dialysis and chronic care models, supports partnerships with academic institutions and global health funders, and helps position the foundation as an equity-focused model of kidney care.",
  },
  {
    id: "yvonne-commodore-mensah",
    image: portrait("yvonne-commodore-mensah.jpg", 800, 1100, "advisory-board"),
    name: "Prof. Yvonne Commodore-Mensah, PhD",
    role: "Professor and Associate Dean for Research, Johns Hopkins School of Nursing, USA",
    bio: "Expertise in cardiovascular health, global health, and health equity. She uses Ghana-based networks to build partnerships with hospitals, universities, and policymakers, advises on designing, piloting, and scaling nurse-led dialysis, and supports engagement with Ghana-based noncommunicable-disease and advocacy coalitions.",
  },
  {
    id: "afua-adutwumwaa-yorke",
    image: portrait("afua-adutwumwaa-yorke.jpg", 800, 800, "advisory-board"),
    name: "Afua Adutwumwaa Yorke, PhD",
    role: "Assistant Professor of Medical Physics, University of Washington, USA",
    bio: "Expertise in medical physics, healthcare technology, and innovation. She advises on digital health models for dialysis patients, guides technology choices that are affordable and appropriate for Ghana, and helps build partnerships with health-tech initiatives and innovation hubs in Africa.",
  },
  {
    id: "charlene-beckie",
    image: portrait("charlene-beckie.jpg", 400, 599, "advisory-board"),
    name: "Charlene Beckie, MEng",
    role: "Chief Executive Officer, Clem Geo-Energy Corp., Canada",
    bio: "Expertise in renewable energy, solar technology, and sustainability. She advises on solar and hybrid energy systems for dialysis hubs, including vendor selection, system sizing, maintenance planning, and cost modelling, and helps build partnerships with renewable energy firms and climate and energy funders.",
  },
  {
    id: "ato-dadzie",
    image: portrait("lawyer-ato-dadzie.jpg", 1067, 1600, "advisory-board"),
    name: "Ato Dadzie",
    role: "Legal Practitioner, Ghana",
    bio: "Expertise in law, governance, and regulatory affairs.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageJsonLd path="/about" />
      <PageHero title="A safe place for dialysis care">
        <p className="lead">
          NephroHaven is a nurse-led nonprofit working to expand access to sustainable kidney care
          through prevention, early detection, and solar-powered dialysis solutions.
        </p>
        <EditorialLink href="#founder">Read our founder’s story</EditorialLink>
      </PageHero>

      <section className="editorial-chapter" id="team">
        <div className="shell">
          <h2>Leadership</h2>
          <ul className="person-grid">
            {leadership.map((person) => (
              <li key={person.id}>
                <PersonCard person={person} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="editorial-chapter editorial-mist" id="advisory">
        <div className="shell">
          <h2>Advisory board</h2>
          <ul className="person-grid">
            {advisory.map((person) => (
              <li key={person.id}>
                <PersonCard person={person} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="editorial-chapter editorial-mist">
        <div className="shell">
          <div className="editorial-pair">
            <div>
              <h2>Our mission</h2>
              <p className="lead">
                Make kidney care more affordable and accessible through solar-powered dialysis,
                prevention, and whole-person support.
              </p>
            </div>
            <div>
              <h2>Our vision</h2>
              <p className="lead">
                A future where people can get the kidney care they need without prohibitive costs or
                unreliable power. We are starting in Ghana and working toward an approach that can
                serve underserved communities across Africa.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="editorial-chapter" id="founder">
        <div className="shell">
          <div className="editorial-prose editorial-deck">
            <h2>Our founder’s story</h2>
            <p>
              As a community nurse at Cape Coast Teaching Hospital, Bernard Abeiku Mensah saw
              families struggle to pay for dialysis week after week. Unreliable electricity added
              uncertainty to treatment. Those experiences led him to ask whether lowering the cost
              of delivering dialysis could make it more accessible to patients.
            </p>
            <p>
              Bernard is pursuing a PhD in Nursing at Yale University. His research examines how
              social determinants of health influence sleep and type 2 diabetes management in low-
              and middle-income countries, with a focus on Ghana. He holds a Master of Nursing from
              the University of Alberta and a Bachelor of Science in Nursing from Valley View
              University.
            </p>
            <EditorialLink href={links.founder}>
              Read Yale School of Nursing’s profile
            </EditorialLink>
          </div>
        </div>
      </section>

      <section className="editorial-chapter editorial-mist">
        <div className="shell editorial-split">
          <h2>What guides us</h2>
          <dl className="editorial-definitions">
            {principles.map(({ title, copy }) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{copy}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <PageCta title="Help bring kidney care within reach" href="/partners" label="Partner with us">
        Work with our team on patient affordability, reliable energy, or community care.
      </PageCta>
    </>
  );
}
