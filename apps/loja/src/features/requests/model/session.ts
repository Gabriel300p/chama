import {
	formatPhone,
	type Participant,
	type RequestData,
	type RequestInput,
} from "@chama/domain";

function initialDraft(pair: Participant): RequestInput {
	return {
		reference: "",
		message: "",
		contactName: "",
		phone: formatPhone(pair.phone),
	};
}
function draftAfterSend(data: RequestData): RequestInput {
	return {
		reference: "",
		message: "",
		contactName: data.contactName,
		phone: formatPhone(data.phone),
	};
}
export { initialDraft, draftAfterSend };
