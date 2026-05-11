<script lang="ts">
	import type { Task } from '$lib/schemas';
	import { Trash2, GripVertical, ChevronDown } from 'lucide-svelte';

	let {
		task,
		onUpdate,
		onDelete
	}: {
		task: Task;
		onUpdate: (id: number, data: any) => void;
		onDelete: (id: number) => void;
	} = $props();

	let isEditing = $state(false);

	// Local temporary state for editing
	let title = $state(task.title);
	let description = $state(task.description || '');
	let status = $state(task.status);

	const statuses = ['pending', 'in_progress', 'completed'];

	async function save() {
		onUpdate(task.id, { title, description, status });
		isEditing = false;
	}
</script>

<div
	class="group flex items-start gap-2 rounded-md border-b border-transparent p-2 transition-colors hover:border-slate-100 hover:bg-[#f1f1ef]"
>
	<div class="mt-1.5">
		<input
			type="checkbox"
			checked={status === 'completed'}
			onchange={(e) => {
				status = e.currentTarget.checked ? 'completed' : 'pending';
				save();
			}}
			class="h-4 w-4 rounded-sm border-slate-300 text-[#2383e2] focus:ring-0"
		/>
	</div>

	<div class="min-w-0 flex-1">
		<!-- Title Input (Looks like plain text) -->
		<input
			bind:value={title}
			onblur={save}
			class="w-full border-none bg-transparent p-0 text-[15px] font-medium text-[#37352f] focus:ring-0 {status ===
			'completed'
				? 'text-slate-400 line-through'
				: ''}"
		/>

		<!-- Description Input -->
		<textarea
			bind:value={description}
			onblur={save}
			placeholder="Add description..."
			class="h-6 w-full resize-none overflow-hidden border-none bg-transparent p-0 text-[13px] text-slate-500 transition-all focus:h-12 focus:ring-0"
		></textarea>

		<!-- Status Select (Notion Style) -->
		<div class="mt-1 flex items-center">
			<select
				bind:value={status}
				onchange={save}
				class="cursor-pointer appearance-none rounded border-none bg-slate-100 px-2 py-0.5 text-[11px] font-semibold tracking-wider text-slate-600 uppercase hover:bg-slate-200 focus:ring-0"
			>
				{#each statuses as s}
					<option value={s}>{s.replace('_', ' ')}</option>
				{/each}
			</select>
		</div>
	</div>

	<button
		onclick={() => onDelete(task.id)}
		class="p-1 text-slate-400 opacity-0 group-hover:opacity-100 hover:text-red-500"
		><Trash2 size={14} /></button
	>
</div>
