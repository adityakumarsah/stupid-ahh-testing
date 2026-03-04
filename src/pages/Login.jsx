import InputField from "../components/common/InputField";
import Button from "../components/common/Button";

function Login() {
  return (
    <form>
      <InputField label="Email" type="email" />
      <InputField label="Password" type="password" />
      <Button text="Login" />
    </form>
  );
}

export default Login;