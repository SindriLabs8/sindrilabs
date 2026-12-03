type RelatedGroup = "markets" | "economy" | "business" | "tech-policy" | "opinion" | "deep-dives";

type StoryImage = { file: string; alt: string; caption: string };
type StorySection = {
    id: string;
    title: string;
    paragraph: string;
    subsection?: boolean;
    followedByQuote?: boolean;
};

export type Story = {
    slug: string;
    relatedGroup: RelatedGroup;
    title: string;
    summary: string;
    author: string;
    time: string;
    image?: StoryImage;
    insight: string;
    quote: string;
    takeaway: string;
    body?: StorySection[];
};

const financialDistrict = {
    file: "financial-district.webp",
    alt: "Pedestrians at street level in New York’s Financial District, beneath an American flag",
    caption: "The Financial District, New York. Illustration by Trial Post.",
};

export const lead: Story = {
    slug: "the-world-is-repricing-the-cost-of-money",
    relatedGroup: "economy",
    title: "The world is repricing the cost of money",
    summary:
        "As central banks diverge, investors and governments are confronting a question they spent a decade avoiding: what if cheap money isn’t coming back?",
    author: "Eleanor Voss",
    time: "06:40",
    image: financialDistrict,
    insight:
        "For much of the past decade, financial markets treated low borrowing costs as a permanent fact. Cheap money made distant profits more valuable, helped governments finance deficits and gave companies time to make ambitious bets. In the uneven aftermath of inflation, that shared assumption is giving way to a more complicated world.",
    quote:
        "The real shift is not where rates settle. It is that nobody can take their destination for granted.",
    body: [
        {
            id: "what-bond-yields-reveal",
            title: "What bond yields reveal",
            paragraph:
                "The change is most visible in longer-dated government bonds. A central bank can lower its overnight rate and still see the cost of borrowing for ten years barely move. Long-term investors have to think about inflation, future bond supply and how much compensation they need for taking on that uncertainty.",
        },
        {
            id: "why-rate-cycles-diverge",
            title: "Why rate cycles diverge",
            paragraph:
                "The same divergence plays out across borders. An economy with softer demand can have room to ease even as another waits for wage growth to cool. There is no single global interest-rate cycle to trade. Exchange rates, rather than moving neatly together, increasingly reflect which parts of the world have room to adjust.",
            followedByQuote: true,
        },
        {
            id: "the-cost-of-borrowing",
            title: "The cost of borrowing",
            paragraph:
                "Even when yields fall from a peak, they can remain well above the lows borrowers built their plans around. For someone making a ten-year commitment, that distinction can matter far more than the timing of a single rate decision.",
        },
        {
            id: "how-businesses-adjust",
            title: "How businesses adjust",
            paragraph:
                "For businesses, the adjustment arrives through a series of practical decisions. A factory expansion is re-examined at a higher hurdle rate. A property firm waits to refinance. A software company that once defended heavy investment with the promise of future growth is asked when it expects to generate cash.",
            subsection: true,
        },
        {
            id: "how-governments-adjust",
            title: "How governments adjust",
            paragraph:
                "Governments face a slower reckoning. Higher yields take years to feed through as older debt matures and new bonds are issued. The effect can therefore build even if the latest economic data are benign. Over time, a rising interest bill competes with spending on services, infrastructure and new investment.",
            subsection: true,
        },
    ],
    takeaway:
        "The important distinction is between a turn in the cycle and a return to the past. Falling rates may relieve some pressure without restoring the conditions that made leverage look harmless. The question for the next round of investment is what still makes sense if the money stays more expensive than expected.",
};

export const briefing: Story[] = [
    {
        slug: "treasury-yields-climb-as-investors-pare-rate-cut-bets",
        relatedGroup: "markets",
        title: "Treasury yields climb as investors pare rate-cut bets",
        summary:
            "Longer-dated bonds bore the brunt of a reassessment of how quickly US policy might ease.",
        author: "Julian Reyes",
        time: "08:42",
        insight:
            "The clearest action in the bond market was not at its shortest maturities. Instead, traders asked how much yield they should demand to lend for a decade. That question becomes more pressing when government borrowing remains heavy.",
        quote: "A rate cut is a decision. A bond yield is a negotiation.",
        takeaway:
            "The next auction offers a more useful signal than a single day’s move. Look for whether investors still want to hold duration when the new supply actually arrives.",
    },
    {
        slug: "europe-rethinks-its-industrial-playbook",
        relatedGroup: "business",
        title: "Europe rethinks its industrial playbook",
        summary:
            "The debate is moving from how much to subsidise to what the continent should build for itself.",
        author: "Lucia Moreau",
        time: "07:55",
        insight:
            "European policymakers are increasingly making distinctions between industries they want to support and supply chains they cannot afford to lose. That distinction leaves room for a more selective policy than a race to match the largest available subsidies.",
        quote:
            "Resilience is about where you have alternatives, not whether you can do everything at home.",
        takeaway:
            "The practical test is whether public money makes projects easier to complete. A dependable grid connection or a faster permit can matter more than a larger headline commitment.",
    },
    {
        slug: "the-ai-boom-meets-its-next-bottleneck",
        relatedGroup: "tech-policy",
        title: "The AI boom meets its next bottleneck",
        summary:
            "As data centre plans multiply, a reliable connection to the grid is becoming the scarce resource.",
        author: "Maya Chen",
        time: "07:20",
        insight:
            "Building a data centre can take less time than upgrading the grid that supplies it. That mismatch has made access to electricity an early design decision, influencing where new facilities go and who is able to finance them.",
        quote: "The limiting factor is moving from the chip to the socket.",
        takeaway:
            "Watch which projects have secured real connections rather than only announcing capacity. The gap between those two figures is where much of the investment risk now sits.",
    },
];

