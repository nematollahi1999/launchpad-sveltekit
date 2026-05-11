<script lang="ts">
	import type { Task } from '$lib/schemas';
	import { Trash2, GripVertical } from 'lucide-svelte';

	let {
		task,
		onToggle,
		onDelete
	}: {
		task: Task;
		onToggle: (t: Task) => void;
		onDelete: (id: number) => void;
	} = $props();
</script>

<div
	class="group flex items-start gap-2 rounded-md p-2 transition-colors duration-200 hover:bg-[#f1f1ef]"
>
	<!-- Drag Handle (Visual only) -->
	<div class="mt-1 cursor-grab text-slate-400 opacity-0 transition-opacity group-hover:opacity-100">
		<GripVertical size={16} />
	</div>

	<!-- Custom Checkbox -->
	<div class="mt-1">
		<input
			type="checkbox"
			checked={task.status === 'completed'}
			onchange={() => onToggle(task)}
			class="h-4 w-4 cursor-pointer rounded border-slate-300 text-[#2383e2] focus:ring-0"
		/>
	</div>

	<!-- Content -->
	<div class="min-w-0 flex-1">
		<h3
			class="text-[15px] leading-tight font-medium text-[#37352f] {task.status === 'completed'
				? 'text-slate-400 line-through'
				: ''}"
		>
			{task.title}
		</h3>
		{#if task.description}
			<p class="mt-0.5 text-[13px] text-slate-500">{task.description}</p>
		{/if}
	</div>

	<!-- Actions -->
	<button
		onclick={() => onDelete(task.id)}
		class="rounded p-1 text-slate-400 opacity-0 transition-all group-hover:opacity-100 hover:text-red-500"
	>
		<Trash2 size={16} />
	</button>
</div>
