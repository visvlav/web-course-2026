import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

describe('App (интеграционный тест)', () => {
  beforeEach(() => {
    localStorage.clear(); // чистое хранилище → две демо-задачи
  });

  it('добавление и удаление задачи через интерфейс', async () => {
    const user = userEvent.setup();
    render(<App />);
    expect(screen.getByText(/Всего: 2/)).toBeInTheDocument();

    await user.type(screen.getByPlaceholderText('Новая задача'), 'Написать тесты');
    await user.click(screen.getByRole('button', { name: 'Добавить' }));

    const item = screen.getByText('Написать тесты').closest('li');
    expect(item).toBeInTheDocument();
    expect(screen.getByText(/Всего: 3/)).toBeInTheDocument();

    await user.click(within(item).getByRole('button', { name: 'Удалить' }));

    expect(screen.queryByText('Написать тесты')).not.toBeInTheDocument();
    expect(screen.getByText(/Всего: 2/)).toBeInTheDocument();
  });
});
