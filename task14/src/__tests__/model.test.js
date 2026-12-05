import { describe, it, expect, beforeEach } from 'vitest';
import {
  getVisibleTodos,
  getStats,
  addTodo,
  toggleTodo,
  removeTodo,
  loadTodos,
  saveTodos,
  STORAGE_KEY,
} from '../todoModel';

// Фиксированный набор задач
const sample = [
  { id: '1', text: 'яблоко', completed: false, createdAt: 100 },
  { id: '2', text: 'арбуз', completed: true, createdAt: 300 },
  { id: '3', text: 'банан', completed: false, createdAt: 200 },
];
const ids = (list) => list.map((t) => t.id);
const clone = (x) => JSON.parse(JSON.stringify(x));

describe('getVisibleTodos', () => {
  it('обычный случай: фильтр + сортировка вместе', () => {
    // невыполненные: яблоко (1), банан (3) → по алфавиту: банан, яблоко
    expect(ids(getVisibleTodos(sample, 'active', 'az'))).toEqual(['3', '1']);
  });

  it('каждый фильтр по отдельности', () => {
    expect(ids(getVisibleTodos(sample, 'all', 'oldest'))).toEqual(['1', '3', '2']);
    expect(ids(getVisibleTodos(sample, 'active', 'oldest'))).toEqual(['1', '3']);
    expect(ids(getVisibleTodos(sample, 'done', 'oldest'))).toEqual(['2']);
  });

  it('нет совпадений: нет подходящих задач / пустой список', () => {
    const onlyActive = sample.filter((t) => !t.completed);
    expect(getVisibleTodos(onlyActive, 'done', 'newest')).toEqual([]);
    expect(getVisibleTodos([], 'all', 'newest')).toEqual([]);
  });

  it('сортировка А→Я', () => {
    expect(ids(getVisibleTodos(sample, 'all', 'az'))).toEqual(['2', '3', '1']);
  });

  it('сортировка Я→А', () => {
    expect(ids(getVisibleTodos(sample, 'all', 'za'))).toEqual(['1', '3', '2']);
  });

  it('не мутирует исходный массив', () => {
    const before = clone(sample);
    const result = getVisibleTodos(sample, 'all', 'az');
    expect(result).not.toBe(sample);
    expect(sample).toEqual(before);
  });

  it('некорректные данные: неизвестный ключ сортировки или фильтра → ошибка', () => {
    expect(() => getVisibleTodos(sample, 'all', 'nope')).toThrow();
    expect(() => getVisibleTodos(sample, 'nope', 'az')).toThrow();
  });
});

describe('getStats', () => {
  it('обычный случай', () => {
    expect(getStats(sample)).toEqual({ total: 3, done: 1, active: 2 });
  });

  it('пустой список', () => {
    expect(getStats([])).toEqual({ total: 0, done: 0, active: 0 });
  });
});

describe('addTodo / toggleTodo / removeTodo', () => {
  it('addTodo: неизменяемость — возвращает новый массив, задача в начале, текст обрезан', () => {
    const before = clone(sample);
    const result = addTodo(sample, '  Новая  ');
    expect(result).not.toBe(sample);
    expect(result).toHaveLength(4);
    expect(result[0].text).toBe('Новая');
    expect(result[0].completed).toBe(false);
    expect(sample).toEqual(before);
  });

  it('toggleTodo: переключает только нужную задачу и не трогает исходный массив', () => {
    const before = clone(sample);
    const result = toggleTodo(sample, '1');
    expect(result[0].completed).toBe(true);
    expect(result[1]).toBe(sample[1]);
    expect(result[2]).toBe(sample[2]);
    expect(sample).toEqual(before);
  });

  it('removeTodo: удаление несуществующего id ничего не меняет', () => {
    expect(removeTodo(sample, 'нет-такого')).toEqual(sample);
    expect(ids(removeTodo(sample, '2'))).toEqual(['1', '3']);
  });
});

describe('loadTodos / saveTodos', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('круговое сохранение: что сохранили, то и загрузили', () => {
    saveTodos(sample);
    expect(loadTodos()).toEqual(sample);
  });

  it('пустое хранилище → []', () => {
    expect(loadTodos()).toEqual([]);
  });

  it('повреждённый JSON → []', () => {
    localStorage.setItem(STORAGE_KEY, '{not json');
    expect(loadTodos()).toEqual([]);
  });
});
