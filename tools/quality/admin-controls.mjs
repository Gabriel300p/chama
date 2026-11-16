import { expect } from "playwright/test";

async function chooseFilter(page, title, option, search) {
	await page
		.getByRole("button", { name: new RegExp(`^${title}(?:\\s|$)`) })
		.and(page.locator("[data-slot=funnel-filter]"))
		.click();
	if (search)
		await page
			.getByPlaceholder(`Buscar ${title.toLocaleLowerCase("pt-BR")}…`)
			.fill(search);
	await page.getByRole("option", { name: option, exact: true }).click();
	await page.keyboard.press("Escape");
}
async function choosePageSize(page, size) {
	await page.getByRole("combobox", { name: "Contatos por página" }).click();
	await page.getByRole("option", { name: String(size), exact: true }).click();
	await expect(page).toHaveURL(new RegExp(`pageSize=${size}`));
}
export { chooseFilter, choosePageSize };
