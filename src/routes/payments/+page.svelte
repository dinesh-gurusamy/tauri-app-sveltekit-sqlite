<script lang="ts">
	import * as Breadcrumb from '$lib/components/ui/breadcrumb/index.js';
	import { Separator } from '$lib/components/ui/separator/index.js';
	import * as Sidebar from '$lib/components/ui/sidebar/index.js';

	import {
		Search,
		Filter,
		Plus,
		MoreHorizontal,
		CreditCard,
		Banknote,
		Landmark,
		ArrowUpRight,
		Download
	} from 'lucide-svelte';

	// Mock Data: Payments
	const payments = [
		{
			id: 'PAY-8821',
			date: 'Oct 24, 2024',
			customer: 'Acme Corporation',
			invoiceRef: 'INV-2024-001',
			method: 'Credit Card',
			methodType: 'Visa **** 4242',
			amount: '$2,500.00',
			status: 'Completed'
		},
		{
			id: 'PAY-8822',
			date: 'Oct 24, 2024',
			customer: 'Design Studio',
			invoiceRef: 'INV-2024-004',
			method: 'Bank Transfer',
			methodType: 'Chase Bank',
			amount: '$120.00',
			status: 'Processing'
		},
		{
			id: 'PAY-8823',
			date: 'Oct 23, 2024',
			customer: 'Globex Inc',
			invoiceRef: 'INV-2024-002',
			method: 'PayPal',
			methodType: 'accounts@globex.net',
			amount: '$1,400.00',
			status: 'Failed'
		},
		{
			id: 'PAY-8824',
			date: 'Oct 22, 2024',
			customer: 'Soylent Corp',
			invoiceRef: 'INV-2024-003',
			method: 'Cash',
			methodType: '-',
			amount: '$450.00',
			status: 'Completed'
		},
		{
			id: 'PAY-8825',
			date: 'Oct 20, 2024',
			customer: 'Umbrella Corp',
			invoiceRef: 'INV-2024-005',
			method: 'Credit Card',
			methodType: 'Mastercard **** 8899',
			amount: '$5,000.00',
			status: 'Completed'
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
					<Breadcrumb.Page>Payments</Breadcrumb.Page>
				</Breadcrumb.Item>
			</Breadcrumb.List>
		</Breadcrumb.Root>
	</div>

	<div class="px-4">
		<button
			class="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:ring-1 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
		>
			<Plus class="mr-2 h-4 w-4" /> Record Payment
		</button>
	</div>
</header>

<div class="flex flex-1 flex-col gap-4 p-4">
	
    <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
		
        <div class="relative w-full max-w-sm">
			<Search class="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
			<input
				type="search"
				placeholder="Search by transaction ID, customer..."
				class="flex h-9 w-full rounded-md border border-input bg-transparent px-9 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
			/>
		</div>

        <div class="flex items-center gap-2">
			<button
				class="inline-flex h-9 items-center justify-center gap-2 rounded-md border border-input bg-background px-4 py-2 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground"
			>
				<Filter class="h-3.5 w-3.5" />
				<span class="hidden sm:inline">Method</span>
			</button>
            <button
				class="inline-flex h-9 items-center justify-center gap-2 rounded-md border border-input bg-background px-4 py-2 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground"
			>
				<Download class="h-3.5 w-3.5" />
				<span class="hidden sm:inline">Export CSV</span>
			</button>
		</div>
	</div>

	<div class="rounded-md border bg-card text-card-foreground shadow-sm flex-1 overflow-hidden flex flex-col">
		<div class="relative w-full overflow-auto flex-1">
			<table class="w-full caption-bottom text-sm">
				<thead class="sticky top-0 bg-muted/50 [&_tr]:border-b">
					<tr class="border-b transition-colors data-[state=selected]:bg-muted">
						<th class="h-10 px-4 text-left align-middle font-medium text-muted-foreground w-[120px]">
                            ID & Date
                        </th>
						<th class="h-10 px-4 text-left align-middle font-medium text-muted-foreground">
                            Customer / Invoice
                        </th>
						<th class="h-10 px-4 text-left align-middle font-medium text-muted-foreground hidden md:table-cell">
                            Payment Method
                        </th>
						<th class="h-10 px-4 text-right align-middle font-medium text-muted-foreground">
                            Amount
                        </th>
                        <th class="h-10 px-4 text-center align-middle font-medium text-muted-foreground w-[100px]">
                            Status
                        </th>
						<th class="h-10 px-4 text-right align-middle font-medium text-muted-foreground w-[50px]">
                            </th>
					</tr>
				</thead>
				<tbody class="[&_tr:last-child]:border-0">
					{#each payments as payment}
						<tr class="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
							
                            <td class="p-4 align-middle">
								<div class="flex flex-col">
									<span class="font-medium text-xs text-muted-foreground">{payment.id}</span>
									<span class="font-medium">{payment.date}</span>
								</div>
							</td>
                            
                            <td class="p-4 align-middle">
								<div class="flex flex-col">
									<span class="font-medium text-base">{payment.customer}</span>
                                    <div class="flex items-center gap-1 text-xs text-primary hover:underline cursor-pointer">
                                        <ArrowUpRight class="h-3 w-3" /> {payment.invoiceRef}
                                    </div>
								</div>
							</td>

                            <td class="p-4 align-middle hidden md:table-cell">
                                <div class="flex items-center gap-2">
                                    <div class="h-8 w-8 rounded bg-muted flex items-center justify-center text-muted-foreground">
                                        {#if payment.method === 'Credit Card'}
                                            <CreditCard class="h-4 w-4" />
                                        {:else if payment.method === 'Bank Transfer'}
                                            <Landmark class="h-4 w-4" />
                                        {:else}
                                            <Banknote class="h-4 w-4" />
                                        {/if}
                                    </div>
                                    <div class="flex flex-col">
                                        <span class="text-sm font-medium">{payment.method}</span>
                                        <span class="text-xs text-muted-foreground">{payment.methodType}</span>
                                    </div>
                                </div>
                            </td>

                            <td class="p-4 align-middle text-right font-mono font-medium">
                                {payment.amount}
							</td>

                            <td class="p-4 align-middle text-center">
                                <span class={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium border ${
                                    payment.status === 'Completed' 
                                        ? 'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-900'
                                    : payment.status === 'Processing'
                                        ? 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-900'
                                    : 'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-900'
                                }`}>
                                    {payment.status}
                                </span>
                            </td>

                            <td class="p-4 align-middle text-right">
								<button class="ghost-btn h-8 w-8 p-0">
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
                Showing <strong>1-5</strong> of <strong>1,204</strong> transactions
            </div>
            <div class="flex gap-2">
                <button class="border rounded px-2 py-1 hover:bg-accent disabled:opacity-50" disabled>Previous</button>
                <button class="border rounded px-2 py-1 hover:bg-accent">Next</button>
            </div>
        </div>
	</div>
</div>

<style>
    .ghost-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border-radius: 0.375rem; 
        transition: all 0.2s;
        color: var(--muted-foreground);
    }
    .ghost-btn:hover {
        background-color: var(--accent);
        color: var(--accent-foreground);
    }
</style>