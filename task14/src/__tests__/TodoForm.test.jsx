import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TodoForm from '../components/TodoForm';

describe('TodoForm', () => {
  it('рендерит поле ввода и кнопку "Добавить"', () => {
    render(<TodoForm onAdd={vi.fn()} />);
    expect(screen.getByPlaceholderText('Новая задача')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Добавить' })).toBeInTheDocument();
  });

  it('onAdd вызывается с обрезанным текстом и completed=false, поле очищается', async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<TodoForm onAdd={onAdd} />);
    const input = screen.getByPlaceholderText('Новая задача');

    await user.type(input, '  Купить молоко  ');
    await user.click(screen.getByRole('button', { name: 'Добавить' }));

    expect(onAdd).toHaveBeenCalledTimes(1);
    expect(onAdd).toHaveBeenCalledWith('Купить молоко', false);
    expect(input).toHaveValue('');
  });

  it('выбор "Выполненная" → completed=true', async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<TodoForm onAdd={onAdd} />);

    await user.type(screen.getByPlaceholderText('Новая задача'), 'Уже сделано');
    await user.selectOptions(screen.getByRole('combobox'), 'done');
    await user.click(screen.getByRole('button', { name: 'Добавить' }));

    expect(onAdd).toHaveBeenCalledWith('Уже сделано', true);
  });

  it('пустой ввод не вызывает onAdd', async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<TodoForm onAdd={onAdd} />);

    await user.click(screen.getByRole('button', { name: 'Добавить' }));

    expect(onAdd).not.toHaveBeenCalled();
  });
});
