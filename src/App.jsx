import { useMemo, useState } from 'react';

const initialTasks = [
  { id: 1, text: 'Criar projeto React', done: true },
  { id: 2, text: 'Testar estado com JavaScript', done: false },
  { id: 3, text: 'Rodar no navegador', done: false }
];

export default function App() {
  const [count, setCount] = useState(0);
  const [tasks, setTasks] = useState(initialTasks);
  const [taskText, setTaskText] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  const completedTasks = useMemo(
    () => tasks.filter((task) => task.done).length,
    [tasks]
  );

  function addTask(event) {
    event.preventDefault();
    const text = taskText.trim();

    if (!text) {
      return;
    }

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text,
        done: false
      }
    ]);
    setTaskText('');
  }

  function toggleTask(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  }

  function removeTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  return (
    <main className={darkMode ? 'app dark' : 'app'}>
      <section className="workspace">
        <div className="intro">
          <p className="eyebrow">React + JavaScript</p>
          <h1>Site teste rápido</h1>
          <p>
            Um exemplo pequeno para brincar com componentes, eventos e estado.
          </p>

          <div className="actions">
            <button type="button" onClick={() => setCount(count + 1)}>
              Contador: {count}
            </button>
            <button type="button" onClick={() => setDarkMode(!darkMode)}>
              {darkMode ? 'Modo claro' : 'Modo escuro'}
            </button>
          </div>
        </div>

        <div className="photo" aria-label="Mesa de trabalho com notebook" />
      </section>

      <section className="panel">
        <div className="panelHeader">
          <div>
            <p className="eyebrow">Tarefas</p>
            <h2>Checklist do teste</h2>
          </div>
          <span>
            {completedTasks}/{tasks.length}
          </span>
        </div>

        <form onSubmit={addTask} className="taskForm">
          <input
            type="text"
            value={taskText}
            onChange={(event) => setTaskText(event.target.value)}
            placeholder="Nova tarefa"
          />
          <button type="submit">Adicionar</button>
        </form>

        <ul className="taskList">
          {tasks.map((task) => (
            <li key={task.id} className={task.done ? 'done' : ''}>
              <label>
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggleTask(task.id)}
                />
                <span>{task.text}</span>
              </label>
              <button type="button" onClick={() => removeTask(task.id)}>
                Remover
              </button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
