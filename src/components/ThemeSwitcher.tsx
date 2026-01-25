export function ThemeSwitcher() {
  const apply = (t: string) => document.documentElement.setAttribute('data-theme', t);
  return (
    <select
      className="select select-bordered select-sm rounded-none"
      defaultValue="white"
      onChange={e => apply(e.target.value)}
      aria-label="Theme"
    >
      <option value="white">Light</option>
      <option value="sapphire">Sapphire</option>
      <option value="sunset">Sunset</option>
    </select>
  );
}
