import { useState, useEffect, useRef } from "react";

// ═══════════════════════════════════════════════════════════════
// HRS BLOG CONFIG — Edit society details here
// ═══════════════════════════════════════════════════════════════
const BLOG_CONFIG = {
  title: "THE HRS BRIEF",
  subtitle: "Human Rights Society, NUJS",
  tagline: "Perspectives on rights, justice, and intersectionality from the students of WBNUJS, Kolkata.",
  established: "Est. WBNUJS, Kolkata",
};

// ═══════════════════════════════════════════════════════════════
// AUTHORS — Add new members/contributors here
// ═══════════════════════════════════════════════════════════════
const AUTHORS = {
  hrs: {
    name: "HRS Editorial Board",
    role: "Human Rights Society, NUJS",
    initials: "HR",
    color: "#b44d12",
  },
  shaashvat: {
    name: "Shaashvat Pandey",
    role: "Co-Convenor, HRS",
    initials: "SP",
    color: "#2d6a4f",
  },
  guest: {
    name: "Guest Contributor",
    role: "Invited Writer",
    initials: "G",
    color: "#5a189a",
  },
};

// ═══════════════════════════════════════════════════════════════
// OFFICE BEARERS
// ═══════════════════════════════════════════════════════════════
const OFFICE_BEARERS = [
  { name: "Mridul Anand", role: "Convenor", initials: "MA", color: "#b44d12" },
  { name: "Shaashvat Pandey", role: "Co-Convenor", initials: "SP", color: "#2d6a4f" },
  { name: "Tanush Rao", role: "Co-Convenor", initials: "TR", color: "#1b4965" },
  { name: "Anna Jacob", role: "Treasurer", initials: "AJ", color: "#5a189a" },
  { name: "Oravi Agarwal", role: "Treasurer", initials: "OA", color: "#7b2d26" },
];

// ═══════════════════════════════════════════════════════════════
// GUIDES — Add new guides by adding objects to this array.
// ═══════════════════════════════════════════════════════════════
const GUIDES = [
  {
    id: "understanding-ihrl",
    title: "Understanding International Human Rights Law: A Primer",
    subtitle: "The foundational treaties, bodies, and mechanisms you need to know",
    icon: "01",
    content: `
International human rights law (IHRL) is the body of law that protects the rights of individuals and groups against state action. Understanding its structure is the first step toward engaging with human rights work meaningfully.

## The Core Treaties

The international human rights framework rests on a set of core treaties, each addressing a specific domain of rights. The International Covenant on Civil and Political Rights (ICCPR) protects rights such as freedom of expression, the right to a fair trial, and freedom from torture. The International Covenant on Economic, Social and Cultural Rights (ICESCR) addresses rights to health, education, housing, and an adequate standard of living.

Together with the Universal Declaration of Human Rights (UDHR, 1948), the ICCPR and ICESCR form the International Bill of Human Rights.

Beyond these, specialised treaties address the rights of specific groups: the Convention on the Elimination of All Forms of Discrimination Against Women (CEDAW), the Convention on the Rights of the Child (CRC), the Convention on the Rights of Persons with Disabilities (CRPD), and the International Convention on the Elimination of All Forms of Racial Discrimination (ICERD), among others.

## Treaty Bodies

Each core treaty has a corresponding committee of independent experts (a "treaty body") that monitors compliance. States parties submit periodic reports, and the treaty body issues "concluding observations" with recommendations. Some treaty bodies can also receive individual complaints if the state has accepted the relevant optional protocol.

## The UN Human Rights Council

The Human Rights Council (HRC) is the principal intergovernmental body within the UN system responsible for promoting and protecting human rights. Its mechanisms include the Universal Periodic Review (UPR), in which every UN member state's human rights record is reviewed; Special Procedures (independent experts, known as Special Rapporteurs, who monitor specific themes or countries); and the Advisory Committee, which provides expertise.

## Customary International Law

Not all human rights obligations derive from treaties. Some norms, such as the prohibition of torture, genocide, and slavery, have attained the status of customary international law, binding on all states regardless of treaty ratification. A subset of these norms are considered *jus cogens* (peremptory norms), from which no derogation is permitted.

## Getting Started

For a student approaching IHRL for the first time, the most productive entry point is to read the UDHR in full (it is only thirty articles), then explore the ICCPR and ICESCR alongside the General Comments issued by their respective treaty bodies. The OHCHR website (ohchr.org) is the authoritative resource for treaty texts, state reports, and concluding observations.
    `,
  },
  {
    id: "human-rights-research",
    title: "How to Research a Human Rights Issue",
    subtitle: "A practical methodology for students approaching rights-based questions",
    icon: "02",
    content: `
Researching a human rights issue requires a distinct methodology that bridges legal doctrine, empirical evidence, and normative argument. This guide outlines a practical approach for law students.

## Step 1: Frame the Question

Begin by identifying the specific right or rights at stake. Is this a civil and political right (e.g., freedom of assembly) or an economic, social, and cultural right (e.g., right to housing)? Who is the duty-bearer (usually the state)? Who is the rights-holder (the affected individual or group)?

Framing the question in rights-based terms disciplines the analysis and connects it to specific legal obligations.

## Step 2: Identify the Applicable Legal Framework

Once the right is identified, map the relevant legal framework at three levels. At the international level, identify the applicable treaty provisions, General Comments, and concluding observations from treaty bodies. At the regional level, check whether regional instruments (e.g., the African Charter, the European Convention) apply. At the domestic level, examine constitutional provisions, legislation, and judicial decisions.

## Step 3: Gather Evidence

Human rights research relies on multiple evidence streams. Primary sources include court judgments, legislation, treaty body documents, and UN reports. Secondary sources include academic scholarship, NGO reports (from organisations like Human Rights Watch, Amnesty International, and national human rights commissions), and investigative journalism.

For empirical dimensions, look for quantitative data from official statistics, surveys, and studies. Qualitative data may come from testimonies, interviews, and case studies documented by civil society organisations.

## Step 4: Apply the Obligations Framework

States have three levels of obligation with respect to human rights: the obligation to respect (refrain from interfering with the right), the obligation to protect (prevent third parties from interfering), and the obligation to fulfil (take positive steps to realise the right). Analyse where the failure lies.

## Step 5: Assess Accountability Mechanisms

Finally, consider what mechanisms exist for accountability. Can the affected individuals access domestic courts? Is there a treaty body complaint mechanism? Is the UPR process relevant? Are there Special Procedures mandates covering the issue?

## Practical Tips

Keep a running bibliography using a citation manager. Read General Comments carefully as they often contain the most detailed interpretive guidance on specific rights. Cross-reference NGO shadow reports with state party reports for a more complete picture. And always ground the analysis in the lived experience of the affected community, not just the doctrinal framework.
    `,
  },
  {
    id: "writing-for-rights",
    title: "Writing for Rights: Advocacy, Analysis, and Argumentation",
    subtitle: "How to write effectively about human rights for academic, policy, and public audiences",
    icon: "03",
    content: `
Writing about human rights serves multiple purposes: it can document violations, analyse legal frameworks, advocate for reform, or educate wider audiences. Each purpose demands a different approach, but certain principles are common to all effective human rights writing.

## Know Your Audience

Academic writing demands doctrinal precision, engagement with scholarship, and careful citation. Policy writing requires clarity, actionable recommendations, and awareness of institutional constraints. Public-facing writing prioritises accessibility, narrative, and emotional resonance without sacrificing accuracy.

Before you begin, ask: who will read this, and what do I want them to do with it?

## Lead With Facts

The credibility of human rights writing depends on evidentiary rigour. Every factual claim must be sourced. Distinguish between verified facts, credible allegations, and contested claims. Use precise language: "reports indicate" is different from "evidence establishes," which is different from "it is alleged."

Avoid hyperbole. Human rights violations are often grave enough that understated description is more powerful than overstatement.

## Structure for Clarity

Whether writing a blog post, a policy brief, or a law review article, structure matters. Open with the core claim or finding. Provide context (historical, legal, political). Present evidence systematically. Analyse through the relevant legal or normative framework. Conclude with implications or recommendations.

For longer pieces, use section headings to guide the reader. For shorter pieces, ensure each paragraph advances the argument.

## Engage With Counterarguments

Effective advocacy writing anticipates objections. If the state claims security justifications for a restriction on assembly, engage with that claim directly rather than ignoring it. Acknowledging and responding to counterarguments strengthens, rather than weakens, your position.

## Centre Affected Communities

Human rights writing should centre the experiences and perspectives of affected communities. Avoid writing about people as passive victims. Where possible, incorporate the voices and agency of rights-holders. Be attentive to power dynamics in whose stories get told and by whom.

## A Note on Language

Use person-first language where appropriate ("persons with disabilities," not "the disabled"). Avoid dehumanising terminology. Be precise about group identities and avoid conflating distinct communities. Language choices reflect and reinforce normative commitments; treat them with care.
    `,
  },
];

