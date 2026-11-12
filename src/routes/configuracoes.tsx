import { createFileRoute } from "@tanstack/react-router";
import { SettingsPage } from "#/presentation/flows/contacts/pages/SettingsPage";

const Route = createFileRoute("/configuracoes")({ component: SettingsPage });

export { Route };
