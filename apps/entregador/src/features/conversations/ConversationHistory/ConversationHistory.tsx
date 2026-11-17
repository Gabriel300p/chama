import type { Contact } from "@chama/domain";
import {
	defaultRangeExtractor,
	useWindowVirtualizer,
} from "@tanstack/react-virtual";
import {
	useCallback,
	useEffect,
	useLayoutEffect,
	useMemo,
	useRef,
	useState,
} from "react";
import { ConversationItem } from "../ConversationItem";
import "./styles.css";

const PAGE_SIZE = 20;
const estimateSize = () => 80;

export function ConversationHistory({
	contacts,
	selectedId,
	disabled,
	threshold,
	reduced,
	freshId,
	open,
	onChoose,
}: {
	contacts: Contact[];
	selectedId?: string;
	disabled: boolean;
	threshold: number;
	reduced: boolean;
	freshId: string | null;
	open: boolean;
	onChoose: (id: string, keyboard: boolean) => void;
}) {
	const listRef = useRef<HTMLUListElement>(null);
	const sentinelRef = useRef<HTMLDivElement>(null);
	const [limit, setLimit] = useState(PAGE_SIZE);
	const [margin, setMargin] = useState(0);
	const [focusedId, setFocusedId] = useState<string | null>(null);
	const indexes = useMemo(
		() => new Map(contacts.map((contact, index) => [contact.id, index])),
		[contacts],
	);
	const selectedIndex = selectedId ? (indexes.get(selectedId) ?? -1) : -1;
	const focusedIndex = focusedId ? (indexes.get(focusedId) ?? -1) : -1;
	const getItemKey = useCallback(
		(index: number) => contacts[index].id,
		[contacts],
	);
	// Carousel navigation can select past the loaded prefix without losing its row.
	const count = Math.min(contacts.length, Math.max(limit, selectedIndex + 1));
	const hasMore = count < contacts.length;
	const loadMore = useCallback(
		() =>
			setLimit((current) =>
				Math.min(contacts.length, Math.max(current, count) + PAGE_SIZE),
			),
		[contacts.length, count],
	);
	const rangeExtractor = useCallback(
		(range: Parameters<typeof defaultRangeExtractor>[0]) => {
			const indexes = new Set(defaultRangeExtractor(range));
			for (const index of [selectedIndex, focusedIndex])
				if (index >= 0 && index < count) indexes.add(index);
			return [...indexes].sort((a, b) => a - b);
		},
		[selectedIndex, focusedIndex, count],
	);
	const virtualizer = useWindowVirtualizer({
		count,
		estimateSize,
		overscan: 5,
		scrollMargin: margin,
		getItemKey,
		rangeExtractor,
	});
	useLayoutEffect(() => {
		const measure = () => {
			if (listRef.current)
				setMargin(listRef.current.getBoundingClientRect().top + window.scrollY);
		};
		measure();
		const observer = new ResizeObserver(measure);
		const content = document.getElementById("content");
		if (content) observer.observe(content);
		window.addEventListener("resize", measure);
		return () => {
			observer.disconnect();
			window.removeEventListener("resize", measure);
		};
	}, []);
	useEffect(() => {
		const sentinel = sentinelRef.current;
		if (!sentinel || !hasMore || !open) return;
		let alive = true;
		const observer = new IntersectionObserver(
			([entry]) => {
				if (alive && entry.isIntersecting) loadMore();
			},
			{ rootMargin: "400px 0px" },
		);
		observer.observe(sentinel);
		return () => {
			alive = false;
			observer.disconnect();
		};
	}, [hasMore, open, loadMore]);

	return (
		<>
			<ul
				ref={listRef}
				className={"contact-list history-virtual-list relative"}
				aria-label="Conversas anteriores"
				style={{ height: virtualizer.getTotalSize() }}
				onFocusCapture={(event) => {
					const row = (event.target as HTMLElement).closest<HTMLLIElement>(
						"li[data-index]",
					);
					if (row)
						setFocusedId(contacts[Number(row.dataset.index)]?.id ?? null);
				}}
				onBlurCapture={(event) => {
					if (!event.currentTarget.contains(event.relatedTarget))
						setFocusedId(null);
				}}
			>
				{virtualizer.getVirtualItems().map((row) => {
					const contact = contacts[row.index];
					return (
						<ConversationItem
							key={contact.id}
							contact={contact}
							active={contact.id === selectedId}
							disabled={disabled}
							threshold={threshold}
							reduced={reduced}
							fresh={contact.id === freshId}
							onChoose={onChoose}
							rowRef={virtualizer.measureElement}
							index={row.index}
							total={contacts.length}
							style={{
								position: "absolute",
								top: row.start - margin,
								left: 0,
								width: "100%",
							}}
						/>
					);
				})}
			</ul>
			<div
				ref={sentinelRef}
				className={"history-sentinel min-h-0.25"}
				data-loaded={count}
				data-total={contacts.length}
			>
				<output
					className={
						"sr-only absolute w-0.25 h-0.25 overflow-hidden whitespace-nowrap"
					}
					aria-live="polite"
				>
					{count} de {contacts.length} conversas disponíveis
				</output>
				{hasMore && (
					<button
						className={
							"history-load-accessible [&:not(:focus)]:absolute [&:not(:focus)]:w-0.25 [&:not(:focus)]:h-0.25 [&:not(:focus)]:overflow-hidden [&:not(:focus)]:whitespace-nowrap focus:block focus:min-h-11 focus:my-3 focus:mx-auto focus:py-2 focus:px-4 focus:rounded-xl focus:bg-[#252729] focus:text-[#f2f1ef]"
						}
						type="button"
						onClick={loadMore}
					>
						Carregar mais conversas
					</button>
				)}
			</div>
		</>
	);
}
