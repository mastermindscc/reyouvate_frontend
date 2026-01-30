export interface AppCheckboxProps {
  title: string; // The label next to the checkbox
  onChange: (checked: boolean) => void; // Callback when checkbox is toggled
  checked: boolean; // Optional initial value
  error?: string;
}
