<script lang="ts">
	import * as Breadcrumb from '$lib/components/ui/breadcrumb/index.js';
	import { Separator } from '$lib/components/ui/separator/index.js';
	import * as Sidebar from '$lib/components/ui/sidebar/index.js';

	import {
		User,
		Building2,
		CreditCard,
		Bell,
		ShieldCheck,
		Save,
		Upload,
		Globe,
		Palette,
		FileText
	} from 'lucide-svelte';

	// State for the inner settings navigation
	let activeTab = 'company';

	const settingsTabs = [
		{ id: 'company', label: 'Company Profile', icon: Building2, desc: 'Address, Logo, Tax ID' },
		{ id: 'billing', label: 'Invoice Preferences', icon: FileText, desc: 'Prefix, Currency, Terms' },
		{ id: 'account', label: 'Account & Security', icon: ShieldCheck, desc: 'Password, 2FA' },
		{ id: 'notifications', label: 'Notifications', icon: Bell, desc: 'Email alerts' },
		{ id: 'appearance', label: 'Appearance', icon: Palette, desc: 'Theme, Density' }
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
					<Breadcrumb.Link href="#">Configuration</Breadcrumb.Link>
				</Breadcrumb.Item>
				<Breadcrumb.Separator class="hidden md:block" />
				<Breadcrumb.Item>
					<Breadcrumb.Page>Settings</Breadcrumb.Page>
				</Breadcrumb.Item>
			</Breadcrumb.List>
		</Breadcrumb.Root>
	</div>

	<div class="px-4">
        <button
			class="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:ring-1 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
		>
			<Save class="mr-2 h-4 w-4" /> Save Changes
		</button>
	</div>
</header>

<div class="flex flex-1 overflow-hidden">
    
    <aside class="w-[250px] flex-none border-r bg-muted/20 hidden md:block overflow-y-auto p-4">
        <div class="flex flex-col gap-1">
            <h3 class="mb-4 px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                System Settings
            </h3>
            {#each settingsTabs as tab}
                <button
                    onclick={() => activeTab = tab.id}
                    class={`flex items-start gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors text-left ${
                        activeTab === tab.id 
                        ? 'bg-accent text-accent-foreground' 
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                    }`}
                >
                    <tab.icon class="mt-0.5 h-4 w-4 shrink-0" />
                    <div class="flex flex-col gap-0.5">
                        <span>{tab.label}</span>
                        </div>
                </button>
            {/each}
        </div>
    </aside>

    <div class="flex-1 overflow-y-auto bg-card p-6 md:p-10">
        <div class="mx-auto max-w-2xl space-y-8">
            
            {#if activeTab === 'company'}
                <div>
                    <h2 class="text-xl font-semibold tracking-tight">Company Profile</h2>
                    <p class="text-sm text-muted-foreground">This information will appear on the invoices you generate.</p>
                </div>
                <Separator />

                <div class="flex items-center gap-6">
                    <div class="h-20 w-20 rounded-lg border-2 border-dashed border-muted-foreground/25 flex items-center justify-center bg-muted/50">
                        <Building2 class="h-8 w-8 text-muted-foreground/50" />
                    </div>
                    <div class="space-y-1">
                        <h4 class="text-sm font-medium">Company Logo</h4>
                        <p class="text-xs text-muted-foreground">Recommended size: 400x400px</p>
                        <button class="text-xs text-primary hover:underline flex items-center gap-1">
                            <Upload class="h-3 w-3" /> Upload new image
                        </button>
                    </div>
                </div>

                <div class="grid gap-4">
                    <div class="grid grid-cols-2 gap-4">
                        <div class="space-y-2">
                            <label class="text-sm font-medium leading-none">Company Name</label>
                            <input type="text" value="Acme Industries Ltd." class="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" />
                        </div>
                        <div class="space-y-2">
                            <label class="text-sm font-medium leading-none">Tax ID / VAT Number</label>
                            <input type="text" value="US-99882211" class="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" />
                        </div>
                    </div>

                    <div class="space-y-2">
                        <label class="text-sm font-medium leading-none">Business Email</label>
                        <input type="email" value="billing@acme.com" class="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" />
                    </div>

                    <div class="space-y-2">
                        <label class="text-sm font-medium leading-none">Address</label>
                        <textarea class="flex min-h-[80px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">123 Business Park Drive,&#10;Suite 400&#10;New York, NY 10001</textarea>
                    </div>
                </div>
            {/if}

            {#if activeTab === 'billing'}
                <div>
                    <h2 class="text-xl font-semibold tracking-tight">Invoice Preferences</h2>
                    <p class="text-sm text-muted-foreground">Configure how your invoices are numbered and displayed.</p>
                </div>
                <Separator />

                <div class="grid gap-6">
                    <div class="grid grid-cols-3 gap-4">
                        <div class="space-y-2">
                            <label class="text-sm font-medium leading-none">Prefix</label>
                            <input type="text" value="INV-" class="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm" />
                            <p class="text-[10px] text-muted-foreground">e.g., INV-001</p>
                        </div>
                        <div class="space-y-2">
                            <label class="text-sm font-medium leading-none">Next Number</label>
                            <input type="number" value="1005" class="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm" />
                        </div>
                        <div class="space-y-2">
                            <label class="text-sm font-medium leading-none">Currency</label>
                            <select class="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm">
                                <option>USD ($)</option>
                                <option>EUR (€)</option>
                                <option>GBP (£)</option>
                                <option>INR (₹)</option>
                            </select>
                        </div>
                    </div>

                    <div class="space-y-2">
                        <label class="text-sm font-medium leading-none">Default Payment Terms</label>
                         <select class="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm">
                            <option>Due on Receipt</option>
                            <option>Net 15</option>
                            <option selected>Net 30</option>
                            <option>Net 60</option>
                        </select>
                    </div>

                    <div class="space-y-2">
                        <label class="text-sm font-medium leading-none">Default Footer Note</label>
                        <textarea class="flex min-h-[100px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">Thank you for your business!&#10;Please make checks payable to Acme Industries.&#10;Direct deposit info: Bank of America, Acct: 123456789</textarea>
                        <p class="text-[10px] text-muted-foreground">This text will appear at the bottom of every invoice.</p>
                    </div>
                </div>
            {/if}

            {#if activeTab === 'appearance'}
                 <div>
                    <h2 class="text-xl font-semibold tracking-tight">Appearance</h2>
                    <p class="text-sm text-muted-foreground">Customize the look and feel of the application.</p>
                </div>
                <Separator />
                
                <div class="space-y-4">
                    <label class="text-sm font-medium leading-none">Interface Theme</label>
                    <div class="grid grid-cols-3 gap-4">
                        <div class="cursor-pointer space-y-2">
                            <div class="rounded-md border-2 border-muted bg-[#ecedef] p-1 hover:border-accent">
                                <div class="space-y-2 rounded-sm bg-white p-2">
                                    <div class="space-y-2 rounded-md bg-[#ecedef] p-2 shadow-sm">
                                        <div class="h-2 w-[80px] rounded-lg bg-[#ced3d9]"></div>
                                        <div class="h-2 w-[100px] rounded-lg bg-[#ced3d9]"></div>
                                    </div>
                                    <div class="flex items-center space-x-2 rounded-md bg-[#ecedef] p-2 shadow-sm">
                                        <div class="h-4 w-4 rounded-full bg-[#ced3d9]"></div>
                                        <div class="h-2 w-[100px] rounded-lg bg-[#ced3d9]"></div>
                                    </div>
                                </div>
                            </div>
                            <span class="block w-full text-center text-xs font-normal">Light</span>
                        </div>
                        
                         <div class="cursor-pointer space-y-2">
                            <div class="rounded-md border-2 border-primary bg-slate-950 p-1">
                                <div class="space-y-2 rounded-sm bg-slate-800 p-2">
                                    <div class="space-y-2 rounded-md bg-slate-950 p-2 shadow-sm">
                                        <div class="h-2 w-[80px] rounded-lg bg-slate-400"></div>
                                        <div class="h-2 w-[100px] rounded-lg bg-slate-400"></div>
                                    </div>
                                    <div class="flex items-center space-x-2 rounded-md bg-slate-950 p-2 shadow-sm">
                                        <div class="h-4 w-4 rounded-full bg-slate-400"></div>
                                        <div class="h-2 w-[100px] rounded-lg bg-slate-400"></div>
                                    </div>
                                </div>
                            </div>
                            <span class="block w-full text-center text-xs font-medium">Dark (Active)</span>
                        </div>

                         <div class="cursor-pointer space-y-2">
                            <div class="rounded-md border-2 border-muted bg-slate-950 p-1 hover:border-accent">
                                <div class="space-y-2 rounded-sm bg-slate-800 p-2">
                                    <div class="space-y-2 rounded-md bg-slate-950 p-2 shadow-sm">
                                        <div class="h-2 w-[80px] rounded-lg bg-slate-400"></div>
                                        <div class="h-2 w-[100px] rounded-lg bg-slate-400"></div>
                                    </div>
                                    <div class="flex items-center space-x-2 rounded-md bg-slate-950 p-2 shadow-sm">
                                        <div class="h-4 w-4 rounded-full bg-slate-400"></div>
                                        <div class="h-2 w-[100px] rounded-lg bg-slate-400"></div>
                                    </div>
                                </div>
                            </div>
                            <span class="block w-full text-center text-xs font-normal">System</span>
                        </div>
                    </div>
                </div>
            {/if}

             {#if activeTab === 'account'}
                <div>
                    <h2 class="text-xl font-semibold tracking-tight">Account</h2>
                    <p class="text-sm text-muted-foreground">Manage your credentials and access.</p>
                </div>
                <Separator />

                <div class="grid gap-4">
                     <div class="space-y-2">
                        <label class="text-sm font-medium leading-none">Display Name</label>
                        <input type="text" value="Admin User" class="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" />
                    </div>
                    <div class="space-y-2">
                        <label class="text-sm font-medium leading-none">Email</label>
                        <input type="email" value="admin@billingapp.com" disabled class="flex h-9 w-full rounded-md border border-input bg-muted px-3 py-1 text-sm shadow-sm opacity-50 cursor-not-allowed" />
                    </div>

                    <Separator class="my-4"/>
                    
                    <div class="flex items-center justify-between rounded-lg border p-4">
                        <div class="space-y-0.5">
                            <label class="text-base font-medium">Two-factor Authentication</label>
                            <p class="text-sm text-muted-foreground">Add an extra layer of security to your account.</p>
                        </div>
                        <button class="inline-flex h-9 items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground">Enable</button>
                    </div>

                    <div class="flex items-center justify-between rounded-lg border border-red-200 bg-red-50 p-4 dark:bg-red-900/10 dark:border-red-900">
                        <div class="space-y-0.5">
                            <label class="text-base font-medium text-red-600 dark:text-red-400">Delete Account</label>
                            <p class="text-sm text-red-600/60 dark:text-red-400/60">Permanently remove your account and all data.</p>
                        </div>
                        <button class="inline-flex h-9 items-center justify-center rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white shadow hover:bg-red-600/90">Delete</button>
                    </div>
                </div>
            {/if}

        </div>
    </div>
</div>