<script lang="ts">
	import { api } from '$lib/api';
	import { auth } from '$lib/auth.svelte';
	import { goto } from '$app/navigation';

	// State for the registration form
	let name = $state('');
	let email = $state('');
	let password = $state('');
	let password_confirmation = $state('');
	let errorMessage = $state('');
	let isLoading = $state(false);

	async function handleSignup(e: Event) {
		e.preventDefault();
		errorMessage = '';
		isLoading = true;

		try {
			const data = await api.request('/register', 'POST', {
				name,
				email,
				password,
				password_confirmation
			});

			// Log the user in immediately after successful signup
			auth.login(data.token, data.user);
			goto('/');
		} catch (err: any) {
			// Display validation errors from Laravel
			errorMessage = err.message || 'Registration failed. Please check your details.';
		} finally {
			isLoading = false;
		}
	}
</script>

<div class="flex flex-col items-center justify-center px-6 pt-20 font-sans">
	<div class="w-full max-w-[320px]">
		<header class="mb-8">
			<h1 class="text-3xl font-bold text-[#37352f]">Create account</h1>
			<p class="mt-2 text-sm text-slate-500">Get started with your Notion-style workspace.</p>
		</header>

		{#if errorMessage}
			<div class="mb-4 rounded-md border border-red-100 bg-red-50 p-3 text-sm text-red-600">
				{errorMessage}
			</div>
		{/if}

		<form onsubmit={handleSignup} class="space-y-3">
			<div>
				<label class="ml-1 text-[11px] font-semibold text-slate-500 uppercase" for="name"
					>Full Name</label
				>
				<input
					id="name"
					bind:value={name}
					type="text"
					placeholder="Enter your name..."
					required
					class="mt-1 w-full rounded-md border border-[#e9e9e7] bg-[#f7f7f5] p-2 text-sm transition-all outline-none focus:border-slate-400"
				/>
			</div>

			<div>
				<label class="ml-1 text-[11px] font-semibold text-slate-500 uppercase" for="email"
					>Email</label
				>
				<input
					id="email"
					bind:value={email}
					type="email"
					placeholder="Enter your email..."
					required
					class="mt-1 w-full rounded-md border border-[#e9e9e7] bg-[#f7f7f5] p-2 text-sm transition-all outline-none focus:border-slate-400"
				/>
			</div>

			<div>
				<label class="ml-1 text-[11px] font-semibold text-slate-500 uppercase" for="password"
					>Password</label
				>
				<input
					id="password"
					bind:value={password}
					type="password"
					placeholder="Create a password"
					required
					class="mt-1 w-full rounded-md border border-[#e9e9e7] bg-[#f7f7f5] p-2 text-sm transition-all outline-none focus:border-slate-400"
				/>
			</div>

			<div>
				<label class="ml-1 text-[11px] font-semibold text-slate-500 uppercase" for="confirm"
					>Confirm Password</label
				>
				<input
					id="confirm"
					bind:value={password_confirmation}
					type="password"
					placeholder="Repeat password"
					required
					class="mt-1 w-full rounded-md border border-[#e9e9e7] bg-[#f7f7f5] p-2 text-sm transition-all outline-none focus:border-slate-400"
				/>
			</div>

			<button
				type="submit"
				disabled={isLoading}
				class="mt-4 w-full rounded-md bg-[#2383e2] py-2 font-medium text-white transition-colors hover:bg-[#1d6dbd] disabled:opacity-50"
			>
				{isLoading ? 'Creating account...' : 'Sign up'}
			</button>
		</form>

		<div class="mt-8 border-t border-slate-100 pt-6 text-center">
			<p class="text-sm text-slate-600">
				Already have an account?
				<a href="/login" class="ml-1 font-medium text-[#2383e2] hover:underline">Log in</a>
			</p>
		</div>
	</div>
</div>
