import { useState, useMemo } from "react";
import Section from "../../../components/Section";
import Subsection from "../../../components/Subsection";
import FieldRow from "../../../components/FieldRow";
import Select from "../../../components/FormSelect";
import Toggle from "../../../components/Toggle";
import Alert from "../../../components/Status";
import SectionDetails from "@/components/SectionDetails";
import { FieldGroup } from "@/components/ui/field";
import FormSelect from "@/components/FormSelect";
import ToggableCard from "@/components/ToggableCard";
import Status from "../../../components/Status";

const CAMPAIGNS = [
  { id: "c-1", name: "Holiday 2025" },
  { id: "c-2", name: "Employee Appreciation" },
  { id: "c-3", name: "Q4 Promotions" },
];

export function CampaignsDesigns({ onChange }) {
  const [sharedCampaignIds, setSharedCampaignIds] = useState([]);
  const [allowStockDesigns, setAllowStockDesigns] = useState(false);
  const [shareCustomDesigns, setShareCustomDesigns] = useState(false);

  const campaignOpts = useMemo(
    () =>
      CAMPAIGNS.map((campaign) => ({
        value: campaign.id,
        label: campaign.name,
      })),
    [],
  );

  const handleCampaignsChange = (value) => {
    setSharedCampaignIds(value);
    onChange?.({
      sharedCampaignIds: value,
      allowStockDesigns,
      shareCustomDesigns,
    });
  };

  const handleStockDesignsChange = (value) => {
    setAllowStockDesigns(value);
    onChange?.({
      sharedCampaignIds,
      allowStockDesigns: value,
      shareCustomDesigns,
    });
  };

  const handleCustomDesignsChange = (value) => {
    setShareCustomDesigns(value);
    onChange?.({
      sharedCampaignIds,
      allowStockDesigns,
      shareCustomDesigns: value,
    });
  };

  return (
    <section className="flex flex-row gap-16 w-full">
      <SectionDetails
        title={"Campaigns & Designs"}
        description={"Share campaigns and designs with your team."}
      >
        <Status
          variant="info"
          title={
            "Designs necessary for shared campaigns are automatically shared for use in those campaigns."
          }
        />
      </SectionDetails>
      <FieldGroup className={"flex flex-col gap-6 "}>
        <FormSelect
          options={campaignOpts}
          placeholder="Select a campaign"
          label={"Shared Campaigns"}
          onChange={handleCampaignsChange}
          defaultValues={sharedCampaignIds}
        />
        <ToggableCard
          title={"Allow Giftogram's stock gift card designs"}
          description={
            "Users will be able to create campaigns with Giftogram's stock card designs."
          }
          onSwitch={(checked) => {
            handleStockDesignsChange(checked);
          }}
        />
        <ToggableCard
          title={"Share custom gift card designs with this team"}
          description={
            "Users will be able to create campaigns with your custom gift card designs."
          }
          onSwitch={(checked) => {
            handleCustomDesignsChange(checked);
          }}
        />
      </FieldGroup>
    </section>
  );
}
