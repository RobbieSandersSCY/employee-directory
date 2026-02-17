import app from "#app";
import employees from "#db/employees";
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Listening on port ${PORT}`);
});

app.get("/", (req, res) => {
  res.send("Hello employees!");
});

app.get("/employees", (req, res) => {
  res.send(employees);
});

app.get("/employees/random", (req, res) => {
  const randInt = Math.floor(Math.random() * employees.length);
  res.send(employees[randInt]);
});

app.get("/employees/:id", (req, res) => {
  const { id } = req.params;
  const employee = employees[id];
  if (employee === undefined) {
    return res.status(404).send("ID does not match any employee records");
  }
  res.send(employee);
});
