import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TodoItem from '../components/TodoItem';

const todo = { id: 't1', text: 'Купить хлеб', completed: false };

function setup() {
  const handlers = { onToggle: vi.fn(), onDelete: vi.fn(), onEdit: vi.fn() };
  render(
    <ul>
      <TodoItem todo={todo} {...handlers} />
    </ul>,
  );
  return { user: userEvent.setup(), ...handlers };
}

describe('TodoItem', () => {
  it('показывает текст задачи и чекбокс', () => {
    setup();
    expect(screen.getByText('Купить хлеб')).toBeInTheDocument();
    expect(screen.getByRole('checkbox')).not.toBeChecked();
  });

  it('кнопка "Удалить" вызывает onDelete с правильным id', async () => {
    const { user, onDelete } = setup();
    await user.click(screen.getByRole('button', { name: 'Удалить' }));
    expect(onDelete).toHaveBeenCalledTimes(1);
    expect(onDelete).toHaveBeenCalledWith('t1');
  });

  it('чекбокс вызывает onToggle с id', async () => {
    const { user, onToggle } = setup();
    await user.click(screen.getByRole('checkbox'));
    expect(onToggle).toHaveBeenCalledWith('t1');
  });
});
