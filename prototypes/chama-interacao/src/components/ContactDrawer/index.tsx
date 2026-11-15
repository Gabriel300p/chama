import { ChevronUp, ListFilter, X } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "#/components/ui/button";
import {
	Drawer,
	DrawerClose,
	DrawerContent,
	DrawerDescription,
	DrawerHeader,
	DrawerTitle,
	DrawerTrigger,
} from "#/components/ui/drawer";
import type { PrototypeContact } from "../../domain/contracts";
import { ContactStatus } from "../ContactStatus";

function ContactDrawer({
	contacts,
	selectedId,
	choose,
	acknowledge,
}: {
	contacts: PrototypeContact[];
	selectedId?: string;
	choose: (id: string) => void;
	acknowledge: () => void;
}) {
	const [open, setOpen] = useState(false);
	const [filter, setFilter] = useState<"pendente" | "atendida">("pendente");
	const [snap, setSnap] = useState<number | string | null>(0.55);
	const trigger = useRef<HTMLButtonElement>(null);
	const pending = contacts.filter((item) => item.status === "pendente").length;
	const visible = contacts
		.filter((item) => item.status === filter)
		.sort((a, b) =>
			filter === "pendente"
				? a.createdAt.localeCompare(b.createdAt)
				: b.createdAt.localeCompare(a.createdAt),
		);
	return (
		<Drawer
			autoFocus
			open={open}
			onOpenChange={(value) => {
				setOpen(value);
				if (value) {
					setSnap(0.55);
					acknowledge();
				}
			}}
			snapPoints={[0.55, 0.9]}
			activeSnapPoint={snap}
			setActiveSnapPoint={setSnap}
		>
			<DrawerTrigger asChild>
				<Button ref={trigger} variant="outline" className="list-dock">
					<ListFilter aria-hidden="true" />
					<span>Ver todos os contatos</span>
					<span className="dock-count">{pending} aguardando</span>
					<ChevronUp aria-hidden="true" />
				</Button>
			</DrawerTrigger>
			<DrawerContent
				className="contact-drawer"
				data-expanded={snap === 0.9}
				onCloseAutoFocus={(event) => {
					event.preventDefault();
					trigger.current?.focus({ preventScroll: true });
				}}
			>
				<DrawerHeader>
					<div className="drawer-title-row">
						<DrawerTitle>Seus contatos</DrawerTitle>
						<div>
							<Button
								variant="ghost"
								size="icon"
								aria-label="Expandir lista"
								onClick={() => setSnap(0.9)}
							>
								<ChevronUp aria-hidden="true" />
							</Button>
							<DrawerClose asChild>
								<Button variant="ghost" size="icon" aria-label="Fechar lista">
									<X aria-hidden="true" />
								</Button>
							</DrawerClose>
						</div>
					</div>
					<DrawerDescription>
						Escolha um contato para ler. Você continua de onde parou.
					</DrawerDescription>
				</DrawerHeader>
				<div className="drawer-filters">
					<Button
						variant={filter === "pendente" ? "default" : "outline"}
						aria-pressed={filter === "pendente"}
						onClick={() => setFilter("pendente")}
					>
						Aguardando ({pending})
					</Button>
					<Button
						variant={filter === "atendida" ? "default" : "outline"}
						aria-pressed={filter === "atendida"}
						onClick={() => setFilter("atendida")}
					>
						Atendidos ({contacts.length - pending})
					</Button>
				</div>
				<div className="drawer-scroll" data-vaul-no-drag>
					<ul className="drawer-list">
						{visible.map((contact) => (
							<li key={contact.id}>
								<Button
									variant="ghost"
									className="drawer-item"
									aria-current={selectedId === contact.id ? "true" : undefined}
									onClick={() => {
										choose(contact.id);
										setOpen(false);
									}}
								>
									<strong>Referência {contact.reference}</strong>
									<ContactStatus status={contact.status} />
									<span>{contact.message}</span>
								</Button>
							</li>
						))}
					</ul>
					{!visible.length && (
						<p className="empty-state">
							{filter === "pendente"
								? "Nenhum contato aguardando retorno."
								: "Ainda não há conversas confirmadas."}
						</p>
					)}
				</div>
			</DrawerContent>
		</Drawer>
	);
}
export { ContactDrawer };
