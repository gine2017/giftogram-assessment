import { useState } from "react";
import Section from "../../../components/Section";
import Subsection from "../../../components/Subsection";
import FieldRow from "../../../components/FieldRow";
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
    <section className="flex flex-row gap-16 w-full">
      <SectionDetails
        title={"General"}
        description={"Name your team and add a description."}
      />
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
    </section>
    // <Section title="General">
    //   <Subsection title="Details">
    //     <FieldRow label="Team Name" htmlFor="teamName" help={nameInvalid ? "Team name is required" : undefined}>
    //       <TextInput id="teamName" value={teamName} onChange={handleTeamNameChange} aria-invalid={nameInvalid} />
    //     </FieldRow>
    //     <FieldRow label="Description" htmlFor="teamDesc">
    //       <TextArea id="teamDesc" rows={3} value={description} onChange={handleDescriptionChange} />
    //     </FieldRow>
    //   </Subsection>
    // </Section>
  );
}
