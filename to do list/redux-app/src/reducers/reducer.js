import { ADD_TASK, DELETE_TASK, TOGGLE_TASK } from "./actions";

const initialState = {
  tasks: [],
};

function reducer(state = initialState, action) {
  switch (action.type) {
    case ADD_TASK:
      return {
        ...state,
        tasks: [...state.tasks, { text: action.payload, completed: false }],
      };

    case DELETE_TASK:
      return {
        ...state,
        tasks: state.tasks.filter((_, i) => i !== action.payload),
      };

    case TOGGLE_TASK:
      return {
        ...state,
        tasks: state.tasks.map((task, i) =>
          i === action.payload ? { ...task, completed: !task.completed } : task
        ),
      };

    default:
      return state;
  }
}

export default reducer;