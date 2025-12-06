<script lang="ts">
	import * as Breadcrumb from '$lib/components/ui/breadcrumb/index.js';
	import { Separator } from '$lib/components/ui/separator/index.js';
	import * as Sidebar from '$lib/components/ui/sidebar/index.js';

	import {
		Search,
		BookOpen,
		MessageCircle,
		Video,
		FileText,
		ChevronRight,
		LifeBuoy,
		Mail,
		Phone
	} from 'lucide-svelte';

	// Mock Data: Support Categories
	const categories = [
		{
			title: 'Getting Started',
			icon: BookOpen,
			desc: 'Installation, setup, and first steps.',
			link: '#'
		},
		{
			title: 'Invoicing Guide',
			icon: FileText,
			desc: 'How to create, edit, and send invoices.',
			link: '#'
		},
		{
			title: 'Video Tutorials',
			icon: Video,
			desc: 'Step-by-step video walkthroughs.',
			link: '#'
		},
		{
			title: 'Community Forum',
			icon: MessageCircle,
			desc: 'Connect with other users.',
			link: '#'
		}
	];

	// Mock Data: FAQs
	const faqs = [
		{
			q: 'How do I reset my password?',
			a: 'Go to Settings > Account > Security and click on "Reset Password". You will receive an email with instructions.'
		},
		{
			q: 'Can I export my data to QuickBooks?',
			a: 'Yes. Navigate to Reports > Export and select "QuickBooks (CSV)" format from the dropdown menu.'
		},
		{
			q: 'How do I change my currency?',
			a: 'Currency settings are global. Go to Settings > Invoice Preferences and select your default currency.'
		},
		{
			q: 'What happens if a payment fails?',
			a: 'The invoice status will update to "Overdue" or "Failed", and you will receive a notification. You can then re-send the invoice manually.'
		}
	];
</script>

<header
	class="group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 flex h-16 shrink-0 items-center justify-between gap-2 transition-[width,height] ease-linear border-b border-border/40"
>
	<div class="flex items-center gap-2 px-4">
		<Sidebar.Trigger class="-ms-1" />
		<Separator orientation="vertical" class="me-2 h-4" />
		<Breadcrumb.Root>
			<Breadcrumb.List>
				<Breadcrumb.Item class="hidden md:block">
					<Breadcrumb.Link href="#">Application</Breadcrumb.Link>
				</Breadcrumb.Item>
				<Breadcrumb.Separator class="hidden md:block" />
				<Breadcrumb.Item>
					<Breadcrumb.Page>Help & Support</Breadcrumb.Page>
				</Breadcrumb.Item>
			</Breadcrumb.List>
		</Breadcrumb.Root>
	</div>
</header>

<div class="flex flex-1 flex-col overflow-y-auto">
	
    <div class="bg-muted/30 py-12 px-6 border-b">
		<div class="mx-auto max-w-2xl text-center space-y-4">
			<h1 class="text-3xl font-bold tracking-tight">How can we help you?</h1>
			<p class="text-muted-foreground">Search our knowledge base or browse categories below.</p>
			
			<div class="relative max-w-lg mx-auto mt-6">
				<Search class="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
				<input
					type="text"
					placeholder="Search for articles (e.g., 'create invoice', 'tax settings')..."
					class="flex h-12 w-full rounded-lg border border-input bg-background px-10 py-2 text-sm shadow-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
				/>
			</div>
		</div>
	</div>

	<div class="flex-1 p-6 md:p-10 mx-auto max-w-5xl w-full space-y-10">
		
        <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
			{#each categories as cat}
				<a
					href={cat.link}
					class="group relative flex flex-col justify-between rounded-xl border bg-card p-6 text-card-foreground shadow-sm transition-all hover:shadow-md hover:border-primary/50"
				>
					<div class="space-y-2">
						<div class="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-3">
							<cat.icon class="h-5 w-5" />
						</div>
						<h3 class="font-semibold tracking-tight">{cat.title}</h3>
						<p class="text-sm text-muted-foreground">{cat.desc}</p>
					</div>
                    <div class="absolute bottom-4 right-4 opacity-0 transition-opacity group-hover:opacity-100">
                        <ChevronRight class="h-4 w-4 text-primary" />
                    </div>
				</a>
			{/each}
		</div>

		<div class="grid gap-8 lg:grid-cols-3">
			
            <div class="lg:col-span-2 space-y-6">
				<h2 class="text-xl font-semibold tracking-tight">Frequently Asked Questions</h2>
				<div class="space-y-4">
					{#each faqs as faq}
						<div class="rounded-lg border bg-card p-4 shadow-sm">
							<details class="group [&_summary::-webkit-details-marker]:hidden">
								<summary class="flex cursor-pointer items-center justify-between font-medium">
									{faq.q}
									<span class="transition group-open:rotate-180">
										<ChevronRight class="h-4 w-4 text-muted-foreground" />
									</span>
								</summary>
								<p class="mt-4 text-sm text-muted-foreground leading-relaxed">
									{faq.a}
								</p>
							</details>
						</div>
					{/each}
				</div>
			</div>

			<div class="space-y-6">
				<h2 class="text-xl font-semibold tracking-tight">Still need help?</h2>
				<div class="rounded-xl border bg-card text-card-foreground shadow-sm">
					<div class="p-6 space-y-6">
						<div class="flex items-start gap-4">
							<div class="mt-1 h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
								<LifeBuoy class="h-4 w-4" />
							</div>
							<div>
								<h3 class="font-medium">Premium Support</h3>
								<p class="text-sm text-muted-foreground mt-1">Priority access to our technical team.</p>
							</div>
						</div>
                        <Separator />
                        <div class="space-y-3">
                            <button class="w-full inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 transition-colors">
                                <MessageCircle class="mr-2 h-4 w-4" /> Start Live Chat
                            </button>
                            <button class="w-full inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground transition-colors">
                                <Mail class="mr-2 h-4 w-4" /> Submit Ticket
                            </button>
                        </div>
                        
                        <div class="bg-muted/50 rounded-lg p-3 text-xs text-center text-muted-foreground">
                            <span class="block font-medium text-foreground">Phone Support</span>
                            Mon-Fri, 9am - 5pm EST<br>
                            +1 (800) 123-4567
                        </div>
					</div>
				</div>
			</div>
		</div>
	</div>
</div>