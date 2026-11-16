function appPathname(path: string) {
	const base = import.meta.env.BASE_URL.replace(/\/$/, "");
	return base && (path === base || path.startsWith(`${base}/`))
		? path.slice(base.length) || "/"
		: path;
}
export { appPathname };
