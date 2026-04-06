import { Button } from "./ui/button";

export default function FormFooter({ buttonText, disabled }) {
  return (
    <footer className="border-t-1 border-gray-300 flex flex-row justify-center ">
      <Button
        disabled={disabled}
        className={"my-10 p-5 w-full md:w-1/3 hover:bg-purple-900"}
        type="submit"
      >
        {buttonText}
      </Button>
    </footer>
  );
}