// ═══════════════════════════════════════════════════════════════
// POSTS — Add new posts by adding objects to this array.
// That's it. Nothing else to touch.
// Set sample: true for placeholder articles.
// ═══════════════════════════════════════════════════════════════
const POSTS = [
  {
    id: "intersectionality-dialogue",
    title: "Why Intersectionality Must Be Central to Human Rights Discourse in India",
    subtitle: "Reflections from the HRS inaugural dialogue session on identity, marginality, and legal imagination",
    date: "2026-03-28",
    author: "hrs",
    tags: ["Intersectionality", "Gender", "Caste"],
    readTime: "10 min",
    featured: true,
    sample: true,
    content: `
On 25 March 2026, the Human Rights Society hosted its first event: a dialogue session on intersectionality and its place in Indian human rights advocacy. The conversation surfaced questions that legal education rarely confronts head-on.

## The Problem With Single-Axis Frameworks

Indian anti-discrimination law has historically operated along single axes. Article 15 prohibits discrimination on grounds of religion, race, caste, sex, or place of birth, but treats each ground in isolation. The Supreme Court's jurisprudence, from *Anuj Garg v Hotel Association of India* to *Navtej Singh Johar v Union of India*, has expanded rights along individual vectors without fully reckoning with how these vectors intersect.

A Dalit woman, a queer Muslim, a disabled Adivasi person: each occupies a position of compounded marginality that single-axis analysis fails to capture. Kimberle Crenshaw's foundational insight, that the intersection produces a qualitatively different experience of discrimination, not merely an additive one, remains under-theorised in Indian legal scholarship.

## Intersectionality and Constitutional Imagination

Article 14's guarantee of equality "before the law" and "equal protection of the laws" has been interpreted through the classification test: the state may classify, provided the classification bears a rational nexus to the object of the legislation. But this test, by its nature, sorts people into boxes. It asks whether a classification is reasonable, not whether the classification itself reproduces intersecting hierarchies.

The transformative constitutionalism framework, articulated by the Supreme Court in *Navtej* and *K.S. Puttaswamy v Union of India*, offers a more promising foundation. If the Constitution is understood not merely as a restraint on state power but as an affirmative mandate to dismantle structures of subordination, then intersectional analysis becomes not optional but necessary.

## What We Heard

Participants at the dialogue raised several themes that deserve further exploration. First, that legal education itself reproduces single-axis thinking by siloing courses on gender, caste, disability, and sexuality into separate electives rather than treating intersectionality as a foundational method. Second, that clinical legal education and externship programmes could be redesigned to expose students to communities at intersecting margins. Third, that student-led human rights work, including the work of societies like HRS, has a role in modelling the kind of analysis that the formal curriculum often neglects.

## Looking Forward

This dialogue was a beginning. HRS intends to build on it through a series of engagements, including reading groups, invited lectures, and collaborative research projects, that take intersectionality seriously as both method and commitment. We invite contributions from across the NUJS community.
    `,
  },
  {
    id: "child-soldiers-moral-agency",
    title: "Child Soldiers and the Question of Moral Agency in International Law",
    subtitle: "Between protection and prosecution: how the ICC navigates the victim-perpetrator binary",
    date: "2026-04-05",
    author: "shaashvat",
    tags: ["International Criminal Law", "Children's Rights", "ICC"],
    readTime: "14 min",
    featured: false,
    sample: true,
    content: `
The recruitment and use of child soldiers is among the gravest violations of international humanitarian law. Yet the legal framework that criminalises this practice also raises a deeply uncomfortable question: what happens when the child who was recruited goes on to commit atrocities?

## The Protective Framework

The Rome Statute criminalises the conscription, enlistment, and use of children under fifteen to participate actively in hostilities under Articles 8(2)(b)(xxvi) and 8(2)(e)(vii). The Optional Protocol to the Convention on the Rights of the Child raises the minimum age for direct participation to eighteen. The Paris Principles of 2007 define a child soldier broadly to include any person under eighteen associated with an armed force or group in any capacity.

These instruments construct the child soldier primarily as a victim: someone whose agency has been overridden by coercion, manipulation, or the structural conditions of armed conflict. The ICC's jurisdiction threshold of fifteen further embeds this protective logic.

## The Prosecution Gap

But the Rome Statute also provides, in Article 26, that the Court has no jurisdiction over persons under eighteen at the time of the alleged crime. This creates a legal gap. A seventeen-year-old who commits genocide, war crimes, or crimes against humanity cannot be prosecuted before the ICC. Domestic jurisdictions may have competence, but many post-conflict states lack the capacity or political will to prosecute.

The result is an accountability vacuum that international law has not resolved. The Special Court for Sierra Leone confronted this directly: it had jurisdiction over persons aged fifteen and above, but the Prosecutor exercised discretion not to indict any child soldiers, choosing instead to treat them as witnesses and victims.

## Moral Agency and Legal Capacity

The question of whether child soldiers possess moral agency is distinct from the question of legal capacity. A fifteen-year-old who has been forcibly recruited and drugged may lack meaningful moral agency even if she possesses legal capacity under domestic law. Conversely, a seventeen-year-old who voluntarily joins an armed group and rises to a command position may possess significant moral agency even though the ICC lacks jurisdiction.

International law's reliance on bright-line age thresholds (fifteen for recruitment, eighteen for prosecution) obscures this complexity. A more nuanced approach might consider factors such as the degree of coercion involved in recruitment, the child's role within the armed group, the nature and gravity of the crimes committed, and the extent to which the child acted under duress or drug influence.

## Restorative Alternatives

Truth and reconciliation commissions, community-based reintegration programmes, and traditional justice mechanisms offer alternatives to prosecution that may be better suited to the complex moral position of child soldiers. Sierra Leone's Truth and Reconciliation Commission allowed child soldiers to participate in closed sessions, acknowledging both their victimhood and the harm they caused.

These mechanisms are imperfect. They may prioritise community harmony over individual accountability. They may re-traumatise participants. They may lack the procedural safeguards of formal adjudication. But they offer something that criminal prosecution cannot: the possibility of recognising the child soldier as both victim and agent without collapsing into either category.

## Conclusion

The child soldier presents international law with one of its hardest cases. The protective framework is essential, but it is incomplete as long as it treats the child soldier exclusively as victim. A human rights approach must reckon with the full complexity of children's experiences in armed conflict, including their capacity for harm, without abandoning the foundational commitment to their protection.
    `,
  },
  {
    id: "essential-religious-practices",
    title: "The Essential Religious Practices Doctrine: Who Decides What Is Sacred?",
    subtitle: "Judicial theology and the limits of Article 25",
    date: "2026-03-15",
    author: "shaashvat",
    tags: ["Constitutional Law", "Religious Freedom", "Article 25"],
    readTime: "12 min",
    featured: false,
    sample: true,
    content: `
When the Supreme Court of India decides whether a religious practice deserves constitutional protection under Article 25, it applies the "essential religious practices" (ERP) doctrine: only those practices that are integral or essential to a religion receive the shelter of the fundamental right to freedom of religion. The doctrine, developed through a line of cases from the 1950s onward, is both deeply influential and deeply problematic.

## Origins and Evolution

The ERP doctrine traces its origins to the *Shirur Mutt* case (1954), where the Supreme Court held that Article 25 protects "religious practices which are an essential and integral part of [a] religion." The Court appointed itself as the arbiter of essentiality, claiming the competence to distinguish between the core and the periphery of religious traditions.

Subsequent decisions refined, and sometimes contradicted, this framework. In *Sri Venkataramana Devaru v State of Mysore* (1958), the Court upheld the right of temple authorities to exclude certain castes from inner sanctums, treating exclusion as an essential practice. Decades later, in *Indian Young Lawyers Association v State of Kerala* (the Sabarimala case, 2018), the Court reached the opposite conclusion regarding the exclusion of women of menstruating age from the Sabarimala temple, though the reasoning was fragmented across multiple opinions.

## The Epistemological Problem

The fundamental difficulty with the ERP doctrine is epistemological: by what method does a secular court determine what is "essential" to a religion? The Court has variously relied on scriptural texts, historical practice, theological testimony, and its own reasoning. Each of these sources is contestable.

Scriptural authority is disputed within every major tradition. Hinduism, in particular, lacks a single authoritative scripture or hierarchical interpretive authority. Which text counts? Whose interpretation prevails? The Court's selection of sources inevitably privileges certain strands of a tradition over others.

## The Reform Dilemma

The ERP doctrine was born in the context of social reform. The framers of the Constitution were acutely aware that religious practices could perpetuate caste discrimination, gender inequality, and other forms of social hierarchy. Articles 25(2)(a) and 25(2)(b) expressly permit state regulation of "secular activities" associated with religious practice and the opening of Hindu religious institutions to all classes and sections of Hindus.

The ERP doctrine serves this reformist agenda by allowing courts to reclassify harmful practices as "non-essential" and therefore subject to regulation. But this instrumentalisation comes at a cost. It grants the state, through the judiciary, the power to reshape religious traditions from the outside, a power that sits uneasily with the freedom that Article 25 is supposed to protect.

## Alternative Frameworks

Several scholars have proposed alternatives. One approach would abandon the essentiality inquiry altogether and protect all sincerely held religious practices, subjecting them to proportionality analysis under Article 25(1)'s limitations (public order, morality, health, and other fundamental rights). This is broadly the approach taken under the First Amendment of the US Constitution and Section 2(a) of the Canadian Charter.

Another approach would retain judicial review but shift from an "essentiality" test to a "sincere belief" test, asking only whether the claimant sincerely believes the practice to be religiously significant, without the court pronouncing on whether the belief is theologically correct.

## Conclusion

The ERP doctrine asks courts to do something that courts are structurally ill-equipped to do: determine theological truth. The result is a jurisprudence that is internally inconsistent, epistemologically vulnerable, and susceptible to majoritarian bias. A rights-based framework that protects sincere belief while subjecting all practices to proportionality analysis would better serve both religious freedom and social reform.
    `,
  },
  {
    id: "refugee-rights-india",
    title: "India's Refugee Policy: The Gap Between Practice and Protection",
    subtitle: "Without domestic legislation, administrative discretion fills the void",
    date: "2026-03-01",
    author: "hrs",
    tags: ["Refugee Rights", "International Law", "India"],
    readTime: "9 min",
    featured: false,
    sample: true,
    content: `
India is not a party to the 1951 Refugee Convention or its 1967 Protocol. It has no domestic refugee legislation. Yet it hosts a significant refugee and asylum-seeker population, including Tibetans, Sri Lankan Tamils, Rohingya, Afghans, and Chin refugees from Myanmar. The gap between India's practice and any coherent legal framework for protection is a matter of urgent concern.

## The Legal Vacuum

In the absence of dedicated legislation, refugees in India are governed by the Foreigners Act, 1946, and the Foreigners Order, 1948, which treat all non-citizens as "foreigners" and vest the executive with broad discretionary power to regulate their entry, stay, and removal. The Citizenship Amendment Act, 2019, created a pathway to citizenship for persecuted religious minorities from Afghanistan, Bangladesh, and Pakistan, but expressly excluded Muslims, a distinction that has been widely criticised on grounds of both equality and refugee protection.

The Supreme Court has invoked Article 21 to extend the right to life and personal liberty to non-citizens, including in the *National Human Rights Commission v State of Arunachal Pradesh* (1996) case concerning Chakma refugees. But Article 21 protections are ad hoc and litigation-dependent. They do not substitute for a systematic framework of refugee status determination, non-refoulement, and durable solutions.

## UNHCR's Role

The United Nations High Commissioner for Refugees operates in India on the basis of its global mandate and an informal arrangement with the Indian government. UNHCR conducts refugee status determination for certain populations (notably Afghans, Somalis, and Myanmar nationals) and issues refugee certificates, but these certificates have no legal force under Indian law. Their practical value depends entirely on executive discretion: whether the police, immigration authorities, and state governments choose to recognise them.

## The Non-Refoulement Question

The principle of non-refoulement, the prohibition on returning refugees to countries where they face persecution, is arguably a norm of customary international law binding on India regardless of its treaty obligations. The Supreme Court in *Ktaer Abbas Habib Al Qutaifi v Union of India* (1999) acknowledged non-refoulement as a component of Article 21. But more recent decisions, particularly regarding Rohingya deportations, have qualified this protection, allowing the executive wider latitude to deport on national security grounds.

## The Case for Legislation

A domestic refugee law would serve multiple purposes. It would establish a transparent and predictable procedure for status determination. It would clarify the rights of recognised refugees regarding work, education, health, and freedom of movement. It would embed non-refoulement as a binding legal obligation rather than a discretionary courtesy. And it would reduce the ad hoc, community-specific approach that currently determines protection outcomes based on political considerations rather than legal principles.

## Conclusion

India's approach to refugee protection rests on executive discretion, judicial intervention, and UNHCR's informal role. This patchwork is insufficient to guarantee the rights of those who flee persecution. A comprehensive domestic framework, consistent with India's obligations under customary international law and its own constitutional guarantees, is overdue.
    `,
  },
];

