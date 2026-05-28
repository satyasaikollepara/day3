const apiResponse = {
  status: 200,
  data: {
    users: [
      {
        user_id: 1,
        user_name: "John",
        user_email: "john@example.com",
        created_at: "2026-05-01",
        active: true
      },
      {
        user_id: 2,
        user_name: "Alice",
        user_email: "alice@example.com",
        created_at: "2026-05-20",
        active: false
      }
    ]
  }
};

const { status, data: { users } } = apiResponse;

console.log("Status:");
console.log(status);

const formattedUsers = users.map(user => {
  const createdDate = new Date(user.created_at);
  const currentDate = new Date();

  const diffTime = currentDate - createdDate;
  const diffDays = diffTime / (1000 * 60 * 60 * 24);

  return {
    userId: user.user_id,
    userName: user.user_name,
    userEmail: user.user_email,
    createdAt: user.created_at,
    isActive: user.active,
    isNew: diffDays <= 30
  };
});

console.log("\nFormatted Users:");
console.log(formattedUsers);