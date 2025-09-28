type Props = {
    habit: { id: string; name: string };
    days: Date[];
    checks: Record<string, boolean>;
    onToggle: (habitId: string, date: string) => void;
};
const ymd = (d: Date) => d.toISOString().slice(0, 10);

export default function HabitRow({ habit, days, checks, onToggle }: Props) {
    return (
        <tr className="border-t">
            <td className="p-2">{habit.name}</td>
            {days.map((d) => {
                const date = ymd(d);
                const key = `${habit.id}:${date}`;
                const on = !!checks[key];
                return (
                    <td key={date} className="p-1">
                        <button
                            onClick={() => onToggle(habit.id, date)}
                            className={`w-8 h-8 rounded border block mx-auto ${
                                on ? "bg-green-500 text-white" : "bg-white"
                            }`}
                            aria-pressed={on}
                            title={`${habit.name} / ${date}`}
                        >
                            {on ? "✓" : ""}
                        </button>
                    </td>
                );
            })}
        </tr>
    );
}