// ═══════════════════════════════════════════════════════════════
// FONTS & STYLES
// ═══════════════════════════════════════════════════════════════
const FONTS_LINK =
  "https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Newsreader:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400&family=Space+Mono:wght@400;700&display=swap";

const GlobalStyles = () => (
  <style>{`
    @import url('${FONTS_LINK}');

    :root {
      --ink: #111111;
      --paper: #faf8f4;
      --warm-white: #f2efe8;
      --ember: #b44d12;
      --ember-dark: #8a3a0d;
      --earth: #2d6a4f;
      --muted: #6d655a;
      --light-muted: #9b9389;
      --border: #d9d3c7;
      --border-light: #e8e3da;
      --tag-bg: #eee9df;
      --card-hover: #f7f4ee;
    }

    * { margin: 0; padding: 0; box-sizing: border-box; }

    body {
      background: var(--paper);
      color: var(--ink);
      font-family: 'Newsreader', Georgia, serif;
      -webkit-font-smoothing: antialiased;
      overflow-x: hidden;
    }

    ::selection {
      background: var(--ember);
      color: var(--paper);
    }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(24px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @keyframes lineGrow {
      from { transform: scaleX(0); }
      to { transform: scaleX(1); }
    }

    .fade-up {
      animation: fadeUp 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      opacity: 0;
    }

    .fade-in {
      animation: fadeIn 0.5s ease forwards;
      opacity: 0;
    }

    .stagger-1 { animation-delay: 0.08s; }
    .stagger-2 { animation-delay: 0.16s; }
    .stagger-3 { animation-delay: 0.24s; }
    .stagger-4 { animation-delay: 0.32s; }
    .stagger-5 { animation-delay: 0.4s; }
    .stagger-6 { animation-delay: 0.48s; }

    .post-card {
      transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .post-card:hover {
      transform: translateY(-2px);
    }

    a { color: inherit; text-decoration: none; }

    /* Scrollbar */
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: var(--paper); }
    ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }
  `}</style>
);

