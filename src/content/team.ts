export type TeamLinks = {
    linkedin?: string;
    github?: string;
    portfolio?: string;
};

export type TeamMember = {
    name: string;
    /** Path under public/, or null to show initials. */
    headshot: string | null;
    /** Avatar color behind the initials. */
    color: string;
    /** Paragraphs, 150 to 250 words total. */
    bio: string[];
    email: string;
    links: TeamLinks;
};

const STUB_LINKS: TeamLinks = { linkedin: "#", github: "#", portfolio: "#" };

/** Placeholder bio for members who have not sent theirs yet. */
function stubBio(first: string): string[] {
    return [
        `${first} is a Computer Science student at the University of Utah and a developer on Cadenza, our capstone project. Bio coming soon: degree and graduation date, what ${first} worked on in Cadenza, other research or project affiliations, and interests outside of school.`,
    ];
}

/** In display order. */
export const TEAM: TeamMember[] = [
    {
        name: "Caleb Standfield",
        headshot: "caleb-headshot.jpeg",
        color: "#ff6467",
        bio: [
            "I'm a full stack engineer with a backend and systems lean, graduating in December 2026 from the University of Utah with a B.S. in Computer Science on the AI track, a Japanese minor, and a Data Science Certificate.",
            "In summer 2026 I was a Software Engineer Intern at Adobe, where I built an LLM code migration pipeline that moves AppMeasurement analytics code to the Web SDK, from ingest through deterministic and LLM translation to writeback.",
        ],
        email: "calebjstandfield@gmail.com",
        links: {
            linkedin: "https://www.linkedin.com/in/caleb-standfield/",
            github: "https://github.com/CalebStandfield",
            portfolio: "https://calebstandfield.dev",
        },
    },
    {
        name: "Kevin Cuellar",
        headshot: "kevin-headshot.jpg",
        color: "#0a84ff",
        bio: [
            "I'm a full stack engineer graduating with a B.S. in Computer Science and a minor in Mathematics. I'm most drawn to computer networking and cryptography, especially the theory underneath them: how data moves between machines, how to keep it private and trustworthy along the way, and the math that proves they work.",
            "I have professional experience building backend systems, and I'm currently working at Motorola Solutions as the primary developer building a customer-facing iPhone app."
        ],
        email: "kevcuellar2003@gmail.com",
        links: {
            linkedin: "https://www.linkedin.com/in/kevin-cuellar",
            github: "https://github.com/Berglets",
        },
    },
    {
        name: "Troy",
        headshot: "troy-headshot.jpeg",
        color: "#30d158",
        bio: [
            "Hi, I'm a Computer Science BS student graduating December 2026. I enjoy designing backend systems and experimenting with tradeoffs at every decision. Last summer I interned at a SaaS company called Whova, where I shipped full stack user-facing features for their events platform from responsive UI frontends to performant backend business logic.",
            "I hope you enjoy your time with Cadenza.",
        ],
        email: "troylu8@gmail.com",
        links: {
            linkedin: "https://www.linkedin.com/in/troy-lu/",
            github: "https://github.com/troylu8",
            portfolio: "https://troylu.com",
        },
    },
    {
        name: "David Cosby",
        headshot: "davidcosby-pfp.png",
        color: "#ff9f0a",
        bio: [
            "I am a software engineer with a passion for low-level systems programming and scalable software infrastructure. As an intern, I worked summer and fall of 2025 at Intel, where I piloted the use of Rust in their embedded graphics firmware. In summer 2026, I helped speed up and expand the capabilities of an in-house distributed physics simulator and custom type system at a startup called Sedaro.", "After graduating this December from the University of Utah with a B.S. in Computer Science, I'm joining the Mission Systems team at Reliable Robotics where I'll help ship FAA-certified autonomous cargo aircraft systems.",
        ],
        email: "davjcosby@gmail.com",
        links: {
            linkedin: "https://www.linkedin.com/in/davjcosby/",
            github: "https://github.com/davjcosby",
            portfolio: "https://davjcosby.github.io/",
        },
    },
];
