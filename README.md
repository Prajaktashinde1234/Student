<!-- ### Walnut

School

### Installation

You can install this app using the [bench](https://github.com/frappe/bench) CLI:

```bash
cd $PATH_TO_YOUR_BENCH
bench get-app $URL_OF_THIS_REPO --branch develop
bench install-app walnut
```

### Contributing

This app uses `pre-commit` for code formatting and linting. Please [install pre-commit](https://pre-commit.com/#installation) and enable it for this repository:

```bash
cd apps/walnut
pre-commit install
```

Pre-commit is configured to use the following tools for checking and formatting your code:

- ruff
- eslint
- prettier
- pyupgrade

### License

mit -->
*Project Overview

This project is built using the Frappe Framework and demonstrates practical ERP-style customization. It includes custom DocType creation, client-side scripting, and one-to-many relationship handling.

The system manages Students and their associated Student Tasks, where multiple tasks can be created for a single student. A custom button on the Student form allows users to create Student Tasks dynamically based on business conditions.

The project follows ERPNext best practices such as proper DocType linking, naming series configuration, clean UI logic, and enhanced user experience through conditional actions and direct navigation links.

---

## Screenshots

### Student List
![Student List](Screenshots/Student_list.png)

### Student Form
![Student Form](Screenshots/Student_form.png)

### Create Student Task Button
![Create Student Task Button](Screenshots/Button.png)

### Student Task
![Student Task](Screenshots/Student_task.png)
