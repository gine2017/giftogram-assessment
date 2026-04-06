import { useState, useMemo } from "react";
import SectionDetails from "@/components/SectionDetails";
import { FieldGroup } from "@/components/ui/field";
import FormSelect from "@/components/FormSelect";
import ToggableCard from "@/components/ToggableCard";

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
    <section className="flex flex-col gap-8 md:flex-row md:gap-16 w-full p-2">
      <div className="md:w-1/3">
        <SectionDetails
          title={"Recipients"}
          description={
            "Manage shared groups, permissions, and who can send and receive gifts on this team."
          }
        />
      </div>
      <div className="md:w-2/3 min-w-0">
        <div className="flex flex-col gap-6 w-full">
          <FieldGroup className={"flex flex-col md:flex-row gap-6 "}>
            <FormSelect
              options={groupOpts}
              placeholder="Select a group"
              label={"Shared Groups"}
              onChange={handleGroupsChange}
              descripton="Leave blank to not share any groups."
              className="w-full"
              name={"select-group"}
            />
            <FormSelect
              options={userOpts}
              placeholder="Select gift-only users"
              label={"Permissions"}
              onChange={handleUsersChange}
              className="w-full"
              name={"select-permissions"}
            />
          </FieldGroup>
          <ToggableCard
            title={"Allow managing recipients"}
            description={
              "Users with the gift-only permission profile will be able to manage recipients."
            }
            onSwitch={(checked) => {
              handleManageRecipientsChange(checked);
            }}
            id={"allow-managing-recipients"}
          />
        </div>
      </div>
    </section>
  );
}
