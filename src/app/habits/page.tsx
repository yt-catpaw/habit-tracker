"use client";
import { useMemo, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import HabitRow from "@/components/HabitRow";

function getThisWeek(): Date[] {
    const today = new Date();
    const day = (today.getDay() + 6) % 7; // 月曜=0
    const monday = new Date(today);
    monday.setDate(today.getDate() - day);

    return Array.from(
        { length: 7 },
        (_, i) =>
            new Date(
                monday.getFullYear(),
                monday.getMonth(),
                monday.getDate() + i
            )
    );
}

type Checks = Record<string, boolean>; // key: `${habitId}:${yyyy-mm-dd}`
type Habit = { id: string; name: string };

const ymd = (d: Date) => d.toISOString().slice(0, 10);

export default function HabitsPage() {
    const days = useMemo(getThisWeek, []);
    const [checks, setChecks] = useState<Checks>({});
    const [habits, setHabits] = useState<Habit[]>([
        { id: "h1", name: "スクワット" },
    ]);
    const [name, setName] = useState("");

    const toggle = (habitId: string, date: string) => {
        const key = `${habitId}:${date}`;
        setChecks((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    const addHabit = () => {
        if (!name.trim()) return;
        setHabits((prev) => [...prev, { id: uuidv4(), name: name.trim() }]);
        setName("");
    };

    return (
        <main className="p-6 max-w-3xl mx-auto space-y-4">
            <h1 className="text-2xl font-semibold">習慣トラッカー</h1>

            <div className="flex gap-2">
                <input
                    className="border rounded px-3 py-2 flex-1"
                    placeholder="習慣名（例: スクワット）"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <button
                    className="px-3 py-2 rounded bg-black text-white"
                    onClick={addHabit}
                >
                    追加
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="min-w-full border">
                    <thead>
                        <tr className="bg-gray-50">
                            <th className="p-2 text-left">習慣</th>
                            {days.map((d) => (
                                <th key={ymd(d)} className="p-2 text-xs">
                                    {d.toLocaleDateString("ja-JP", {
                                        weekday: "short",
                                    })}
                                    <br />
                                    {ymd(d)}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {habits.map((h) => (
                            <HabitRow
                                key={h.id}
                                habit={h}
                                days={days}
                                checks={checks}
                                onToggle={(hid, date) =>
                                    setChecks((prev) => ({
                                        ...prev,
                                        [`${hid}:${date}`]:
                                            !prev[`${hid}:${date}`],
                                    }))
                                }
                            />
                        ))}
                    </tbody>
                </table>
            </div>
        </main>
    );
}
