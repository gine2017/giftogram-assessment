import { useState, useMemo } from "react";
import Section from "../../../components/Section";
import Subsection from "../../../components/Subsection";
import FieldRow from "../../../components/FieldRow";
import Select from "../../../components/Select";
import Toggle from "../../../components/Toggle";
import SectionDetails from "@/components/SectionDetails";

const USERS = [
  { id: "u-1", name: "Ava Patel", email: "ava@acme.com" },
  { id: "u-2", name: "Ben Yu", email: "ben@acme.com" },
  { id: "u-3", name: "Chris Lee", email: "chris@acme.com" },
  { id: "u-4", name: "Dana Kim", email: "dana@acme.com" },
  { id: "u-5", name: "Evan Ross", email: "evan@acme.com" },
];

const GROUPS = [
  { id: "g-1", name: "East Region" },
  { id: "g-2", name: "West Region" },
  { id: "g-3", name: "VIP Customers" },
];

export default function Recipients({ onChange }) {
  const [sharedGroupIds, setSharedGroupIds] = useState([]);
  const [giftOnlyUserIds, setGiftOnlyUserIds] = useState([]);
  const [canManageRecipients, setCanManageRecipients] = useState(false);

  const groupOpts = useMemo(
    () => GROUPS.map((group) => ({ value: group.id, label: group.name })),
    [],
  );
  const userOpts = useMemo(
    () =>
      USERS.map((user) => ({
        value: user.id,
        label: `${user.name} — ${user.email}`,
      })),
    [],
  );

  const handleGroupsChange = (value) => {
    setSharedGroupIds(value);
    onChange?.({
      sharedGroupIds: value,
      giftOnlyUserIds,
      canManageRecipients,
    });
  };

  const handleUsersChange = (value) => {
    setGiftOnlyUserIds(value);
    onChange?.({
      sharedGroupIds,
      giftOnlyUserIds: value,
      canManageRecipients,
    });
  };

  const handleManageRecipientsChange = (value) => {
    setCanManageRecipients(value);
    onChange?.({
      sharedGroupIds,
      giftOnlyUserIds,
      canManageRecipients: value,
    });
  };

  return (
    <section className="flex flex-row gap-4 w-full">
      <SectionDetails
        title={"Recipients"}
        description={"Select who can send and receive gifts on this team."}
      />
    </section>
    // <Section title="Recipients">
    //   <Subsection title="Recipients">
    //     <FieldRow
    //       label="Shared Groups"
    //       htmlFor="sharedGroups"
    //       help="Leave blank to not share any groups"
    //     >
    //       <Select id="sharedGroups" multiple value={sharedGroupIds} onChange={handleGroupsChange} options={groupOpts} />
    //     </FieldRow>
    //   </Subsection>

    //   <Subsection title="Permissions">
    //     <FieldRow label="Gift-only users" htmlFor="giftOnlyUsers">
    //       <Select id="giftOnlyUsers" multiple value={giftOnlyUserIds} onChange={handleUsersChange} options={userOpts} />
    //     </FieldRow>

    //     <FieldRow label="Manage Recipients" htmlFor="manageRecipients" help="Users with the gift-only permission profile will be able to manage recipients.">
    //       <Toggle id="manageRecipients" checked={canManageRecipients} onChange={handleManageRecipientsChange} label="Allow managing recipients" />
    //     </FieldRow>
    //   </Subsection>
    // </Section>
  );
}
