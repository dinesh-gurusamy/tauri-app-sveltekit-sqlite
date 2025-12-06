<script lang="ts" module>
	import HomeIcon from '@lucide/svelte/icons/home';
	import PlaneIcon from '@lucide/svelte/icons/plane';
	import UsersIcon from '@lucide/svelte/icons/users';
	import ClipboardListIcon from '@lucide/svelte/icons/clipboard-list';
	import Building2Icon from '@lucide/svelte/icons/building-2';
	import CreditCardIcon from '@lucide/svelte/icons/credit-card';
	import WalletIcon from '@lucide/svelte/icons/wallet';
	import BarChartIcon from '@lucide/svelte/icons/bar-chart';
	import SettingsIcon from '@lucide/svelte/icons/settings';
	import CalendarDaysIcon from '@lucide/svelte/icons/calendar-days';

	function toggleSidebar() {
		// Directly update the Svelte store which controls the global sidebar state.
		sidebarCollapsible.update((v) => (v === 'icon' ? 'offcanvas' : 'icon'));
	}

	export const data = {
		user: {
			name: 'Dinesh G',
			email: 'dinesh@example.com',
			avatar: ''
		},
		teams: [
			{
				name: 'Wild Holidays',
				logo: Building2Icon,
				plan: 'Enterprise'
			}
		],
		navMain: [
			{
				title: "Dashboard",
				url: "/dashboard",
				icon: HomeIcon,
			},

			{
				title: "Billing",
				url: "/billing",
				icon: ReceiptIcon,
			},

			{
				title: "Products",
				url: "/products",
				icon: PackageIcon,
			},

			{
				title: "Customers",
				url: "/customers",
				icon: UsersIcon,
			},

			{
				title: "Payments",
				url: "/payments",
				icon: CreditCardIcon,
			},

			{
				title: "Reports",
				url: "/reports",
				icon: BarChart3Icon,
			},

			{
				title: "Settings",
				url: "/settings",
				icon: SettingsIcon,
			},

			{
				title: "Help",
				url: "/help",
				icon: HelpCircleIcon,
			},
		],

		projects: [
			{ name: 'Workflow Setup', url: '/dashboard/setup', icon: CalendarDaysIcon },
			{ name: 'Client Management', url: '/clients', icon: UsersIcon },
			{ name: 'Finance Tracker', url: '/payments', icon: CreditCardIcon }
		]
	};
</script>

<script lang="ts">
	import { page } from '$app/state';
	import { sidebarCollapsible } from '$lib/stores/sidebar'; // Import the store for template access
	import NavMain from './nav-main.svelte';
	import NavProjects from './nav-projects.svelte';
	import NavUser from './nav-user.svelte';
	import TeamSwitcher from './team-switcher.svelte';
	import * as Sidebar from '$lib/components/ui/sidebar/index.js';
	import type { ComponentProps } from 'svelte'; // We remove the 'collapsible' prop declaration to ensure the sidebar is always
    import { BarChart3Icon, HelpCircleIcon, PackageIcon, ReceiptIcon } from 'lucide-svelte';
	// controlled by the global store state ($sidebarCollapsible) for consistency.

	let {
		ref = $bindable(null),
		...restProps
	}: Omit<ComponentProps<typeof Sidebar.Root>, 'collapsible'> = $props(); // Dynamically mark active item based on current route using $derived.
	// Svelte 5 automatically tracks the $page store dependency.

	const activeNavMain = $derived(
		data.navMain.map((item) => ({
			...item,
			isActive: page.url.pathname.startsWith(item.url)
		}))
	);

	const activeProjects = $derived(
		data.projects.map((p) => ({
			...p,
			isActive: page.url.pathname.startsWith(p.url)
		}))
	);
</script>

<!-- Pass the store value directly to the 'collapsible' prop, enabling auto-subscription -->
<Sidebar.Root
	class="border-r border-gray-200 bg-white shadow-sm"
	collapsible={$sidebarCollapsible}
	{...restProps}
>
	<Sidebar.Header class="border-b border-gray-100 px-2 py-3">
		<TeamSwitcher teams={data.teams} />
	</Sidebar.Header>

	<Sidebar.Content class="space-y-4 py-3">
		<div class="-px-4">
			<NavMain items={activeNavMain} />
			<NavProjects projects={activeProjects} />
		</div>
	</Sidebar.Content>

	<Sidebar.Footer class="border-t border-gray-100 px-3 py-2">
		<NavUser user={data.user} />
	</Sidebar.Footer>

	<Sidebar.Rail onclick={toggleSidebar} />
</Sidebar.Root>