// ═══════════════════════════════════════════════════════════════
// COMPONENTS
// ═══════════════════════════════════════════════════════════════

const ScaleIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M12 3v18M3 12l4-8 4 8M13 12l4-8 4 8M5 16h6M15 16h6" />
  </svg>
);

const Header = ({ onNavigate, currentView }) => {
  return (
    <header style={{ borderBottom: "2px solid var(--ink)", background: "var(--paper)", position: "sticky", top: 0, zIndex: 100 }}>
      <div style={{ maxWidth: 1080, margin: "0 auto", padding: "0 24px" }}>
        {/* Top bar */}
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          padding: "10px 0 6px", borderBottom: "1px solid var(--border-light)",
          fontFamily: "'Space Mono', monospace", fontSize: "0.6rem",
          textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--light-muted)",
        }}>
          <span>{BLOG_CONFIG.established}</span>
          <span style={{ display: "flex", gap: 6, alignItems: "center" }}>
            <ScaleIcon size={12} />
            Rights, Justice, Intersectionality
          </span>
        </div>

        {/* Title */}
        <div style={{ padding: "16px 0 12px", textAlign: "center" }}>
          <h1
            onClick={() => onNavigate("home")}
            style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: "clamp(2rem, 5vw, 3.2rem)",
              fontWeight: 400,
              letterSpacing: "0.06em",
              cursor: "pointer",
              lineHeight: 1.1,
              color: "var(--ink)",
            }}
          >
            {BLOG_CONFIG.title}
          </h1>
          <p style={{
            fontFamily: "'Newsreader', serif",
            fontStyle: "italic",
            fontSize: "0.95rem",
            color: "var(--muted)",
            marginTop: 4,
          }}>
            {BLOG_CONFIG.subtitle}
          </p>
        </div>

        {/* Nav */}
        <nav style={{
          display: "flex", justifyContent: "center", gap: 32,
          padding: "8px 0 10px", borderTop: "1px solid var(--border-light)",
        }}>
          {[
            { key: "home", label: "Articles" },
            { key: "guides", label: "Guides" },
            { key: "about", label: "About HRS" },
            { key: "contribute", label: "Contribute" },
          ].map((item) => (
            <span
              key={item.key}
              onClick={() => onNavigate(item.key)}
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "0.65rem",
                textTransform: "uppercase",
                letterSpacing: "0.13em",
                cursor: "pointer",
                color: currentView === item.key ? "var(--ember)" : "var(--muted)",
                borderBottom: currentView === item.key ? "2px solid var(--ember)" : "2px solid transparent",
                paddingBottom: 4,
                transition: "all 0.25s ease",
              }}
              onMouseEnter={(e) => { if (currentView !== item.key) e.target.style.color = "var(--ember)"; }}
              onMouseLeave={(e) => { if (currentView !== item.key) e.target.style.color = "var(--muted)"; }}
            >
              {item.label}
            </span>
          ))}
        </nav>
      </div>
    </header>
  );
};

