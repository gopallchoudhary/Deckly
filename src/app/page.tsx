import {
	ArrowDownIcon,
	ArrowRightIcon,
	CheckIcon,
	ChevronDownIcon,
	LayersIcon,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import spokePhoto from "../../public/spoke-bike-repair.webp";
import { LandingMobileNav } from "./landing-mobile-nav";
import styles from "./landing.module.css";

export const metadata: Metadata = {
	description:
		"Turn a startup idea into an editable pitch deck with AI-written slides and illustrations. Present fullscreen or export to PowerPoint or PDF.",
};

const sections = [
	{ href: "#how-it-works", label: "How it works" },
	{ href: "#pricing", label: "Pricing" },
	{ href: "#faq", label: "FAQ" },
];

const sampleSlides = [
	"The idea",
	"The problem",
	"The solution",
	"Who it’s for",
	"Business model",
];

const steps = [
	{
		title: "Describe your idea",
		description:
			"Tell Deckly what you’re building, who it’s for, and what problem it solves. A few sentences are enough to start.",
	},
	{
		title: "Generate a draft",
		description:
			"Deckly organizes your idea into 5–8 slides and generates slide copy and illustrations.",
	},
	{
		title: "Make it yours",
		description:
			"Edit slide titles and copy, present fullscreen, or export your deck to PowerPoint or PDF.",
	},
];

const features = [
	"AI-generated slide copy and illustrations",
	"Editable slide titles and copy",
	"Fullscreen presentation mode",
	"PowerPoint and PDF exports",
];

const questions = [
	{
		question: "What should I include in my prompt?",
		answer:
			"Describe your idea, who it helps, and the problem it solves. Include details you already know, such as how the product works or how you plan to earn revenue.",
	},
	{
		question: "How many slides does Deckly generate?",
		answer: "Each generated draft contains 5–8 slides.",
	},
	{
		question: "Can I edit the generated slides?",
		answer:
			"Yes. Open your deck and edit the title and body copy on individual slides before presenting or exporting.",
	},
	{
		question: "Which formats can I export?",
		answer:
			"You can download your deck as a PowerPoint (.pptx) or PDF (.pdf) file.",
	},
	{
		question: "Do I need an account to create a deck?",
		answer:
			"Yes. Create an account or sign in to generate and manage decks from your dashboard.",
	},
];

function Wordmark() {
	return (
		<Link href="/" className={styles.wordmark}>
			<span className={styles.mark}>
				<LayersIcon size={16} aria-hidden="true" />
			</span>
			Deckly
		</Link>
	);
}

function SectionLinks() {
	return sections.map(({ href, label }) => (
		<a key={href} href={href}>{label}</a>
	));
}

function CreateDeckLink({ accent = false }: { accent?: boolean }) {
	return (
		<Link
			href="/sign-up"
			className={`${styles.pill} ${accent ? styles.accent : styles.primary}`}
		>
			Create a deck
			<ArrowRightIcon size={16} aria-hidden="true" />
		</Link>
	);
}

function ExampleDeck() {
	return (
		<figure className={styles.preview}>
			<figcaption className={styles.previewHeader}>
				<span className={styles.previewName}>
					<LayersIcon size={16} aria-hidden="true" />
					Spoke pitch deck
				</span>
				<span className={styles.previewLabel}>Example deck</span>
			</figcaption>
			<div className={styles.previewBody}>
				<ol className={styles.slideRail} aria-label="Example slide outline">
					{sampleSlides.map((slide, index) => (
						<li key={slide} aria-current={index === 0 ? "true" : undefined}>
							<span className={styles.slideNumber} aria-hidden="true">
								{String(index + 1).padStart(2, "0")}
							</span>
							{slide}
						</li>
					))}
				</ol>
				<div className={styles.slideStage}>
					<div className={styles.slide}>
						<div className={styles.slideCopy}>
							<span className={styles.slideBrand}>Spoke</span>
							<p className={styles.slideTitle}>Bike repairs at your door.</p>
							<p className={styles.slideDescription}>
								On-demand tune-ups for everyday riders.
							</p>
						</div>
						<div className={styles.slideImage}>
							<Image
								src={spokePhoto}
								alt="A mechanic adjusting a commuter bike with a wrench"
								fill
								sizes="(min-width: 1024px) 380px, (min-width: 768px) 42vw, 45vw"
							/>
						</div>
					</div>
				</div>
			</div>
		</figure>
	);
}

export default function Home() {
	return (
		<div className={styles.page}>
			<a className={styles.skipLink} href="#main-content">Skip to content</a>
			<header className={styles.header}>
				<div className={`${styles.container} ${styles.headerInner}`}>
					<Wordmark />
					<nav className={styles.desktopNav} aria-label="Main navigation">
						<SectionLinks />
					</nav>
					<div className={styles.headerActions}>
						<Link href="/sign-in" className={styles.desktopSignIn}>Sign in</Link>
						<CreateDeckLink />
						<LandingMobileNav>
							<SectionLinks />
							<Link href="/sign-in">Sign in</Link>
						</LandingMobileNav>
					</div>
				</div>
			</header>

			<main id="main-content" className={styles.anchor} tabIndex={-1}>
				<section className={styles.hero} aria-labelledby="hero-heading">
					<div className={styles.container}>
						<h1 id="hero-heading">Turn a prompt into a pitch deck.</h1>
						<p className={styles.heroDescription}>
							Describe what you’re building. Deckly turns your idea into a deck
							with AI-written slides and custom illustrations.
						</p>
						<div className={styles.heroActions}>
							<CreateDeckLink accent />
							<a href="#how-it-works" className={`${styles.pill} ${styles.secondary}`}>
								See how it works
								<ArrowDownIcon size={16} aria-hidden="true" />
							</a>
						</div>
						<ExampleDeck />
					</div>
				</section>

				<section
					id="how-it-works"
					className={`${styles.section} ${styles.anchor}`}
					aria-labelledby="how-heading"
					tabIndex={-1}
				>
					<div className={styles.container}>
						<h2 id="how-heading">How it works</h2>
						<ol className={styles.steps}>
							{steps.map(({ title, description }, index) => (
								<li key={title} className={styles.step}>
									<span className={styles.stepNumber} aria-hidden="true">0{index + 1}</span>
									<h3>{title}</h3>
									<p>{description}</p>
								</li>
							))}
						</ol>
					</div>
				</section>

				<section
					id="pricing"
					className={`${styles.section} ${styles.pricing} ${styles.anchor}`}
					aria-labelledby="pricing-heading"
					tabIndex={-1}
				>
					<div className={styles.container}>
						<h2 id="pricing-heading">Pricing</h2>
						<div className={styles.plans}>
							<article className={`${styles.plan} ${styles.currentPlan}`}>
								<h3>Current access</h3>
								<p>Build and share a pitch deck with your Deckly account.</p>
								<ul className={styles.features}>
									{features.map((feature) => (
										<li key={feature}>
											<CheckIcon size={16} aria-hidden="true" />
											{feature}
										</li>
									))}
								</ul>
								<CreateDeckLink />
							</article>
							<article className={styles.plan}>
								<div className={styles.planHeading}>
									<h3>Future plan</h3>
									<span className={styles.previewLabel}>Preview</span>
								</div>
								<p>Pricing and plan details are still being worked out.</p>
							</article>
						</div>
					</div>
				</section>

				<section
					id="faq"
					className={`${styles.section} ${styles.anchor}`}
					aria-labelledby="faq-heading"
					tabIndex={-1}
				>
					<div className={`${styles.container} ${styles.faqLayout}`}>
						<h2 id="faq-heading">Frequently asked questions</h2>
						<div className={styles.questions}>
							{questions.map(({ question, answer }) => (
								<details key={question} className={styles.question}>
									<summary>
										{question}
										<ChevronDownIcon size={16} aria-hidden="true" />
									</summary>
									<p>{answer}</p>
								</details>
							))}
						</div>
					</div>
				</section>
			</main>

			<footer className={styles.footer}>
				<div className={`${styles.container} ${styles.footerInner}`}>
					<Wordmark />
					<nav aria-label="Footer navigation">
						<SectionLinks />
						<Link href="/sign-in">Sign in</Link>
					</nav>
				</div>
			</footer>
		</div>
	);
}
