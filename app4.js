const state = {
  user: {
    id: 1,
    name: "John",
    preferences: {
      theme: "dark"
    }
  },

  todos: [
    {
      id: 1,
      title: "Learn ES6",
      done: false
    },
    {
      id: 2,
      title: "Practice JavaScript",
      done: true
    }
  ]
};

function updateUserPreference(currentState, newTheme) {
  return {
    ...currentState,

    user: {
      ...currentState.user,

      preferences: {
        ...currentState.user.preferences,
        theme: newTheme
      }
    }
  };
}

function toggleTodo(currentState, todoId) {
  const updatedTodos = currentState.todos.map(todo => {
    if (todo.id === todoId) {
      return {
        ...todo,
        done: !todo.done
      };
    }

    return todo;
  });

  return {
    ...currentState,
    todos: updatedTodos
  };
}

function addTodo(currentState, newTodo) {
  return {
    ...currentState,
    todos: [...currentState.todos, newTodo]
  };
}

const stateAfterThemeUpdate = updateUserPreference(state, "light");

const stateAfterToggle = toggleTodo(state, 1);

const stateAfterAddingTodo = addTodo(state, {
  id: 3,
  title: "Build Project",
  done: false
});

console.log("Original State");
console.log(state);

console.log("\nState After Theme Update");
console.log(stateAfterThemeUpdate);

console.log("\nState After Toggle");
console.log(stateAfterToggle);

console.log("\nState After Adding Todo");
console.log(stateAfterAddingTodo);