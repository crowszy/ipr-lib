import { useState } from "react";
import { Button, Checkbox, Input } from "./lib";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState<number>(18);
  const [accepted, setAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const ageError =
    Number.isNaN(age) || age < 0 ? "Введите корректный возраст" : undefined;

  const canSubmit = !!name && !ageError && accepted && !submitting;

  const reset = () => {
    setName("");
    setAge(18);
    setAccepted(false);
  };

  const submit = async () => {
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 500));
    setSubmitting(false);
    alert(`Submitted: ${name}, ${age}`);
  };

  return (
    <main className="app">
      <header className="header">
        <h1>ИПР UI Kit</h1>
        <p>Презентационная библиотека</p>
      </header>

      <section className="card">
        <h2>Регистрация</h2>

        <Input
          label="Имя"
          placeholder="Введите имя"
          value={name}
          onValueChange={setName}
          fullWidth
        />

        <Input
          type="number"
          label="Возраст"
          value={age}
          onValueChange={setAge}
          error={ageError}
          min={0}
          max={120}
          fullWidth
        />

        <Checkbox
          label="Принимаю условия использования"
          checked={accepted}
          onCheckedChange={setAccepted}
        />

        <div className="row">
          <Button
            variant="primary"
            disabled={!canSubmit}
            loading={submitting}
            onClick={submit}
          >
            Отправить
          </Button>
          <Button variant="secondary" onClick={reset}>
            Сбросить
          </Button>
          <Button variant="ghost">Отмена</Button>
          <Button variant="danger" size="sm">
            Удалить
          </Button>
        </div>
      </section>
    </main>
  );
}

export default App;
