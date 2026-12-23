import {
	Calculator, Check, Globe2, Receipt, Sparkles, ShieldCheck,
	BarChart3, Bell, Languages, FileSpreadsheet, ArrowRight,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { StripeCheckoutButton } from "@/components/StripeCheckoutButton";

const FEATURES = [
	{ icon: Receipt, title: "Receipts in one shot", text: "Photograph a receipt, get a clean transaction with category, tax and currency already filled in." },
	{ icon: Calculator, title: "Taxes in your country", text: "VAT, sales tax and income rules for your jurisdiction, calculated as you record expenses." },
	{ icon: Globe2, title: "100+ currencies", text: "Work in any currency, see everything in one base currency, no manual conversion." },
	{ icon: Languages, title: "50+ languages", text: "The interface and the AI assistant speak your language, including the paperwork." },
	{ icon: BarChart3, title: "Reports that make sense", text: "Profit and loss, category breakdown and monthly trend, exportable in one click." },
	{ icon: Bell, title: "Deadlines that find you", text: "Reminders for filings and payments before the date, not after the fine." },
];

const STEPS = [
	{ n: "01", title: "Connect your money", text: "Add accounts or start from zero. Nothing to install, it runs in the browser." },
	{ n: "02", title: "Snap or type", text: "Upload receipts or log expenses by hand. The assistant does the categorising." },
	{ n: "03", title: "See the numbers", text: "Dashboard, tax estimate and reports update as you go. Export when your accountant asks." },
];

const FAQ = [
	{ q: "What exactly do I get for $20 a month?", a: "Full access to the accountant: unlimited transactions, receipt capture, tax calculation for your country, reports, reminders and the AI assistant. One price, no tiers, no per-seat fees." },
	{ q: "How is payment handled?", a: "Card payment through Stripe. We never see or store your card details, Stripe processes them directly." },
	{ q: "Can I cancel?", a: "Yes, any time from the subscription link in your Stripe receipt. Access stays until the end of the paid month." },
	{ q: "Does it replace my accountant?", a: "No. It replaces the spreadsheet and the shoebox of receipts, and gives your accountant clean numbers instead of a bag of paper." },
	{ q: "Is my data mine?", a: "Yes. Your records stay yours, export them whenever you want." },
];

export function LandingPage() {
	return (
		<div className="min-h-screen bg-slate-950 text-slate-100">
			<header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/80 backdrop-blur">
				<div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
					<div className="flex items-center gap-3">
						<div className="rounded-xl bg-emerald-500 p-2">
							<Calculator className="h-5 w-5 text-white" />
						</div>
						<span className="text-lg font-bold">AI Accountant</span>
					</div>
					<a href="#pricing" className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700">
						$20 / month
					</a>
				</div>
			</header>

			<section className="mx-auto max-w-6xl px-4 pb-16 pt-16 md:pt-24">
				<div className="grid items-center gap-12 md:grid-cols-2">
					<div>
						<div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
							<Sparkles className="h-3.5 w-3.5" /> 50+ languages · 100+ currencies
						</div>
						<h1 className="text-4xl font-black leading-tight tracking-tight md:text-5xl">
							Your books, done before you open the laptop.
						</h1>
						<p className="mt-5 text-lg text-slate-400">
							An AI accountant for freelancers and small businesses. Snap a receipt, get a transaction, a tax estimate and a report you can hand over. Twenty dollars a month, cancel whenever.
						</p>
						<div className="mt-8 flex flex-col gap-3 sm:flex-row">
							<a href="#pricing" className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700">
								Start for $20 / month <ArrowRight className="h-4 w-4" />
							</a>
							<a href="#how" className="inline-flex items-center justify-center rounded-xl border border-white/15 px-6 py-3 font-semibold text-slate-200 hover:bg-white/5">
								See how it works
							</a>
						</div>
						<div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-400">
							<span className="inline-flex items-center gap-1.5"><Check className="h-4 w-4 text-emerald-400" /> No tiers</span>
							<span className="inline-flex items-center gap-1.5"><Check className="h-4 w-4 text-emerald-400" /> No setup</span>
							<span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-emerald-400" /> Card via Stripe</span>
						</div>
					</div>

					<Card className="border-white/10 bg-white/5">
						<CardContent className="p-6">
							<div className="mb-4 flex items-center justify-between text-sm text-slate-400">
								<span>This month</span><span>EUR · base currency</span>
							</div>
							<div className="space-y-3">
								{[
									["Revenue", "+ 4 820,00", "text-emerald-400"],
									["Expenses", "− 1 936,40", "text-slate-300"],
									["VAT due", "612,50", "text-amber-300"],
									["Profit", "2 883,60", "text-white"],
								].map(([k, v, c]) => (
									<div key={k} className="flex items-center justify-between border-b border-white/5 pb-2 last:border-0">
										<span className="text-slate-400">{k}</span>
										<span className={`font-semibold ${c}`}>{v}</span>
									</div>
								))}
							</div>
							<div className="mt-5 rounded-lg bg-emerald-500/10 p-3 text-xs text-emerald-300">
								Assistant: two receipts look like the same vendor. Merge them?
							</div>
						</CardContent>
					</Card>
				</div>
			</section>

			<section className="border-y border-white/10 bg-white/[0.02] py-16">
				<div className="mx-auto max-w-6xl px-4">
					<h2 className="text-3xl font-bold">Everything a small business actually uses</h2>
					<p className="mt-3 max-w-2xl text-slate-400">Not a dashboard full of widgets. The six things that stop you from doing your books at midnight.</p>
					<div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
						{FEATURES.map((f) => (
							<Card key={f.title} className="border-white/10 bg-white/5">
								<CardContent className="p-5">
									<f.icon className="mb-3 h-6 w-6 text-emerald-400" />
									<h3 className="font-semibold">{f.title}</h3>
									<p className="mt-2 text-sm text-slate-400">{f.text}</p>
								</CardContent>
							</Card>
						))}
					</div>
				</div>
			</section>

			<section id="how" className="mx-auto max-w-6xl px-4 py-16">
				<h2 className="text-3xl font-bold">Three steps, no onboarding call</h2>
				<div className="mt-10 grid gap-5 md:grid-cols-3">
					{STEPS.map((s) => (
						<div key={s.n} className="rounded-2xl border border-white/10 p-6">
							<div className="text-sm font-mono text-emerald-400">{s.n}</div>
							<h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
							<p className="mt-2 text-sm text-slate-400">{s.text}</p>
						</div>
					))}
				</div>
			</section>

			<section id="pricing" className="border-y border-white/10 bg-white/[0.02] py-16">
				<div className="mx-auto max-w-3xl px-4 text-center">
					<h2 className="text-3xl font-bold">One price. $20 a month.</h2>
					<p className="mt-3 text-slate-400">Everything included. No tiers, no per-seat fees, no annual lock-in.</p>
					<Card className="mt-8 border-emerald-500/30 bg-slate-900">
						<CardContent className="p-8 text-left">
							<div className="flex items-end justify-between">
								<div>
									<div className="text-sm uppercase tracking-wide text-emerald-400">AI Accountant</div>
									<div className="mt-1 text-5xl font-black">$20<span className="text-lg font-medium text-slate-400"> / month</span></div>
								</div>
								<FileSpreadsheet className="h-10 w-10 text-slate-600" />
							</div>
							<ul className="mt-6 space-y-2.5 text-sm text-slate-300">
								{["Unlimited transactions and receipts", "Tax calculation for your country", "100+ currencies, 50+ languages", "Reports and exports", "Reminders for deadlines", "AI assistant included"].map((x) => (
									<li key={x} className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />{x}</li>
								))}
							</ul>
							<div className="mt-7">
								<StripeCheckoutButton />
							</div>
							<p className="mt-3 text-center text-xs text-slate-500">Card payment processed by Stripe. Cancel any time.</p>
						</CardContent>
					</Card>
				</div>
			</section>

			<section className="mx-auto max-w-3xl px-4 py-16">
				<h2 className="text-3xl font-bold">Questions people ask first</h2>
				<div className="mt-8 space-y-3">
					{FAQ.map((f) => (
						<details key={f.q} className="group rounded-xl border border-white/10 p-5">
							<summary className="cursor-pointer list-none font-semibold">{f.q}</summary>
							<p className="mt-3 text-sm text-slate-400">{f.a}</p>
						</details>
					))}
				</div>
			</section>

			<footer className="border-t border-white/10 py-8">
				<div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-sm text-slate-500 sm:flex-row">
					<span>© 2026 AI Accountant</span>
					<span>Payments by Stripe</span>
				</div>
			</footer>
		</div>
	);
}
