import { useState } from "react";
import { Switch } from "@ark-ui/react/switch";

interface ThemeSwitchProps {
	targetId: string;
}

export default function ThemeSwitch({ targetId }: ThemeSwitchProps) {
	const [checked, setChecked] = useState(false);

	function setPreviewTheme(next: boolean) {
		setChecked(next);
		const preview = document.getElementById(targetId);
		preview?.classList.toggle("t-dark", next);
		preview?.classList.toggle("t-light", !next);
	}

	return (
		<Switch.Root
			checked={checked}
			onCheckedChange={({ checked: next }) => setPreviewTheme(next)}
			className="guide-switch"
			aria-label="Ativar tema escuro na amostra"
		>
			<Switch.Control className="guide-switch__track">
				<Switch.Thumb className="guide-switch__thumb" />
			</Switch.Control>
			<Switch.Label className="guide-switch__label">Tema escuro</Switch.Label>
			<Switch.HiddenInput />
		</Switch.Root>
	);
}
