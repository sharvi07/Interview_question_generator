const DIFFICULTIES = ['Beginner', 'Intermediate', 'Advanced'];

export default function DifficultyDropdown({ value, onChange }) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor="difficulty" className="text-sm font-medium text-slate-700">
        Difficulty
      </label>
      <select
        id="difficulty"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="border border-slate-300 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-slate-500"
      >
        <option value="" disabled>Select difficulty</option>
        {DIFFICULTIES.map((level) => (
          <option key={level} value={level}>{level}</option>
        ))}
      </select>
    </div>
  );
}
