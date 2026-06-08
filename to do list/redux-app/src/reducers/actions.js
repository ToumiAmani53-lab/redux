export const ADD_TASK = "ADD_TASK";
export const DELETE_TASK = "DELETE_TASK";
export const TOGGLE_TASK = "TOGGLE_TASK";

export const addTask = (text) => ({
  type: ADD_TASK,
  payload: text,
});

export const deleteTask = (index) => ({
  type: DELETE_TASK,
  payload: index,
});

export const toggleTask = (index) => ({
  type: TOGGLE_TASK,
  payload: index,
});