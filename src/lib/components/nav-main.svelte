<!-- src/lib/components/nav-main.svelte -->
<script lang="ts">
  import * as Sidebar from "$lib/components/ui/sidebar/index.js";

  export let items: {
    title: string;
    url: string;
    icon?: any;
    isActive?: boolean;
  }[];
</script>

<Sidebar.Group>
  <Sidebar.GroupLabel class="text-[#1C1C1C] font-semibold tracking-wide">
    Main Menu
  </Sidebar.GroupLabel>

  <Sidebar.Menu>
    {#each items as item (item.title)}
      <Sidebar.MenuItem>
        <a
          href={item.url}
          class={`flex items-center  gap-3 rounded-sm px-2 py-2 text-sm font-medium transition-all w-full
            ${item.isActive
              ? 'bg-[#116149] text-white shadow-sm'
              : 'text-[#1C1C1C] hover:bg-[#E8F5F1] hover:text-[#116149]'}`}
        >
          {#if item.icon}
            <item.icon
              class={`w-4 h-4 shrink-0 transition-colors ${
                item.isActive ? 'text-white' : 'text-[#1C1C1C]'
              }`}
            />
          {/if}
          <span class="truncate">{item.title}</span>
        </a>
      </Sidebar.MenuItem>
    {/each}
  </Sidebar.Menu>
</Sidebar.Group>