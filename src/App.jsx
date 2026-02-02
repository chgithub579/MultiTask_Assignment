import TodoApp from "./components/Todo/TodoApp";
import UserForm from "./components/Forms/UserForm";
import MultiProgressBar from "./components/Progress/MultiProgressBar";
import CountdownTimer from "./components/Timer/CountdownTimer";
import SearchList from "./components/Search/SearchList";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <h1>React Internship Assignment</h1>

      <section className="section">
        <h2>Task 1: Todo App</h2>
        <TodoApp />
      </section>

      <section className="section">
        <h2>Task 2: Form Handling</h2>
        <UserForm />
      </section>

      <section className="section">
        <h2>Task 3: Progress Bar</h2>
        <MultiProgressBar />
      </section>

      <section className="section">
        <h2>Task 4: Countdown Timer</h2>
        <CountdownTimer />
      </section>

      <section className="section">
        <h2>Task 5: Live Search</h2>
        <SearchList />
      </section>
    </div>
  );
}

export default App;
