<script lang="ts">
	import * as Breadcrumb from '$lib/components/ui/breadcrumb/index.js';
	import { Separator } from '$lib/components/ui/separator/index.js';
	import * as Sidebar from '$lib/components/ui/sidebar/index.js';

	import {
		Search,
		Filter,
		Download,
		MoreHorizontal,
		ArrowUpDown,
		Calendar
	} from 'lucide-svelte';

	// Mock Data: Invoices
	const invoices = [
		{
			id: 'INV-2024-001',
			client: 'Acme Corp',
			email: 'billing@acme.com',
			amount: '$2,500.00',
			status: 'Paid',
			date: 'Oct 23, 2024',
			dueDate: 'Nov 23, 2024'
		},
		{
			id: 'INV-2024-002',
			client: 'Globex Inc',
			email: 'accounts@globex.net',
			amount: '$1,200.00',
			status: 'Pending',
			date: 'Oct 25, 2024',
			dueDate: 'Nov 25, 2024'
		},
		{
			id: 'INV-2024-003',
			client: 'Soylent Corp',
			email: 'hr@soylent.co',
			amount: '$450.00',
			status: 'Overdue',
			date: 'Sep 10, 2024',
			dueDate: 'Oct 10, 2024'
		},
		{
			id: 'INV-2024-004',
			client: 'Initech',
			email: 'contact@initech.com',
			amount: '$3,400.00',
			status: 'Draft',
			date: 'Oct 26, 2024',
			dueDate: '-'
		},
		{
			id: 'INV-2024-005',
			client: 'Umbrella Corp',
			email: 'finance@umbrella.com',
			amount: '$5,000.00',
			status: 'Paid',
			date: 'Oct 15, 2024',
			dueDate: 'Nov 15, 2024'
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
					<Breadcrumb.Link href="#">Finance</Breadcrumb.Link>
				</Breadcrumb.Item>
				<Breadcrumb.Separator class="hidden md:block" />
				<Breadcrumb.Item>
					<Breadcrumb.Page>Invoices</Breadcrumb.Page>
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

<div class="flex flex-1 flex-col gap-4 p-4">
	
    <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
		
        <div class="relative w-full max-w-sm">
			<Search class="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
			<input
				type="search"
				placeholder="Search invoices, clients..."
				class="flex h-9 w-full rounded-md border border-input bg-transparent px-9 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
			/>
		</div>

        <div class="flex items-center gap-2">
			<button
				class="inline-flex h-9 items-center justify-center gap-2 rounded-md border border-input bg-background px-4 py-2 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
			>
				<Filter class="h-3.5 w-3.5" />
				<span class="hidden sm:inline">Filter</span>
			</button>
            
            <button
				class="inline-flex h-9 items-center justify-center gap-2 rounded-md border border-input bg-background px-4 py-2 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
			>
				<Calendar class="h-3.5 w-3.5" />
				<span class="hidden sm:inline">Date Range</span>
			</button>

			<button
				class="inline-flex h-9 items-center justify-center gap-2 rounded-md border border-input bg-background px-4 py-2 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
			>
				<Download class="h-3.5 w-3.5" />
				<span class="hidden sm:inline">Export</span>
			</button>
		</div>
	</div>

	<div class="rounded-md border bg-card text-card-foreground shadow-sm flex-1 overflow-hidden flex flex-col">
		<div class="relative w-full overflow-auto flex-1">
			<table class="w-full caption-bottom text-sm">
				<thead class="sticky top-0 bg-muted/50 [&_tr]:border-b">
					<tr class="border-b transition-colors data-[state=selected]:bg-muted">
						<th class="h-10 px-4 text-left align-middle font-medium text-muted-foreground w-[100px]">
                            Invoice
                        </th>
						<th class="h-10 px-4 text-left align-middle font-medium text-muted-foreground">
                            Status
                        </th>
						<th class="h-10 px-4 text-left align-middle font-medium text-muted-foreground">
                            Client
                        </th>
						<th class="h-10 px-4 text-left align-middle font-medium text-muted-foreground">
                            Amount
                        </th>
						<th class="h-10 px-4 text-right align-middle font-medium text-muted-foreground hidden md:table-cell">
                            Due Date
                        </th>
						<th class="h-10 px-4 text-right align-middle font-medium text-muted-foreground">
                            Actions
                        </th>
					</tr>
				</thead>
				<tbody class="[&_tr:last-child]:border-0">
					{#each invoices as invoice}
						<tr class="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
							<td class="p-4 align-middle font-medium">{invoice.id}</td>
							<td class="p-4 align-middle">
                                <div
									class={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${
										invoice.status === 'Paid'
											? 'border-transparent bg-green-500/15 text-green-700 dark:text-green-400 hover:bg-green-500/25'
											: invoice.status === 'Pending'
												? 'border-transparent bg-yellow-500/15 text-yellow-700 dark:text-yellow-400 hover:bg-yellow-500/25'
                                            : invoice.status === 'Overdue'
                                                ? 'border-transparent bg-red-500/15 text-red-700 dark:text-red-400 hover:bg-red-500/25'
												: 'border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80'
									}`}
								>
									{invoice.status}
								</div>
							</td>
							<td class="p-4 align-middle">
								<div class="flex flex-col">
									<span class="font-medium">{invoice.client}</span>
									<span class="text-xs text-muted-foreground">{invoice.email}</span>
								</div>
							</td>
							<td class="p-4 align-middle font-mono font-medium">{invoice.amount}</td>
							<td class="p-4 align-middle text-right text-muted-foreground hidden md:table-cell">
                                {invoice.dueDate}
                            </td>
							<td class="p-4 align-middle text-right">
								<button class="ghost-btn h-8 w-8 p-0">
									<span class="sr-only">Open menu</span>
									<MoreHorizontal class="h-4 w-4" />
								</button>
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
        
        <div class="flex items-center justify-between border-t px-4 py-2 text-xs text-muted-foreground">
            <div>
                Showing <strong>1-5</strong> of <strong>32</strong> invoices
            </div>
            <div class="flex gap-2">
                <button class="border rounded px-2 py-1 hover:bg-accent disabled:opacity-50" disabled>Previous</button>
                <button class="border rounded px-2 py-1 hover:bg-accent">Next</button>
            </div>
        </div>
	</div>
</div>

<style>
    /* Utility helper for the icon button to match standard ghost buttons */
    .ghost-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border-radius: 0.375rem; /* rounded-md */
        transition-property: color, background-color, border-color, text-decoration-color, fill, stroke;
        transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
        transition-duration: 150ms;
    }
    .ghost-btn:hover {
        background-color: var(--accent);
        color: var(--accent-foreground);
    }
</style>