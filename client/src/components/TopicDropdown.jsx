const TOPICS = [
  'C++', 'Java', 'Python', 'JavaScript', 'React',
  'DBMS', 'Operating Systems', 'Computer Networks', 'SQL'
];

export default function TopicDropdown({ value, onChange }) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor="topic" className="text-sm font-medium text-slate-700">
        Topic
      </label>
      <select
        id="topic"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="border border-slate-300 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-slate-500"
      >
        <option value="" disabled>Select a topic</option>
        {TOPICS.map((topic) => (
          <option key={topic} value={topic}>{topic}</option>
        ))}
      </select>
    </div>
  );
}