const Tag = ({ label, active, onClick }) => (
  <span
    onClick={onClick}
    style={{
      fontFamily: "'Space Mono', monospace",
      fontSize: "0.58rem",
      textTransform: "uppercase",
      letterSpacing: "0.1em",
      padding: "3px 9px",
      background: active ? "var(--ink)" : "var(--tag-bg)",
      color: active ? "var(--paper)" : "var(--muted)",
      cursor: onClick ? "pointer" : "default",
      transition: "all 0.2s ease",
      whiteSpace: "nowrap",
    }}
    onMouseEnter={(e) => {
      if (onClick && !active) {
        e.target.style.background = "var(--ink)";
        e.target.style.color = "var(--paper)";
      }
    }}
    onMouseLeave={(e) => {
      if (onClick && !active) {
        e.target.style.background = "var(--tag-bg)";
        e.target.style.color = "var(--muted)";
      }
    }}
  >
    {label}
  </span>
);

const AuthorBadge = ({ authorKey, size = "sm" }) => {
  const a = AUTHORS[authorKey] || AUTHORS.hrs;
  const dim = size === "sm" ? 30 : 38;
  const fontSize = size === "sm" ? "0.7rem" : "0.85rem";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: size === "sm" ? 8 : 10 }}>
      <div style={{
        width: dim, height: dim, borderRadius: "50%",
        background: a.color, display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "'DM Serif Display', serif", color: "var(--paper)",
        fontSize, fontWeight: 400, flexShrink: 0,
      }}>
        {a.initials}
      </div>
      <div>
        <div style={{ fontWeight: 600, fontSize: size === "sm" ? "0.8rem" : "0.9rem", lineHeight: 1.2 }}>{a.name}</div>
        <div style={{
          fontFamily: "'Space Mono', monospace", fontSize: "0.58rem",
          color: "var(--muted)", letterSpacing: "0.04em",
        }}>{a.role}</div>
      </div>
    </div>
  );
};

const FeaturedPost = ({ post, onRead }) => (
  <article
    className="fade-up stagger-2 post-card"
    onClick={() => onRead(post.id)}
    style={{
      borderBottom: "1px solid var(--border)",
      paddingBottom: 36,
      marginBottom: 36,
      cursor: "pointer",
      position: "relative",
    }}
  >
    <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 14 }}>
      <span style={{
        fontFamily: "'Space Mono', monospace", fontSize: "0.55rem",
        textTransform: "uppercase", letterSpacing: "0.14em",
        background: "var(--ember)", color: "var(--paper)",
        padding: "3px 10px", fontWeight: 700,
      }}>
        Latest
      </span>
      {post.sample && <span style={{
        fontFamily: "'Space Mono', monospace", fontSize: "0.55rem",
        textTransform: "uppercase", letterSpacing: "0.14em",
        background: "var(--border)", color: "var(--muted)",
        padding: "3px 10px", fontWeight: 400, fontStyle: "italic",
      }}>
        Sample
      </span>}
      <span style={{
        fontFamily: "'Space Mono', monospace", fontSize: "0.58rem",
        letterSpacing: "0.08em", color: "var(--light-muted)",
      }}>
        {formatDate(post.date)} / {post.readTime}
      </span>
    </div>

    <h2 style={{
      fontFamily: "'DM Serif Display', serif",
      fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
      fontWeight: 400, lineHeight: 1.18,
      marginBottom: 10, maxWidth: 780, letterSpacing: "0.01em",
    }}>
      {post.title}
    </h2>

    <p style={{
      fontFamily: "'Newsreader', serif", fontStyle: "italic",
      fontSize: "1.05rem", color: "var(--muted)",
      lineHeight: 1.5, maxWidth: 620, marginBottom: 16,
    }}>
      {post.subtitle}
    </p>

    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {post.tags.map((t) => <Tag key={t} label={t} />)}
      </div>
      <AuthorBadge authorKey={post.author} />
    </div>
  </article>
);

const PostCard = ({ post, onRead, index }) => (
  <article
    className={`fade-up stagger-${Math.min(index + 3, 6)} post-card`}
    onClick={() => onRead(post.id)}
    style={{
      padding: "20px 0 20px 22px",
      borderLeft: "2px solid var(--border)",
      cursor: "pointer",
      transition: "border-color 0.3s ease",
    }}
    onMouseEnter={(e) => (e.currentTarget.style.borderLeftColor = "var(--ember)")}
    onMouseLeave={(e) => (e.currentTarget.style.borderLeftColor = "var(--border)")}
  >
    <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 8 }}>
      <span style={{
        fontFamily: "'Space Mono', monospace", fontSize: "0.58rem",
        letterSpacing: "0.08em", color: "var(--light-muted)",
      }}>
        {formatDate(post.date)} / {post.readTime}
      </span>
      {post.sample && <span style={{
        fontFamily: "'Space Mono', monospace", fontSize: "0.5rem",
        textTransform: "uppercase", letterSpacing: "0.1em",
        background: "var(--border)", color: "var(--muted)",
        padding: "2px 7px", fontStyle: "italic",
      }}>
        Sample
      </span>}
    </div>

    <h3 style={{
      fontFamily: "'DM Serif Display', serif",
      fontSize: "clamp(1.15rem, 2.2vw, 1.45rem)",
      fontWeight: 400, lineHeight: 1.25, margin: "0 0 6px",
    }}>
      {post.title}
    </h3>

    <p style={{
      fontFamily: "'Newsreader', serif", fontStyle: "italic",
      fontSize: "0.9rem", color: "var(--muted)", lineHeight: 1.45, marginBottom: 12,
    }}>
      {post.subtitle}
    </p>

    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
      <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
        {post.tags.map((t) => <Tag key={t} label={t} />)}
      </div>
      <AuthorBadge authorKey={post.author} size="sm" />
    </div>
  </article>
);

