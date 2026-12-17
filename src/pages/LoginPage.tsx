import Login from "../features/auth/components/Login";
import LoginLayout from "../features/auth/layouts/LoginLayout";

const LoginPage = () => {
  return (
    <div>
      <LoginLayout>
        <Login />
      </LoginLayout>
    </div>
  );
};

export default LoginPage;
