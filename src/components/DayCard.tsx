"use client";

import React, { useEffect } from "react";
import {
  DayConfig,
  Task,
  Section,
  TrackerState,
  calcDayProgress,
} from "../lib/dayData";

interface DayCardProps {
  day: DayConfig;
  state: TrackerState;
  onToggleCheck: (id: string) => void;
  onIncrement: (id: string, amount?: number) => void;
  onDecrement: (id: string) => void;
  onResetCounter: (id: string) => void;
  onUpdateText: (id: string, value: string) => void;
  onDayComplete: (dayNum: number) => void;
  isActive: boolean;
  onClick: () => void;
}

function CounterWidget({
  task,
  value,
  onIncrement,
  onDecrement,
  onReset,
}: {
  task: Task;
  value: number;
  onIncrement: () => void;
  onDecrement: () => void;
  onReset: () => void;
}) {
  const goal = task.goal || 100;
  const pct = Math.min(100, Math.round((value / goal) * 100));
  const reached = value >= goal;

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDecrement();
            }}
            className="counter-btn"
          >
            −
          </button>

          <div className="text-center min-w-[52px]">
            <span
              className="font-display font-semibold text-2xl"
              style={{ color: reached ? "#2d6a4f" : "#0f2d1f" }}
            >
              {value}
            </span>

            <span
              className="text-xs ml-1"
              style={{ color: "#4a7c59" }}
            >
              / {goal}
            </span>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onIncrement();
            }}
            className="counter-btn"
          >
            +
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onIncrement();
            }}
            className="px-3 py-1 rounded-full text-xs font-bold ml-1"
            style={{
              background: "#2d6a4f",
              color: "white",
            }}
          >
            +10
          </button>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onReset();
          }}
          className="text-xs"
          style={{ color: "rgba(45,106,79,0.5)" }}
        >
          reset
        </button>
      </div>

      <div
        className="h-1.5 rounded-full overflow-hidden"
        style={{ background: "rgba(45,106,79,0.12)" }}
      >
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{
            width: `${pct}%`,
            background: reached
              ? "linear-gradient(90deg, #2d6a4f, #4a7c59)"
              : "linear-gradient(90deg, #c9a000, #e6b800)",
          }}
        />
      </div>
    </div>
  );
}

function TaskRow({
  task,
  state,
  onToggle,
  onIncrement,
  onDecrement,
  onReset,
  onUpdateText,
}: {
  task: Task;
  state: TrackerState;
  onToggle: (id: string) => void;
  onIncrement: (id: string, amount?: number) => void;
  onDecrement: (id: string) => void;
  onReset: (id: string) => void;
  onUpdateText: (id: string, val: string) => void;
}) {
  const checked = !!state.checks?.[task.id];
  const counterVal = state.counters?.[task.id] || 0;
  const textVal = state.texts?.[task.id] || "";

  if (task.type === "checkbox") {
    return (
      <div className="py-2">
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={checked}
            onChange={() => onToggle(task.id)}
          />

          <div className="flex flex-col">
            <span>{task.label}</span>

            {task.arabic && (
              <span
                className="font-arabic"
                style={{ direction: "rtl" }}
              >
                {task.arabic}
              </span>
            )}
          </div>
        </label>
      </div>
    );
  }

  if (task.type === "counter") {
    return (
      <div className="py-2">
        <p className="mb-2">{task.label}</p>

        <CounterWidget
          task={task}
          value={counterVal}
          onIncrement={() =>
            onIncrement(task.id, task.id.includes("takbeer") ? 1 : 10)
          }
          onDecrement={() => onDecrement(task.id)}
          onReset={() => onReset(task.id)}
        />
      </div>
    );
  }

  if (task.type === "textarea") {
    return (
      <div className="py-2">
        <label className="block mb-2">{task.label}</label>

        <textarea
          className="islamic-textarea"
          rows={3}
          placeholder={task.placeholder}
          value={textVal}
          onChange={(e) => onUpdateText(task.id, e.target.value)}
        />
      </div>
    );
  }

  return null;
}

function SectionBlock({
  section,
  state,
  onToggle,
  onIncrement,
  onDecrement,
  onReset,
  onUpdateText,
}: {
  section: Section;
  state: TrackerState;
  onToggle: (id: string) => void;
  onIncrement: (id: string, amount?: number) => void;
  onDecrement: (id: string) => void;
  onReset: (id: string) => void;
  onUpdateText: (id: string, val: string) => void;
}) {
  return (
    <div className="mb-4">
      <div className="flex items-center gap-2 mb-3">
        <span>{section.icon}</span>
        <span className="section-label">{section.title}</span>
      </div>

      <div>
        {section.tasks.map((task) => (
          <TaskRow
            key={task.id}
            task={task}
            state={state}
            onToggle={onToggle}
            onIncrement={onIncrement}
            onDecrement={onDecrement}
            onReset={onReset}
            onUpdateText={onUpdateText}
          />
        ))}
      </div>
    </div>
  );
}

export default function DayCard({
  day,
  state,
  onToggleCheck,
  onIncrement,
  onDecrement,
  onResetCounter,
  onUpdateText,
  onDayComplete,
  isActive,
  onClick,
}: DayCardProps) {
  const progress = calcDayProgress(day, state);
  const isComplete = progress === 100;

  useEffect(() => {
    if (isComplete) {
      onDayComplete(day.day);
    }
  }, [isComplete, day.day, onDayComplete]);

  return (
    <div
      className="day-card rounded-2xl overflow-hidden"
      style={{
        background: "white",
        border: "1px solid rgba(45,106,79,0.15)",
      }}
    >
      <button
        type="button"
        onClick={onClick}
        className="w-full text-left"
      >
        <div
          className="px-5 py-4"
          style={{
            background:
              "linear-gradient(135deg, #1b4332 0%, #2d6a4f 100%)",
          }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p
                className="text-xs font-bold"
                style={{ color: "#e6b800" }}
              >
                DAY {day.day}
              </p>

              <h2 className="text-xl text-white font-semibold">
                {day.title}
              </h2>

              <p
                className="text-xs"
                style={{ color: "rgba(255,255,255,0.6)" }}
              >
                {day.subtitle}
              </p>
            </div>

            <div className="text-right">
              <p
                className="text-lg font-bold"
                style={{ color: "#e6b800" }}
              >
                {progress}%
              </p>
            </div>
          </div>
        </div>
      </button>

      {isActive && (
        <div className="px-5 py-5">
          {day.sections.map((section) => (
            <SectionBlock
              key={section.id}
              section={section}
              state={state}
              onToggle={onToggleCheck}
              onIncrement={onIncrement}
              onDecrement={onDecrement}
              onReset={onResetCounter}
              onUpdateText={onUpdateText}
            />
          ))}
        </div>
      )}
    </div>
  );
}