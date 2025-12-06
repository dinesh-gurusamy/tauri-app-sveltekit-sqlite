<script lang="ts">
	import * as Breadcrumb from '$lib/components/ui/breadcrumb/index.js';
	import { Separator } from '$lib/components/ui/separator/index.js';
	import * as Sidebar from '$lib/components/ui/sidebar/index.js';

	import {
		Calendar,
		Download,
		TrendingUp,
		TrendingDown,
		DollarSign,
		PieChart,
		ArrowUpRight,
		FileText
	} from 'lucide-svelte';

	// Mock Data: KPI Cards
	const kpiStats = [
		{
			label: 'Total Revenue',
			value: '$124,500.00',
			change: '+12.5%',
			trend: 'up',
			description: 'vs. last month'
		},
		{
			label: 'Total Expenses',
			value: '$42,300.00',
			change: '+4.1%',
			trend: 'down', // down is bad for expenses, usually handled via color logic
			description: 'vs. last month'
		},
		{
			label: 'Net Profit',
			value: '$82,200.00',
			change: '+18.2%',
			trend: 'up',
			description: 'Net margin: 66%'
		},
		{
			label: 'Outstanding',
			value: '$12,450.00',
			change: '-2.5%',
			trend: 'good', // negative outstanding is good
			description: 'Unpaid invoices'
		}
	];

	// Mock Data: Monthly Revenue (Used for CSS Bar Chart)
	const monthlyData = [
		{ month: 'Jan', revenue: 45, expense: 30 },
		{ month: 'Feb', revenue: 52, expense: 35 },
		{ month: 'Mar', revenue: 48, expense: 28 },
		{ month: 'Apr', revenue: 61, expense: 40 },
		{ month: 'May', revenue: 55, expense: 32 },
		{ month: 'Jun', revenue: 67, expense: 45 },
		{ month: 'Jul', revenue: 72, expense: 48 },
		{ month: 'Aug', revenue: 65, expense: 42 },
		{ month: 'Sep', revenue: 85, expense: 50 },
		{ month: 'Oct', revenue: 92, expense: 55 },
		{ month: 'Nov', revenue: 88, expense: 52 },
		{ month: 'Dec', revenue: 98, expense: 60 }
	];

	// Mock Data: Expense Categories
	const expenseCategories = [
		{ name: 'Operational Costs', value: '$12,000', percent: 45 },
		{ name: 'Server & Hosting', value: '$5,400', percent: 20 },
		{ name: 'Marketing', value: '$4,200', percent: 15 },
		{ name: 'Software Licenses', value: '$3,800', percent: 12 },
		{ name: 'Office Supplies', value: '$1,200', percent: 8 }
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
					<Breadcrumb.Link href="#">Finance</Breadcrumb.Link>
				</Breadcrumb.Item>
				<Breadcrumb.Separator class="hidden md:block" />
				<Breadcrumb.Item>
					<Breadcrumb.Page>Reports & Analytics</Breadcrumb.Page>
				</Breadcrumb.Item>
			</Breadcrumb.List>
		</Breadcrumb.Root>
	</div>

	<div class="px-4 flex gap-2">
		<button
			class="inline-flex h-9 items-center justify-center gap-2 rounded-md border border-input bg-background px-4 py-2 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground"
		>
			<Calendar class="h-3.5 w-3.5 text-muted-foreground" />
			<span>Last 12 Months</span>
		</button>
		
		<button
			class="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:ring-1 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
		>
			<Download class="mr-2 h-4 w-4" /> Export PDF
		</button>
	</div>
</header>

<div class="flex flex-1 flex-col gap-4 p-4 overflow-y-auto">
	
	<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
		{#each kpiStats as stat}
			<div class="rounded-xl border bg-card text-card-foreground shadow-sm p-6">
				<div class="flex flex-row items-center justify-between space-y-0 pb-2">
					<h3 class="text-sm font-medium tracking-tight text-muted-foreground">{stat.label}</h3>
					{#if stat.label.includes('Revenue') || stat.label.includes('Profit')}
						<DollarSign class="h-4 w-4 text-primary" />
					{:else if stat.label.includes('Expense')}
						<TrendingDown class="h-4 w-4 text-red-500" />
					{:else}
						<FileText class="h-4 w-4 text-muted-foreground" />
					{/if}
				</div>
				<div>
					<div class="text-2xl font-bold font-mono">{stat.value}</div>
					<div class="flex items-center text-xs text-muted-foreground pt-1">
						<span class={stat.trend === 'up' || stat.trend === 'good' ? 'text-green-600' : 'text-red-600'}>
							{stat.change}
						</span>
						<span class="ml-1">{stat.description}</span>
					</div>
				</div>
			</div>
		{/each}
	</div>

	<div class="grid gap-4 md:grid-cols-7 lg:grid-cols-7 h-[400px]">
		
		<div class="col-span-4 rounded-xl border bg-card text-card-foreground shadow-sm flex flex-col">
			<div class="p-6 pb-4">
				<h3 class="font-semibold leading-none tracking-tight">Financial Performance</h3>
				<p class="text-sm text-muted-foreground mt-1">Income vs Expenses (Yearly)</p>
			</div>
			
			<div class="flex-1 px-6 pb-6 flex items-end justify-between gap-2">
				{#each monthlyData as item}
					<div class="group relative flex h-full w-full flex-col justify-end gap-1">
						<div class="absolute -top-10 left-1/2 -translate-x-1/2 rounded bg-foreground text-background text-xs px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
							Rev: {item.revenue}k | Exp: {item.expense}k
						</div>

						<div 
							class="w-full rounded-t-[2px] bg-primary transition-all hover:bg-primary/80"
							style="height: {item.revenue}%"
						></div>
						
						<div 
							class="w-full rounded-t-[2px] bg-red-400/30 dark:bg-red-900/40"
							style="height: {item.expense}%"
						></div>

						<span class="text-[10px] text-center text-muted-foreground font-medium mt-1">
							{item.month}
						</span>
					</div>
				{/each}
			</div>
		</div>

		<div class="col-span-3 rounded-xl border bg-card text-card-foreground shadow-sm flex flex-col">
			<div class="p-6 pb-2">
				<h3 class="font-semibold leading-none tracking-tight">Expense Breakdown</h3>
				<p class="text-sm text-muted-foreground mt-1">Where is the money going?</p>
			</div>
			<div class="p-6 pt-2 flex flex-col gap-4 overflow-auto">
				{#each expenseCategories as category, i}
					<div class="space-y-1">
						<div class="flex items-center justify-between text-sm">
							<span class="font-medium">{category.name}</span>
							<span class="text-muted-foreground font-mono">{category.value}</span>
						</div>
						<div class="h-2 w-full overflow-hidden rounded-full bg-secondary">
							<div 
								class="h-full bg-primary/70" 
								style="width: {category.percent}%"
							></div>
						</div>
						<div class="text-[10px] text-muted-foreground text-right">{category.percent}% of total</div>
					</div>
				{/each}

				<div class="mt-auto pt-4 border-t">
					<button class="w-full text-xs text-primary hover:underline flex items-center justify-center gap-1">
						View Full Expense Report <ArrowUpRight class="h-3 w-3" />
					</button>
				</div>
			</div>
		</div>
	</div>

    <div class="rounded-xl border bg-card text-card-foreground shadow-sm">
        <div class="p-6 pb-2 flex items-center justify-between">
            <div>
                <h3 class="font-semibold leading-none tracking-tight">Tax Summary</h3>
                <p class="text-sm text-muted-foreground mt-1">Estimated tax obligations per quarter</p>
            </div>
            <button class="text-xs border rounded px-3 py-1 hover:bg-accent">Download 1099s</button>
        </div>
        <div class="p-6">
            <div class="grid grid-cols-4 gap-4 text-center">
                <div class="p-4 border rounded-lg bg-muted/20">
                    <div class="text-xs text-muted-foreground uppercase font-bold">Q1 Tax</div>
                    <div class="text-lg font-mono font-medium mt-1">$4,250.00</div>
                    <div class="text-xs text-green-600 mt-1">Paid</div>
                </div>
                <div class="p-4 border rounded-lg bg-muted/20">
                    <div class="text-xs text-muted-foreground uppercase font-bold">Q2 Tax</div>
                    <div class="text-lg font-mono font-medium mt-1">$5,100.00</div>
                    <div class="text-xs text-green-600 mt-1">Paid</div>
                </div>
                <div class="p-4 border rounded-lg bg-muted/20">
                    <div class="text-xs text-muted-foreground uppercase font-bold">Q3 Tax</div>
                    <div class="text-lg font-mono font-medium mt-1">$6,200.00</div>
                    <div class="text-xs text-amber-600 mt-1">Due Oct 15</div>
                </div>
                <div class="p-4 border rounded-lg bg-muted/20 opacity-50">
                    <div class="text-xs text-muted-foreground uppercase font-bold">Q4 Tax</div>
                    <div class="text-lg font-mono font-medium mt-1">--</div>
                    <div class="text-xs text-muted-foreground mt-1">Projected</div>
                </div>
            </div>
        </div>
    </div>
</div>