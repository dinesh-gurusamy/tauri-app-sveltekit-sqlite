<script lang="ts">
	import * as Breadcrumb from '$lib/components/ui/breadcrumb/index.js';
	import { Separator } from '$lib/components/ui/separator/index.js';
	import * as Sidebar from '$lib/components/ui/sidebar/index.js';

	import {
		Search,
		Filter,
		Plus,
		MoreHorizontal,
		Package,
		AlertTriangle,
		CheckCircle2,
		XCircle,
		ArrowUpDown
	} from 'lucide-svelte';

	// Mock Data: Products
	const products = [
		{
			id: 'PRD-001',
			name: 'Ergonomic Office Chair',
			category: 'Furniture',
			sku: 'FUR-CH-001',
			price: '$299.00',
			stock: 45,
			status: 'In Stock',
			image: null // Placeholder for real image URL
		},
		{
			id: 'PRD-002',
			name: 'Wireless Mechanical Keyboard',
			category: 'Electronics',
			sku: 'ELE-KB-042',
			price: '$129.50',
			stock: 8,
			status: 'Low Stock',
			image: null
		},
		{
			id: 'PRD-003',
			name: 'USB-C Docking Station',
			category: 'Accessories',
			sku: 'ACC-DK-101',
			price: '$89.99',
			stock: 0,
			status: 'Out of Stock',
			image: null
		},
		{
			id: 'PRD-004',
			name: '27" 4K Monitor',
			category: 'Electronics',
			sku: 'ELE-MN-027',
			price: '$450.00',
			stock: 120,
			status: 'In Stock',
			image: null
		},
		{
			id: 'PRD-005',
			name: 'Standing Desk Frame',
			category: 'Furniture',
			sku: 'FUR-DK-005',
			price: '$350.00',
			stock: 15,
			status: 'In Stock',
			image: null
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
					<Breadcrumb.Link href="#">Operations</Breadcrumb.Link>
				</Breadcrumb.Item>
				<Breadcrumb.Separator class="hidden md:block" />
				<Breadcrumb.Item>
					<Breadcrumb.Page>Inventory</Breadcrumb.Page>
				</Breadcrumb.Item>
			</Breadcrumb.List>
		</Breadcrumb.Root>
	</div>

	<div class="px-4">
		<button
			class="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:ring-1 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
		>
			<Plus class="mr-2 h-4 w-4" /> Add Product
		</button>
	</div>
</header>

<div class="flex flex-1 flex-col gap-4 p-4">
	
    <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
		
        <div class="relative w-full max-w-sm">
			<Search class="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
			<input
				type="search"
				placeholder="Search products, SKU, category..."
				class="flex h-9 w-full rounded-md border border-input bg-transparent px-9 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
			/>
		</div>

        <div class="flex items-center gap-2">
            <button
				class="inline-flex h-9 items-center justify-center gap-2 rounded-md border border-input bg-background px-4 py-2 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground"
			>
				<Filter class="h-3.5 w-3.5" />
				<span class="hidden sm:inline">Category</span>
			</button>

             <button
				class="inline-flex h-9 items-center justify-center gap-2 rounded-md border border-input bg-background px-4 py-2 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground"
			>
				<ArrowUpDown class="h-3.5 w-3.5" />
				<span class="hidden sm:inline">Sort</span>
			</button>
		</div>
	</div>

	<div class="rounded-md border bg-card text-card-foreground shadow-sm flex-1 overflow-hidden flex flex-col">
		<div class="relative w-full overflow-auto flex-1">
			<table class="w-full caption-bottom text-sm">
				<thead class="sticky top-0 bg-muted/50 [&_tr]:border-b">
					<tr class="border-b transition-colors data-[state=selected]:bg-muted">
						<th class="h-10 px-4 text-left align-middle font-medium text-muted-foreground w-[80px]">
                            </th>
						<th class="h-10 px-4 text-left align-middle font-medium text-muted-foreground">
                            Product Details
                        </th>
						<th class="h-10 px-4 text-left align-middle font-medium text-muted-foreground hidden md:table-cell">
                            Category
                        </th>
						<th class="h-10 px-4 text-left align-middle font-medium text-muted-foreground">
                            Stock Status
                        </th>
						<th class="h-10 px-4 text-right align-middle font-medium text-muted-foreground">
                            Price
                        </th>
						<th class="h-10 px-4 text-right align-middle font-medium text-muted-foreground w-[50px]">
                            </th>
					</tr>
				</thead>
				<tbody class="[&_tr:last-child]:border-0">
					{#each products as product}
						<tr class="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
							<td class="p-4 align-middle">
                                <div class="h-10 w-10 rounded-md bg-muted flex items-center justify-center overflow-hidden border">
                                    {#if product.image}
                                        <img src={product.image} alt={product.name} class="h-full w-full object-cover" />
                                    {:else}
                                        <Package class="h-5 w-5 text-muted-foreground/50" />
                                    {/if}
                                </div>
                            </td>
                            
                            <td class="p-4 align-middle">
								<div class="flex flex-col">
									<span class="font-medium">{product.name}</span>
									<span class="text-xs text-muted-foreground">SKU: {product.sku}</span>
								</div>
							</td>

                            <td class="p-4 align-middle hidden md:table-cell">
                                <span class="inline-flex items-center rounded-md bg-muted px-2 py-1 text-xs font-medium ring-1 ring-inset ring-gray-500/10">
                                    {product.category}
                                </span>
                            </td>

                            <td class="p-4 align-middle">
								<div class="flex items-center gap-2">
                                    {#if product.status === 'In Stock'}
                                        <CheckCircle2 class="h-4 w-4 text-green-600" />
                                        <span class="text-sm">{product.stock} in stock</span>
                                    {:else if product.status === 'Low Stock'}
                                        <AlertTriangle class="h-4 w-4 text-amber-500" />
                                        <span class="text-sm font-medium text-amber-600">Only {product.stock} left</span>
                                    {:else}
                                        <XCircle class="h-4 w-4 text-red-500" />
                                        <span class="text-sm text-muted-foreground">Out of stock</span>
                                    {/if}
								</div>
							</td>
                            
                            <td class="p-4 align-middle text-right font-mono font-medium">
                                {product.price}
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
                Showing <strong>1-5</strong> of <strong>124</strong> products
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