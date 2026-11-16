// Keep downloads and photographs usable at the root or under a deployment prefix.
export function brandAsset(path: string) {
	return `${import.meta.env.BASE_URL}${path}`;
}
