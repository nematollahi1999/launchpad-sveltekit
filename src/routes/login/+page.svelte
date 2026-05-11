<script lang="ts">
	import { api } from '$lib/api';
	import { auth } from '$lib/auth.svelte';
	import { goto } from '$app/navigation';

	let email = $state('');
	let password = $state('');

	async function login(e: Event) {
		e.preventDefault();
		try {
			const data = await api.request('/login', 'POST', { email, password });
			auth.login(data.token, data.user);
			goto('/');
		} catch (err) {
			alert('Login failed');
		}
	}
</script>

<div class="flex flex-col items-center justify-center px-6 pt-20">
	<div class="w-full max-w-[320px]">
		<h1 class="mb-8 text-3xl font-bold text-[#37352f]">Log in</h1>
		<form onsubmit={login} class="space-y-4">
			<input
				bind:value={email}
				type="email"
				placeholder="Email"
				class="w-full rounded-md border border-[#e9e9e7] bg-[#f7f7f5] p-2 outline-none focus:border-slate-400"
			/>
			<input
				bind:value={password}
				type="password"
				placeholder="Password"
				class="w-full rounded-md border border-[#e9e9e7] bg-[#f7f7f5] p-2 outline-none focus:border-slate-400"
			/>
			<button type="submit" class="w-full rounded-md bg-[#2383e2] py-2 font-medium text-white"
				>Log in</button
			>
		</form>
		<p class="mt-6 text-center text-sm">
			New here? <a href="/signup" class="text-[#2383e2] underline">Create an account</a>
		</p>
	</div>
</div>
