// Saathi ke tools. Server ye list AI ko dikhata hai; kaam browser mein hota hai (components/Saathi.jsx).
const obj = (properties, required = Object.keys(properties)) => ({ type: 'object', properties, required });

export const TOOLS = [
  { name: 'open_page', description: 'Open a page of this course for the learner. Use a lesson id from the course list, a maths lesson as maths-<id>, or: home, course, maths, maths-shortcuts, maths-sprint, maths-formulas, maths-test, lab, gym, playground, gym-mix, gym-aicatch, gym-pattern, gym-trace, gym-bug, gym-memory, gym-estimate.', input_schema: obj({ id: { type: 'string', description: 'Page id' } }), did: ['Page khola', 'Opened a page'] },
  { name: 'run_python', description: 'Run short pure-Python code in the browser and get what it prints. No numpy, no files, no internet.', input_schema: obj({ code: { type: 'string', description: 'Python code' } }), did: ['Code chalaya', 'Ran code'] },
  { name: 'add_task', description: "Add one item to the learner's to-do list on the home page.", input_schema: obj({ text: { type: 'string', description: 'The task' } }), did: ['Kaam joda', 'Added a task'] },
  { name: 'finish_task', description: 'Mark a to-do item as done, by its id from get_progress.', input_schema: obj({ id: { type: 'number', description: 'Task id' } }), did: ['Kaam poora kiya', 'Finished a task'] },
  { name: 'get_progress', description: "Read the learner's finished lessons, to-do list, day streak and brain gym levels.", input_schema: obj({}), did: ['Progress dekhi', 'Checked progress'] }
];
