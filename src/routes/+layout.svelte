<script lang="ts">
	import './layout.css';
	import { auth } from '$lib/auth.svelte';
	import { LogOut, User, Bell } from 'lucide-svelte';
	let { children } = $props();
</script>

<div class="min-h-screen bg-white text-[#37352f]">
	{#if auth.token}
		<nav
			class="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white/80 px-4 py-2 backdrop-blur-md"
		>
			<div
				class="flex cursor-pointer items-center gap-2 rounded p-1 text-sm font-medium hover:bg-slate-100"
			>
				<div
					class="flex h-6 w-6 items-center justify-center rounded bg-orange-400 text-xs text-white"
				>
					N
				</div>
				<span>Nemo's Workspace</span>
			</div>

			<div class="flex items-center gap-4">
				<button class="rounded p-1.5 text-slate-500 hover:bg-slate-100"><Bell size={18} /></button>
				<div class="group relative flex items-center gap-2">
					<button class="flex items-center gap-2 rounded p-1.5 hover:bg-slate-100">
						<div class="flex h-6 w-6 items-center justify-center rounded-full bg-slate-200">
							<User size={14} />
						</div>
					</button>
					<!-- Simple Dropdown -->
					<div class="absolute top-full right-0 hidden w-48 pt-2 group-hover:block">
						<div class="rounded-lg border border-slate-200 bg-white p-1 shadow-xl">
							<button
								onclick={() => auth.logout()}
								class="flex w-full items-center gap-2 rounded px-3 py-2 text-sm text-red-600 hover:bg-red-50"
							>
								<LogOut size={14} /> Logout
							</button>
						</div>
					</div>
				</div>
			</div>
		</nav>
	{/if}

	<main>{@render children()}</main>
</div>
