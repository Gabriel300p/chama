function waitingLabel(createdAt: string, now: number) {
	const minutes = Math.max(
		0,
		Math.floor((now - Date.parse(createdAt)) / 60000),
	);
	if (minutes < 1) return "Agora mesmo";
	if (minutes < 60) return `Há ${minutes} min`;
	const hours = Math.floor(minutes / 60);
	if (hours < 24) return `Há ${hours} h`;
	const days = Math.floor(hours / 24);
	return `Há ${days} ${days === 1 ? "dia" : "dias"}`;
}

export { waitingLabel };
