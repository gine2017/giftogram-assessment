import { Button } from "./ui/button";

export default function FormFooter({ buttonText, disabled }) {
  return (
    <div className="border-t-1 border-gray-300 flex flex-row justify-center ">
      <Button
        disabled={disabled}
        className={"my-10 p-5 w-1/3 hover:bg-purple-900"}
      >
        {buttonText}
      </Button>
    </div>
  );
}
