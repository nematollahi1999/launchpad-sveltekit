<script lang="ts">
	import { onMount } from 'svelte';
	import { auth } from '$lib/auth.svelte';
	import { api } from '$lib/api';
	import { goto } from '$app/navigation';
	import EditableTask from '$lib/components/EditableTask.svelte';
	import { Plus } from 'lucide-svelte';

	let tasks = $state<any[]>([]);

	async function fetchTasks() {
		tasks = await api.request('/tasks');
	}

	async function handleUpdate(id: number, data: any) {
		const updated = await api.request(`/tasks/${id}`, 'PUT', data);
		tasks = tasks.map((t) => (t.id === id ? updated : t));
	}

	async function handleAddTask() {
		const newTask = await api.request('/tasks', 'POST', { title: 'Untitled' });
		tasks = [newTask, ...tasks];
	}

	onMount(() => {
		if (!auth.token) goto('/login');
		else fetchTasks();
	});
</script>

<div class="mx-auto max-w-[800px] px-12 py-10">
	<h1 class="mb-8 text-4xl font-bold">Task Database</h1>

	<div class="space-y-0">
		{#each tasks as task (task.id)}
			<EditableTask
				{task}
				onUpdate={handleUpdate}
				onDelete={(id) => {
					api.request(`/tasks/${id}`, 'DELETE');
					tasks = tasks.filter((t) => t.id !== id);
				}}
			/>
		{/each}

		<button
			onclick={handleAddTask}
			class="mt-2 flex w-full items-center gap-2 rounded-md p-2 text-slate-400 transition-colors hover:bg-[#f1f1ef]"
		>
			<Plus size={16} /> New task
		</button>
	</div>
</div>
