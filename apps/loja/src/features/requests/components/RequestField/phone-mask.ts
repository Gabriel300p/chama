function maskPhone(value: string) {
	const digits = value.replace(/\D/g, "").slice(0, 11);
	if (digits.length <= 2) return digits ? `(${digits}` : "";
	const prefixLength = digits.length > 10 ? 5 : 4;
	const number = digits.slice(2);
	return `(${digits.slice(0, 2)}) ${number.slice(0, prefixLength)}${
		number.length > prefixLength ? `-${number.slice(prefixLength)}` : ""
	}`;
}

function phoneCaret(value: string, digitCount: number) {
	if (!digitCount) return value.startsWith("(") ? 1 : 0;
	let seen = 0;
	for (let index = 0; index < value.length; index++) {
		if (/\d/.test(value[index]) && ++seen === digitCount) return index + 1;
	}
	return value.length;
}

export { maskPhone, phoneCaret };
