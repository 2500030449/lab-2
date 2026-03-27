import UserCard from "../components/UserCard/UserCard";
import getUsers from "../services/userService";

const Dashboard = () => {
  const users = getUsers();

  return (
    <div style={{ padding: "20px" }}>
      <h2>Users List</h2>

      <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
        {users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;