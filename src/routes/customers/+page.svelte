<script lang="ts">
	import * as Breadcrumb from '$lib/components/ui/breadcrumb/index.js';
	import { Separator } from '$lib/components/ui/separator/index.js';
	import * as Sidebar from '$lib/components/ui/sidebar/index.js';

	import {
		Search,
		Filter,
		Plus,
		MoreHorizontal,
		Mail,
		Phone,
		Building2,
		User
	} from 'lucide-svelte';

	// Mock Data: Customers
	const customers = [
		{
			id: 'CUST-001',
			name: 'Acme Corporation',
			contactPerson: 'John Doe',
			email: 'billing@acme.com',
			phone: '+1 (555) 0123-4567',
			balance: '$2,500.00',
			status: 'Active',
			lastInvoice: 'Oct 23, 2024'
		},
		{
			id: 'CUST-002',
			name: 'Globex Inc',
			contactPerson: 'Sarah Smith',
			email: 'accounts@globex.net',
			phone: '+1 (555) 9876-5432',
			balance: '$0.00',
			status: 'Active',
			lastInvoice: 'Oct 25, 2024'
		},
		{
			id: 'CUST-003',
			name: 'Soylent Corp',
			contactPerson: 'David Brown',
			email: 'hr@soylent.co',
			phone: '+1 (555) 4567-8901',
			balance: '$450.00',
			status: 'Overdue',
			lastInvoice: 'Sep 10, 2024'
		},
		{
			id: 'CUST-004',
			name: 'Initech',
			contactPerson: 'Peter Gibbons',
			email: 'contact@initech.com',
			phone: '+1 (555) 1111-2222',
			balance: '$0.00',
			status: 'Inactive',
			lastInvoice: 'Jan 15, 2024'
		},
		{
			id: 'CUST-005',
			name: 'Umbrella Corp',
			contactPerson: 'Albert Wesker',
			email: 'finance@umbrella.com',
			phone: '+1 (555) 6666-7777',
			balance: '$10,000.00',
			status: 'Active',
			lastInvoice: 'Oct 15, 2024'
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
					<Breadcrumb.Link href="#">Management</Breadcrumb.Link>
				</Breadcrumb.Item>
				<Breadcrumb.Separator class="hidden md:block" />
				<Breadcrumb.Item>
					<Breadcrumb.Page>Customers</Breadcrumb.Page>
				</Breadcrumb.Item>
			</Breadcrumb.List>
		</Breadcrumb.Root>
	</div>

	<div class="px-4">
		<button
			class="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:ring-1 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
		>
			<Plus class="mr-2 h-4 w-4" /> Add Customer
		</button>
	</div>
</header>

<div class="flex flex-1 flex-col gap-4 p-4">
	
    <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
		
        <div class="relative w-full max-w-sm">
			<Search class="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
			<input
				type="search"
				placeholder="Search customers by name, email..."
				class="flex h-9 w-full rounded-md border border-input bg-transparent px-9 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
			/>
		</div>

        <div class="flex items-center gap-2">
			<button
				class="inline-flex h-9 items-center justify-center gap-2 rounded-md border border-input bg-background px-4 py-2 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground"
			>
				<Filter class="h-3.5 w-3.5" />
				<span class="hidden sm:inline">Status</span>
			</button>
		</div>
	</div>

	<div class="rounded-md border bg-card text-card-foreground shadow-sm flex-1 overflow-hidden flex flex-col">
		<div class="relative w-full overflow-auto flex-1">
			<table class="w-full caption-bottom text-sm">
				<thead class="sticky top-0 bg-muted/50 [&_tr]:border-b">
					<tr class="border-b transition-colors data-[state=selected]:bg-muted">
						<th class="h-10 px-4 text-left align-middle font-medium text-muted-foreground w-[50px]">
                            </th>
						<th class="h-10 px-4 text-left align-middle font-medium text-muted-foreground">
                            Customer / Company
                        </th>
						<th class="h-10 px-4 text-left align-middle font-medium text-muted-foreground hidden md:table-cell">
                            Contact Info
                        </th>
						<th class="h-10 px-4 text-right align-middle font-medium text-muted-foreground">
                            Balance Due
                        </th>
                        <th class="h-10 px-4 text-center align-middle font-medium text-muted-foreground w-[100px]">
                            Status
                        </th>
						<th class="h-10 px-4 text-right align-middle font-medium text-muted-foreground w-[50px]">
                            </th>
					</tr>
				</thead>
				<tbody class="[&_tr:last-child]:border-0">
					{#each customers as customer}
						<tr class="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
							<td class="p-4 align-middle">
                                <div class="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                    <Building2 class="h-4 w-4" />
                                </div>
                            </td>
                            
                            <td class="p-4 align-middle">
								<div class="flex flex-col">
									<span class="font-medium text-base">{customer.name}</span>
									<span class="text-xs text-muted-foreground">Ref: {customer.id}</span>
								</div>
							</td>

                            <td class="p-4 align-middle hidden md:table-cell">
                                <div class="flex flex-col gap-1">
                                    <div class="flex items-center gap-2 text-xs text-muted-foreground">
                                        <Mail class="h-3 w-3" /> {customer.email}
                                    </div>
                                    <div class="flex items-center gap-2 text-xs text-muted-foreground">
                                        <Phone class="h-3 w-3" /> {customer.phone}
                                    </div>
                                </div>
                            </td>

                            <td class="p-4 align-middle text-right">
                                {#if customer.balance === '$0.00'}
                                    <span class="text-muted-foreground font-mono">{customer.balance}</span>
                                {:else}
                                    <span class="text-red-600 font-mono font-medium dark:text-red-400">{customer.balance}</span>
                                {/if}
							</td>

                            <td class="p-4 align-middle text-center">
                                <span class={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                    customer.status === 'Active' 
                                        ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                                    : customer.status === 'Overdue'
                                        ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                                    : 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400'
                                }`}>
                                    {customer.status}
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
                Showing <strong>1-5</strong> of <strong>84</strong> customers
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