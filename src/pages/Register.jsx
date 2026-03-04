import InputField from "../components/common/InputField";
import Button from "../components/common/Button";

function Register() {
  return (
    <form>
      <InputField label="Username" type="text" />
      <InputField label="Email" type="email" />
      <InputField label="Password" type="password" />
      <Button text="Register" />
    </form>
  );
}

export default Register;