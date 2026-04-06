import { useState } from "react";
import TextInput from "../../../components/TextInput";
import TextArea from "../../../components/TextArea";
import SectionDetails from "@/components/SectionDetails";
import { FieldGroup } from "@/components/ui/field";

export default function General({ onChange }) {
  const [teamName, setTeamName] = useState("");
  const [description, setDescription] = useState("");

  const nameInvalid = !teamName.trim();

  const handleTeamNameChange = (e) => {
    setTeamName(e.target.value);
    onChange?.({ teamName: e.target.value, description });
  };

  const handleDescriptionChange = (e) => {
    setDescription(e.target.value);
    onChange?.({ teamName, description: e.target.value });
  };

  return (
    <section className="flex flex-col gap-8 md:flex-row md:gap-16 w-full p-2">
      <div className="md:w-1/3">
        <SectionDetails
          title={"General"}
          description={"Name your team and add a description."}
          className
        />
      </div>
      <div className="md:w-2/3 min-w-0">
        <FieldGroup className={"flex flex-col gap-6"}>
          <TextInput
            label={"Team name"}
            placeholder={"Enter team name"}
            className="p-5"
            name={"team-name"}
            onChange={(e) => {
              handleTeamNameChange(e);
            }}
            required
            requiredText="Team name required"
          />
          <TextArea
            label={"Description"}
            placeholder={"Enter Description"}
            onChange={(e) => {
              handleDescriptionChange(e);
            }}
          />
        </FieldGroup>
      </div>
    </section>
  );
}