export const dispatches: Story[] = [
    {
        slug: "the-quiet-return-of-the-bond-market",
        relatedGroup: "markets",
        title: "The quiet return of the bond market",
        summary:
            "After a bruising reset, fixed income is once again doing the work investors once expected of it.",
        author: "Julian Reyes",
        time: "06:25",
        image: {
            file: "london.webp",
            alt: "The City of London skyline viewed from the Thames",
            caption: "The City of London. Illustration by Trial Post.",
        },
        insight:
            "With cash no longer the only source of a meaningful yield, investors are reassessing the appeal of holding bonds to maturity. This change is less about timing an imminent rally than about getting paid to wait.",
        quote: "Income is no longer the footnote in fixed income.",
        takeaway:
            "Quality and duration still matter. Being paid more to own bonds does not make all bonds equally attractive, and investors taking credit risk should ask what they are getting in return.",
    },
    {
        slug: "who-will-pay-for-the-ai-power-bill",
        relatedGroup: "tech-policy",
        title: "Who will pay for the AI power bill?",
        summary: "The promise of cheap computation is colliding with a decidedly physical constraint.",
        author: "Maya Chen",
        time: "06:15",
        image: {
            file: "data-centre.webp",
            alt: "Rows of dark data centre servers",
            caption: "A data centre server aisle. Illustration by Trial Post.",
        },
        insight:
            "A single large computing campus can transform a utility’s plans for a region. New substations and transmission infrastructure often last decades, even when the commercial projects that triggered them have much shorter planning horizons.",
        quote: "The question is who shoulders the risk if the electricity demand never arrives.",
        takeaway:
            "Long-term contracts and meaningful deposits can help align the interests of computing companies and ordinary ratepayers. The important provision is what happens when a developer walks away.",
    },
    {
        slug: "the-new-map-of-global-trade",
        relatedGroup: "deep-dives",
        title: "The new map of global trade",
        summary:
            "Tariffs and industrial policy are changing the route goods take, not ending their journey.",
        author: "Samir Desai",
        time: "06:00",
        image: {
            file: "port.webp",
            alt: "Stacks of shipping containers and cranes at a port",
            caption: "Containers at a commercial port. Illustration by Trial Post.",
        },
        insight:
            "A shift in a country’s largest trading partner does not necessarily mean its supply chains have changed. Components travel through several countries before final assembly, and traditional trade statistics record only part of that journey.",
        quote: "Globalisation is not disappearing. It is taking a less direct route.",
        takeaway:
            "To see whether a supply chain has really diversified, follow where its components and skilled labour come from. The flag on the last container tells only a fraction of the story.",
    },
    {
        slug: "why-we-should-stop-waiting-for-normal",
        relatedGroup: "opinion",
        title: "Why we should stop waiting for normal",
        summary:
            "The task is not to recover a lost era of stability, but to build institutions that can handle change.",
        author: "Clara Rahman",
        time: "05:45",
        insight:
            "Invoking a return to normal can be comforting, but it can also excuse choices designed around a set of circumstances that no longer exist. Resilience starts by being honest about which of our assumptions have failed.",
        quote:
            "The best institutions are not those that predict every shock, but those that have room to respond.",
        takeaway:
            "Rather than predicting when ambiguity will end, design budgets, organisations and rules to work across more than one plausible future.",
    },
];

export const stories = [...briefing, lead, ...dispatches];

export const storyPath = (story: Story) => `/blog/article/${story.slug}`;
export const imagePath = (image: StoryImage) => `/editorial/${image.file}`;

export function readingTime(story: Story, wordsPerMinute = 160) {
    const text = [
        story.summary,
        story.insight,
        ...(story.body?.map(({ paragraph }) => paragraph) ?? []),
        story.quote,
        story.takeaway,
    ];
    return Math.max(1, Math.ceil(text.join(" ").split(/\s+/).length / wordsPerMinute));
}