const PostView = ({ post, onBack }) => {
  const ref = useRef(null);
  useEffect(() => { if (ref.current) ref.current.scrollTop = 0; }, [post]);

  const renderContent = (raw) => {
    const lines = raw.trim().split("\n");
    const elements = [];
    let paraBuffer = [];

    const flushPara = () => {
      if (paraBuffer.length > 0) {
        const text = paraBuffer.join(" ");
        elements.push(
          <p key={`p-${elements.length}`} style={{
            fontSize: "1.05rem", lineHeight: 1.9, marginBottom: 20,
            color: "#1a1a1a", fontWeight: 300,
          }} dangerouslySetInnerHTML={{
            __html: text.replace(/\*(.*?)\*/g, "<em>$1</em>"),
          }} />
        );
        paraBuffer = [];
      }
    };

    lines.forEach((line, i) => {
      if (line.startsWith("## ")) {
        flushPara();
        elements.push(
          <h2 key={`h-${i}`} style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: "1.4rem", fontWeight: 400,
            margin: "36px 0 14px", paddingBottom: 8,
            borderBottom: "1px solid var(--border-light)",
            letterSpacing: "0.01em",
          }}>
            {line.replace("## ", "")}
          </h2>
        );
      } else if (line.trim() === "") {
        flushPara();
      } else {
        paraBuffer.push(line.trim());
      }
    });
    flushPara();
    return elements;
  };

  return (
    <div ref={ref} style={{ maxHeight: "100%", overflow: "auto" }}>
      <div style={{ maxWidth: 680, margin: "0 auto", padding: "36px 24px 80px" }}>
        <button onClick={onBack} className="fade-up" style={{
          background: "none", border: "none",
          fontFamily: "'Space Mono', monospace", fontSize: "0.65rem",
          textTransform: "uppercase", letterSpacing: "0.14em",
          color: "var(--muted)", cursor: "pointer",
          padding: "4px 0", marginBottom: 28,
          display: "flex", alignItems: "center", gap: 6,
        }}
          onMouseEnter={(e) => (e.target.style.color = "var(--ember)")}
          onMouseLeave={(e) => (e.target.style.color = "var(--muted)")}
        >
          {"<-"} All articles
        </button>

        <div className="fade-up stagger-1" style={{ display: "flex", gap: 6, marginBottom: 14, flexWrap: "wrap" }}>
          {post.tags.map((t) => <Tag key={t} label={t} />)}
        </div>

        <h1 className="fade-up stagger-2" style={{
          fontFamily: "'DM Serif Display', serif",
          fontSize: "clamp(1.8rem, 4.5vw, 2.6rem)",
          fontWeight: 400, lineHeight: 1.15,
          letterSpacing: "0.005em", marginBottom: 10,
        }}>
          {post.title}
        </h1>

        <p className="fade-up stagger-3" style={{
          fontFamily: "'Newsreader', serif", fontStyle: "italic",
          fontSize: "1.1rem", color: "var(--muted)", lineHeight: 1.5, marginBottom: 24,
        }}>
          {post.subtitle}
        </p>

        <div className="fade-up stagger-3" style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          marginBottom: 36, paddingBottom: 20, borderBottom: "2px solid var(--ink)", flexWrap: "wrap", gap: 10,
        }}>
          <AuthorBadge authorKey={post.author} size="lg" />
          <span style={{
            fontFamily: "'Space Mono', monospace", fontSize: "0.6rem",
            color: "var(--light-muted)", letterSpacing: "0.06em",
          }}>
            {formatDate(post.date)} / {post.readTime} read
          </span>
        </div>

        <div className="fade-up stagger-4">{renderContent(post.content)}</div>

        <div style={{
          marginTop: 56, paddingTop: 20, borderTop: "2px solid var(--ink)",
          display: "flex", justifyContent: "space-between", alignItems: "center",
        }}>
          <span style={{
            fontFamily: "'Space Mono', monospace", fontSize: "0.58rem",
            textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--light-muted)",
          }}>
            {BLOG_CONFIG.title} / {BLOG_CONFIG.subtitle}
          </span>
          <span style={{
            fontFamily: "'Space Mono', monospace", fontSize: "0.58rem",
            color: "var(--light-muted)", letterSpacing: "0.06em",
          }}>
            {new Date().getFullYear()}
          </span>
        </div>
      </div>
    </div>
  );
};

