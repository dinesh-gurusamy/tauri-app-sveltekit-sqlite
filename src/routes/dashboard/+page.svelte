<script lang="ts">
	import * as Breadcrumb from '$lib/components/ui/breadcrumb/index.js';
	import { Separator } from '$lib/components/ui/separator/index.js';
	import * as Sidebar from '$lib/components/ui/sidebar/index.js';

	// Icons for the dashboard
	import {
		DollarSign,
		Users,
		CreditCard,
		Activity,
		ArrowUpRight,
		Download,
		FileText
	} from 'lucide-svelte';

	// Mock Data for the Dashboard
	const stats = [
		{
			title: 'Total Revenue',
			value: '$45,231.89',
			change: '+20.1% from last month',
			icon: DollarSign,
			trend: 'up'
		},
		{
			title: 'Outstanding Invoices',
			value: '$2,350.00',
			change: '+180.1% from last month',
			icon: FileText,
			trend: 'down'
		},
		{
			title: 'Active Clients',
			value: '573',
			change: '+19 since last hour',
			icon: Users,
			trend: 'up'
		},
		{
			title: 'Active Subscriptions',
			value: '+2350',
			change: '+201 since last week',
			icon: Activity,
			trend: 'up'
		}
	];

	const recentInvoices = [
		{
			id: 'INV001',
			client: 'Acme Corp',
			amount: '$250.00',
			status: 'Paid',
			date: 'Today, 10:42 AM'
		},
		{
			id: 'INV002',
			client: 'Global Inc',
			amount: '$1,400.00',
			status: 'Pending',
			date: 'Today, 09:15 AM'
		},
		{
			id: 'INV003',
			client: 'Tech Solutions',
			amount: '$450.00',
			status: 'Overdue',
			date: 'Yesterday'
		},
		{
			id: 'INV004',
			client: 'Design Studio',
			amount: '$120.00',
			status: 'Paid',
			date: 'Yesterday'
		}
	];
</script>

<header
	class="group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 flex h-16 shrink-0 items-center justify-between gap-2 transition-[width,height] ease-linear"
>
	<div class="flex items-center gap-2 px-4">
		<Sidebar.Trigger class="-ms-1" />
		<Separator orientation="vertical" class="me-2 h-4" />
		<Breadcrumb.Root>
			<Breadcrumb.List>
				<Breadcrumb.Item class="hidden md:block">
					<Breadcrumb.Link href="#">Home</Breadcrumb.Link>
				</Breadcrumb.Item>
				<Breadcrumb.Separator class="hidden md:block" />
				<Breadcrumb.Item>
					<Breadcrumb.Page>Overview</Breadcrumb.Page>
				</Breadcrumb.Item>
			</Breadcrumb.List>
		</Breadcrumb.Root>
	</div>

	<div class="px-4">
		<button
			class="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:ring-1 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
		>
			<span class="mr-2 text-lg leading-none">+</span> New Invoice
		</button>
	</div>
</header>

<div class="flex flex-1 flex-col gap-4 p-4 pt-0">
	<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
		{#each stats as stat}
			<div class="rounded-xl border bg-card text-card-foreground shadow-sm">
				<div class="flex flex-row items-center justify-between space-y-0 p-6 pb-2">
					<h3 class="text-sm font-medium tracking-tight">{stat.title}</h3>
					<stat.icon class="h-4 w-4 text-muted-foreground" />
				</div>
				<div class="p-6 pt-0">
					<div class="text-2xl font-bold">{stat.value}</div>
					<p class="text-xs text-muted-foreground">
						{stat.change}
					</p>
				</div>
			</div>
		{/each}
	</div>

	<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
		<div class="col-span-4 rounded-xl border bg-card text-card-foreground shadow-sm">
			<div class="flex flex-col space-y-1.5 p-6">
				<h3 class="font-semibold leading-none tracking-tight">Revenue Overview</h3>
				<p class="text-sm text-muted-foreground">Monthly revenue performance for 2024</p>
			</div>
			<div class="p-6 pt-0">
				<div class="flex aspect-[2/1] items-end justify-between gap-2 rounded-md bg-muted/20 p-4">
					{#each Array(12) as _, i}
						<div
							class="w-full rounded-t-sm bg-primary/80 transition-all hover:bg-primary"
							style="height: {Math.floor(Math.random() * 80) + 20}%"
						></div>
					{/each}
				</div>
			</div>
		</div>

		<div class="col-span-3 rounded-xl border bg-card text-card-foreground shadow-sm">
			<div class="flex flex-col space-y-1.5 p-6">
				<h3 class="font-semibold leading-none tracking-tight">Recent Invoices</h3>
				<p class="text-sm text-muted-foreground">You made 12 sales today.</p>
			</div>
			<div class="p-6 pt-0">
				<div class="space-y-6">
					{#each recentInvoices as invoice}
						<div class="flex items-center">
							<span class="relative flex h-9 w-9 shrink-0 overflow-hidden rounded-full">
								<div
									class="flex h-full w-full items-center justify-center bg-primary/10 text-primary"
								>
									<CreditCard class="h-4 w-4" />
								</div>
							</span>

							<div class="ml-4 space-y-1">
								<p class="text-sm font-medium leading-none">{invoice.client}</p>
								<p class="text-xs text-muted-foreground">{invoice.id} - {invoice.date}</p>
							</div>

							<div class="ml-auto font-medium">{invoice.amount}</div>
							
                            <div class="ml-4 hidden sm:block">
                                <span class={`text-[10px] px-2 py-1 rounded-full border ${
                                    invoice.status === 'Paid' ? 'bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800' :
                                    invoice.status === 'Pending' ? 'bg-yellow-100 text-yellow-700 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400 dark:border-yellow-800' :
                                    'bg-red-100 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800'
                                }`}>
                                    {invoice.status}
                                </span>
                            </div>
						</div>
					{/each}
				</div>
			</div>
		</div>
	</div>

    <div class="bg-muted/50 min-h-[200px] flex-1 rounded-xl border border-dashed md:min-h-min p-6 flex items-center justify-center text-muted-foreground text-sm">
        Drag and drop files here to upload expenses or <button class="mx-1 text-primary hover:underline">browse files</button>
    </div>
</div>