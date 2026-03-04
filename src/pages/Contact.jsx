import NameInput from "../components/contact/NameInput";
import EmailInput from "../components/contact/EmailInput";
import MessageInput from "../components/contact/MessageInput";
import Button from "../components/common/Button";

function Contact() {
  return (
    <form>
      <NameInput />
      <EmailInput />
      <MessageInput />
      <Button text="Submit" />
    </form>
  );
}

export default Contact;