const AboutView = () => (
  <div style={{ maxWidth: 620, margin: "0 auto", padding: "48px 24px 80px" }}>
    <h1 className="fade-up" style={{
      fontFamily: "'DM Serif Display', serif", fontSize: "2.2rem", fontWeight: 400, marginBottom: 6,
    }}>
      About HRS
    </h1>
    <div className="fade-up stagger-1" style={{
      width: 60, height: 2, background: "var(--ember)", marginBottom: 28,
      animation: "lineGrow 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.3s forwards",
      transformOrigin: "left",
    }} />

    <div className="fade-up stagger-2">
      <p style={{ fontSize: "1.05rem", lineHeight: 1.85, marginBottom: 18, fontWeight: 300 }}>
        The <strong>Human Rights Society (HRS)</strong> is a student-run body at the West Bengal National University of
        Juridical Sciences (NUJS), Kolkata, dedicated to fostering critical engagement with human rights questions among
        law students.
      </p>
      <p style={{ fontSize: "1.05rem", lineHeight: 1.85, marginBottom: 18, fontWeight: 300 }}>
        Through dialogue sessions, reading groups, invited lectures, and collaborative research, HRS creates spaces for
        students to engage with issues of intersectionality, marginality, constitutional rights, international humanitarian
        law, refugee protection, and the structural conditions that shape access to justice.
      </p>
      <p style={{ fontSize: "1.05rem", lineHeight: 1.85, marginBottom: 18, fontWeight: 300 }}>
        <strong>The HRS Brief</strong> is our publication arm, a platform for student writing on human rights themes. We
        welcome contributions from across the NUJS community and from guest writers at other institutions.
      </p>
    </div>

    <h2 className="fade-up stagger-3" style={{
      fontFamily: "'DM Serif Display', serif", fontSize: "1.5rem",
      fontWeight: 400, marginTop: 36, marginBottom: 16,
    }}>
      Office Bearers
    </h2>
    <div className="fade-up stagger-4" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {OFFICE_BEARERS.map((ob) => (
        <div key={ob.name} style={{
          display: "flex", alignItems: "center", gap: 12,
          padding: "12px 16px", background: "var(--warm-white)", borderLeft: `3px solid ${ob.color}`,
        }}>
          <div style={{
            width: 36, height: 36, borderRadius: "50%", background: ob.color,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "'DM Serif Display', serif", color: "var(--paper)",
            fontSize: "0.8rem", flexShrink: 0,
          }}>{ob.initials}</div>
          <div>
            <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>{ob.name}</div>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.6rem", color: "var(--muted)", letterSpacing: "0.04em" }}>{ob.role}</div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const GuidesListView = ({ onOpenGuide }) => (
  <div style={{ maxWidth: 720, margin: "0 auto", padding: "48px 24px 80px" }}>
    <h1 className="fade-up" style={{
      fontFamily: "'DM Serif Display', serif", fontSize: "2.2rem", fontWeight: 400, marginBottom: 6,
    }}>
      Guides
    </h1>
    <div className="fade-up stagger-1" style={{
      width: 60, height: 2, background: "var(--earth)", marginBottom: 12,
    }} />
    <p className="fade-up stagger-1" style={{
      fontFamily: "'Newsreader', serif", fontStyle: "italic",
      fontSize: "0.95rem", color: "var(--muted)", marginBottom: 36, lineHeight: 1.6,
    }}>
      Practical introductions to human rights frameworks, research methods, and advocacy tools.
    </p>

    <div className="fade-up stagger-2" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {GUIDES.map((guide, i) => (
        <div
          key={guide.id}
          className={`post-card fade-up stagger-${Math.min(i + 2, 6)}`}
          onClick={() => onOpenGuide(guide.id)}
          style={{
            display: "flex", gap: 20, alignItems: "flex-start",
            padding: "20px 24px", background: "var(--warm-white)",
            borderLeft: "3px solid var(--earth)", cursor: "pointer",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderLeftColor = "var(--ember)";
            e.currentTarget.style.background = "var(--card-hover)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderLeftColor = "var(--earth)";
            e.currentTarget.style.background = "var(--warm-white)";
          }}
        >
          <div style={{
            fontFamily: "'DM Serif Display', serif", fontSize: "1.8rem",
            color: "var(--border)", lineHeight: 1, flexShrink: 0, width: 40, textAlign: "center",
          }}>
            {guide.icon}
          </div>
          <div>
            <h3 style={{
              fontFamily: "'DM Serif Display', serif", fontSize: "1.2rem",
              fontWeight: 400, lineHeight: 1.25, marginBottom: 4,
            }}>
              {guide.title}
            </h3>
            <p style={{
              fontFamily: "'Newsreader', serif", fontStyle: "italic",
              fontSize: "0.88rem", color: "var(--muted)", lineHeight: 1.45,
            }}>
              {guide.subtitle}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const GuideDetailView = ({ guide, onBack }) => {
  const ref = useRef(null);
  useEffect(() => { if (ref.current) ref.current.scrollTop = 0; }, [guide]);

  const renderContent = (raw) => {
    const lines = raw.trim().split("\n");
    const elements = [];
    let paraBuffer = [];

    const flushPara = () => {
      if (paraBuffer.length > 0) {
        const text = paraBuffer.join(" ");
        elements.push(
          <p key={`p-${elements.length}`} style={{
            fontSize: "1.05rem", lineHeight: 1.9, marginBottom: 20,
            color: "#1a1a1a", fontWeight: 300,
          }} dangerouslySetInnerHTML={{
            __html: text.replace(/\*(.*?)\*/g, "<em>$1</em>"),
          }} />
        );
        paraBuffer = [];
      }
    };

    lines.forEach((line, i) => {
      if (line.startsWith("## ")) {
        flushPara();
        elements.push(
          <h2 key={`h-${i}`} style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: "1.4rem", fontWeight: 400,
            margin: "36px 0 14px", paddingBottom: 8,
            borderBottom: "1px solid var(--border-light)",
          }}>
            {line.replace("## ", "")}
          </h2>
        );
      } else if (line.trim() === "") {
        flushPara();
      } else {
        paraBuffer.push(line.trim());
      }
    });
    flushPara();
    return elements;
  };

  return (
    <div ref={ref} style={{ maxHeight: "100%", overflow: "auto" }}>
      <div style={{ maxWidth: 680, margin: "0 auto", padding: "36px 24px 80px" }}>
        <button onClick={onBack} className="fade-up" style={{
          background: "none", border: "none",
          fontFamily: "'Space Mono', monospace", fontSize: "0.65rem",
          textTransform: "uppercase", letterSpacing: "0.14em",
          color: "var(--muted)", cursor: "pointer",
          padding: "4px 0", marginBottom: 28,
          display: "flex", alignItems: "center", gap: 6,
        }}
          onMouseEnter={(e) => (e.target.style.color = "var(--ember)")}
          onMouseLeave={(e) => (e.target.style.color = "var(--muted)")}
        >
          {"<-"} All guides
        </button>

        <div className="fade-up stagger-1" style={{
          fontFamily: "'DM Serif Display', serif", fontSize: "2rem",
          color: "var(--earth)", lineHeight: 1, marginBottom: 12,
        }}>
          Guide {guide.icon}
        </div>

        <h1 className="fade-up stagger-2" style={{
          fontFamily: "'DM Serif Display', serif",
          fontSize: "clamp(1.8rem, 4.5vw, 2.4rem)",
          fontWeight: 400, lineHeight: 1.15, marginBottom: 10,
        }}>
          {guide.title}
        </h1>

        <p className="fade-up stagger-3" style={{
          fontFamily: "'Newsreader', serif", fontStyle: "italic",
          fontSize: "1.1rem", color: "var(--muted)", lineHeight: 1.5,
          marginBottom: 32, paddingBottom: 20, borderBottom: "2px solid var(--ink)",
        }}>
          {guide.subtitle}
        </p>

        <div className="fade-up stagger-4">{renderContent(guide.content)}</div>

        <div style={{
          marginTop: 56, paddingTop: 20, borderTop: "2px solid var(--ink)",
          textAlign: "center",
        }}>
          <span style={{
            fontFamily: "'Space Mono', monospace", fontSize: "0.58rem",
            textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--light-muted)",
          }}>
            {BLOG_CONFIG.title} / Guides
          </span>
        </div>
      </div>
    </div>
  );
};

const ContributeView = () => (
  <div style={{ maxWidth: 620, margin: "0 auto", padding: "48px 24px 80px" }}>
    <h1 className="fade-up" style={{
      fontFamily: "'DM Serif Display', serif", fontSize: "2.2rem", fontWeight: 400, marginBottom: 6,
    }}>
      Contribute
    </h1>
    <div className="fade-up stagger-1" style={{
      width: 60, height: 2, background: "var(--earth)", marginBottom: 28,
    }} />

    <div className="fade-up stagger-2">
      <p style={{ fontSize: "1.05rem", lineHeight: 1.85, marginBottom: 18, fontWeight: 300 }}>
        <strong>The HRS Brief</strong> welcomes submissions from NUJS students and guest contributors from other
        institutions. We are interested in pieces that engage seriously with human rights questions, whether through
        doctrinal analysis, policy critique, comparative study, or reflective commentary.
      </p>

      <h2 style={{
        fontFamily: "'DM Serif Display', serif", fontSize: "1.35rem",
        fontWeight: 400, margin: "32px 0 14px",
      }}>
        Submission Guidelines
      </h2>

      <div style={{
        background: "var(--warm-white)", padding: "20px 24px",
        borderLeft: "3px solid var(--earth)", marginBottom: 20,
      }}>
        <p style={{ fontSize: "0.95rem", lineHeight: 1.8, marginBottom: 10, fontWeight: 300 }}>
          <strong>Length:</strong> 1,500 to 3,000 words for analytical pieces; 800 to 1,500 words for commentaries and reflections.
        </p>
        <p style={{ fontSize: "0.95rem", lineHeight: 1.8, marginBottom: 10, fontWeight: 300 }}>
          <strong>Citations:</strong> NUJS 2nd Edition citation standard preferred. OSCOLA accepted for guest contributors from other institutions.
        </p>
        <p style={{ fontSize: "0.95rem", lineHeight: 1.8, marginBottom: 10, fontWeight: 300 }}>
          <strong>Style:</strong> British English. Accessible prose. Technical rigour without unnecessary jargon.
        </p>
        <p style={{ fontSize: "0.95rem", lineHeight: 1.8, fontWeight: 300 }}>
          <strong>Themes:</strong> Constitutional rights, international humanitarian law, refugee and migrant rights, gender and sexuality, caste and intersectionality, disability rights, environmental justice, and related areas.
        </p>
      </div>

      <p style={{ fontSize: "1.05rem", lineHeight: 1.85, fontWeight: 300 }}>
        Submissions may be sent to the HRS Editorial Board. All pieces undergo editorial review. We aim to respond within two weeks of submission.
      </p>
    </div>
  </div>
);

// ═══════════════════════════════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════════════════════════════
function formatDate(dateStr) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

function getAllTags(posts) {
  const set = new Set();
  posts.forEach((p) => p.tags.forEach((t) => set.add(t)));
  return Array.from(set).sort();
}

// ═══════════════════════════════════════════════════════════════
// APP
// ═══════════════════════════════════════════════════════════════
export default function App() {
  const [view, setView] = useState("home");
  const [activePost, setActivePost] = useState(null);
  const [activeGuide, setActiveGuide] = useState(null);
  const [activeTag, setActiveTag] = useState(null);

  const allTags = getAllTags(POSTS);
  const filteredPosts = activeTag ? POSTS.filter((p) => p.tags.includes(activeTag)) : POSTS;
  const featured = filteredPosts.find((p) => p.featured);
  const rest = filteredPosts.filter((p) => !p.featured);

  const openPost = (id) => {
    setActivePost(POSTS.find((p) => p.id === id));
    setView("post");
  };

  const openGuide = (id) => {
    setActiveGuide(GUIDES.find((g) => g.id === id));
    setView("guide-detail");
  };

  const navigate = (target) => {
    setView(target);
    setActivePost(null);
    setActiveGuide(null);
    if (target === "home") setActiveTag(null);
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--paper)" }}>
      <GlobalStyles />
      <Header onNavigate={navigate} currentView={view === "guide-detail" ? "guides" : view} />

      {view === "home" && (
        <main style={{ maxWidth: 1080, margin: "0 auto", padding: "32px 24px 80px" }}>
          {/* Tagline bar */}
          <div className="fade-up stagger-1" style={{
            textAlign: "center", padding: "0 0 28px",
            borderBottom: "1px solid var(--border-light)", marginBottom: 32,
          }}>
            <p style={{
              fontFamily: "'Newsreader', serif", fontStyle: "italic",
              fontSize: "0.95rem", color: "var(--muted)", maxWidth: 560, margin: "0 auto",
            }}>
              {BLOG_CONFIG.tagline}
            </p>
          </div>

          {/* Tags */}
          <div className="fade-up stagger-1" style={{
            display: "flex", gap: 7, marginBottom: 32, flexWrap: "wrap", alignItems: "center",
          }}>
            <span style={{
              fontFamily: "'Space Mono', monospace", fontSize: "0.55rem",
              textTransform: "uppercase", letterSpacing: "0.14em",
              color: "var(--light-muted)", marginRight: 6,
            }}>
              Topics:
            </span>
            <Tag label="All" active={!activeTag} onClick={() => setActiveTag(null)} />
            {allTags.map((t) => <Tag key={t} label={t} active={activeTag === t} onClick={() => setActiveTag(t)} />)}
          </div>

          {featured && <FeaturedPost post={featured} onRead={openPost} />}

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 420px), 1fr))",
            gap: 28,
          }}>
            {rest.map((p, i) => <PostCard key={p.id} post={p} onRead={openPost} index={i} />)}
          </div>

          {filteredPosts.length === 0 && (
            <p style={{
              fontFamily: "'Newsreader', serif", fontStyle: "italic",
              color: "var(--muted)", fontSize: "1.05rem",
              textAlign: "center", padding: "48px 0",
            }}>
              No articles found for this topic.
            </p>
          )}
        </main>
      )}

      {view === "post" && activePost && <PostView post={activePost} onBack={() => navigate("home")} />}
      {view === "guides" && <GuidesListView onOpenGuide={openGuide} />}
      {view === "guide-detail" && activeGuide && <GuideDetailView guide={activeGuide} onBack={() => navigate("guides")} />}
      {view === "about" && <AboutView />}
      {view === "contribute" && <ContributeView />}
    </div>
  );
}
