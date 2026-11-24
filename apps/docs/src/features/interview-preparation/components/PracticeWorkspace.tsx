import { useState } from "react";
import { z } from "zod";
import { PreparationTasks } from "../content";

const StorageKey = "chama:wefit-preparation:v1";
const PracticeSchema = z.object({
	version: z.literal(1),
	completed: z.array(z.string()).max(PreparationTasks.length),
	notes: z.string().max(8000),
});
type Practice = z.infer<typeof PracticeSchema>;

function loadPractice(): Practice {
	try {
		const parsed = PracticeSchema.safeParse(
			JSON.parse(localStorage.getItem(StorageKey) ?? "null"),
		);
		if (parsed.success) return parsed.data;
	} catch {
		// Storage may be unavailable or contain data from an interrupted edit.
	}
	return { version: 1, completed: [], notes: "" };
}

function PracticeWorkspace() {
	const [practice, setPractice] = useState(loadPractice);
	const [saveState, setSaveState] = useState("");
	const count = PreparationTasks.filter((task) =>
		practice.completed.includes(task.id),
	).length;

	function updatePractice(next: Practice) {
		setPractice(next);
		try {
			localStorage.setItem(StorageKey, JSON.stringify(next));
			setSaveState("Salvo neste navegador.");
		} catch {
			setSaveState(
				"Não foi possível salvar. Copie suas notas antes de sair desta página.",
			);
		}
	}

	return (
		<div>
			<p id="practice-privacy">
				Checklist e notas ficam apenas neste navegador, neste endereço. Não
				sincronizam entre dispositivos. A página de preparação é pública.
			</p>
			<fieldset
				className="my-6 grid gap-1"
				aria-describedby="practice-progress"
			>
				<legend className="mb-3 font-semibold">
					Seu plano até quinta-feira
				</legend>
				<p
					id="practice-progress"
					className="mb-3 text-sm text-muted-foreground"
				>
					{count} de {PreparationTasks.length} atividades concluídas
				</p>
				{PreparationTasks.map((task) => (
					<label
						key={task.id}
						className="flex min-h-12 cursor-pointer items-start gap-3 rounded-lg p-3 hover:bg-secondary focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ring"
					>
						<input
							type="checkbox"
							className="mt-1 size-5 shrink-0 accent-(--central-editorial)"
							checked={practice.completed.includes(task.id)}
							onChange={(event) =>
								updatePractice({
									...practice,
									completed: event.target.checked
										? [...practice.completed, task.id]
										: practice.completed.filter((id) => id !== task.id),
								})
							}
						/>
						<span className="text-sm leading-relaxed">
							<span className="mr-2 font-semibold">{task.day}</span>
							{task.text}
						</span>
					</label>
				))}
			</fieldset>
			<label htmlFor="practice-notes" className="mb-2 block font-semibold">
				Notas do próximo ensaio
			</label>
			<p id="practice-hint" className="mb-4 text-sm text-muted-foreground">
				Registre onde travou, a evidência que faltou e os três ajustes para o
				próximo treino. Até 8.000 caracteres.
			</p>
			<textarea
				id="practice-notes"
				rows={7}
				maxLength={8000}
				value={practice.notes}
				aria-describedby="practice-hint practice-privacy practice-save"
				onChange={(event) =>
					updatePractice({ ...practice, notes: event.target.value })
				}
				className="block w-full resize-y rounded-xl border border-border bg-card p-4 text-base leading-relaxed text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
			/>
			<output
				id="practice-save"
				className="mt-3 block min-h-6 text-sm text-muted-foreground"
			>
				{saveState}
			</output>
		</div>
	);
}

export { PracticeWorkspace };
