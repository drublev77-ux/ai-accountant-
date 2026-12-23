import { Button } from "@/components/ui/button";
import { CreditCard } from "lucide-react";

const PAYMENT_LINK: string = (import.meta as any).env?.VITE_STRIPE_PAYMENT_LINK ?? "";

export function StripeCheckoutButton({ label = "Start for $20 / month" }: { label?: string }) {
	if (!PAYMENT_LINK) {
		return (
			<Button size="lg" className="w-full" disabled>
				<CreditCard className="mr-2 h-5 w-5" />
				Stripe link not configured
			</Button>
		);
	}
	return (
		<Button
			size="lg"
			className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
			onClick={() => {
				window.location.href = PAYMENT_LINK;
			}}
		>
			<CreditCard className="mr-2 h-5 w-5" />
			{label}
		</Button>
	);
}
