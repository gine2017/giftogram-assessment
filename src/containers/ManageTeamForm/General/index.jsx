import { useState } from "react";
import Section from "../../../components/Section";
import Subsection from "../../../components/Subsection";
import FieldRow from "../../../components/FieldRow";
import TextInput from "../../../components/TextInput";
import TextArea from "../../../components/TextArea";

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
    <Section title="General">
      <Subsection title="Details">
        <FieldRow label="Team Name" htmlFor="teamName" help={nameInvalid ? "Team name is required" : undefined}>
          <TextInput id="teamName" value={teamName} onChange={handleTeamNameChange} aria-invalid={nameInvalid} />
        </FieldRow>
        <FieldRow label="Description" htmlFor="teamDesc">
          <TextArea id="teamDesc" rows={3} value={description} onChange={handleDescriptionChange} />
        </FieldRow>
      </Subsection>
    </Section>
  );
}