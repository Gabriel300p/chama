/** Presentation-only memory for the current tab. No product/user data or persistent preferences. */
export const backlogView: {
	galleryKey?: string;
	groups?: string[];
	itemId?: string;
	scrollY?: number;
	returning: boolean;
} = { returning: false };

export function rememberBacklogView(
	id: string,
	galleryKey: string | undefined,
) {
	backlogView.galleryKey = galleryKey;
	backlogView.groups = [
		...document.querySelectorAll<HTMLDetailsElement>(
			"[data-backlog-group][open]",
		),
	].map((element) => element.id);
	backlogView.itemId = id;
	backlogView.scrollY = window.scrollY;
	backlogView.returning = true;
}
