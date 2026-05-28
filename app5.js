const fetchUsers = () => {
    return new Promise((resolve) => {

        const users = [
            {
                id: 1,
                name: "Satya",
                department: "IT",
                status: "Active",
                salary: 50000
            },
            {
                id: 2,
                name: "Rahul",
                department: "HR",
                status: "Inactive",
                salary: 40000
            },
            {
                id: 3,
                name: "Priya",
                department: "IT",
                status: "Active",
                salary: 60000
            },
            {
                id: 4,
                name: "Anu",
                department: "Finance",
                status: "Active",
                salary: 55000
            }
        ];

        resolve(users);

    });
};

fetchUsers().then((users) => {

    console.log("Original Users");
    console.log(users);

    const updatedUsers = users.map((user) => {

        const { id, name, department, status, salary } = user;

        return {
            id,
            fullInfo: `${name} - ${department}`,
            department,
            status,
            annualSalary: salary * 12
        };
    });

    console.log("Mapped Users");
    console.log(updatedUsers);

    const activeUsers = updatedUsers.filter(
        (user) => user.status === "Active"
    );

    console.log("Active Users");
    console.log(activeUsers);

    const departmentSummary = users.reduce((acc, user) => {

        acc[user.department] =
            (acc[user.department] || 0) + 1;

        return acc;

    }, {});

    console.log("Department Summary");
    console.log(departmentSummary);

    const modifiedUser = {
        ...users[0],
        status: "Inactive"
    };

    console.log("Updated User");
    console.log(modifiedUser);

});