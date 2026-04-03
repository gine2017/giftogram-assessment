import React, { useState } from "react";
import General from "./General";
import Recipients from "./Recipients";
import { CampaignsDesigns } from "./CampaignsDesigns";
import BillingShipping from "./BillingShipping";
import FormTitle from "../../components/Title";
import FormFooter from "../../components/FormFooter";

export default function ManageTeamForm() {
  const [generalData, setGeneralData] = useState({});
  const [recipientsData, setRecipientsData] = useState({});
  const [campaignsDesignsData, setCampaignsDesignsData] = useState({});
  const [billingShippingData, setBillingShippingData] = useState({});

  const nameInvalid = !generalData.teamName?.trim();

  function onSubmit(evt) {
    evt.preventDefault();
    if (nameInvalid) return;

    const payload = {
      general: {
        teamName: generalData.teamName,
        description: generalData.description
      },
      recipients: {
        sharedGroupIds: recipientsData.sharedGroupIds || [],
        permissions: {
          giftOnlyUserIds: recipientsData.giftOnlyUserIds || [],
          canManageRecipients: recipientsData.canManageRecipients || false,
        },
      },
      campaignsDesigns: {
        sharedCampaignIds: campaignsDesignsData.sharedCampaignIds || [],
        allowStockDesigns: campaignsDesignsData.allowStockDesigns || false,
        shareCustomDesigns: campaignsDesignsData.shareCustomDesigns || false,
      },
      billingShipping: {
        onlyDepositedFunds: billingShippingData.onlyDepositedFunds || false,
        dontSharePaymentCards: billingShippingData.dontSharePaymentCards || false,
        sharedAddressIds: billingShippingData.sharedAddressIds || [],
      },
    };

    alert("Created team with payload:\n" + JSON.stringify(payload, null, 2));
  }

  return (
    <form onSubmit={onSubmit} style={{ maxWidth: 900, margin: "0 auto", padding: 16, fontFamily: "system-ui, Arial" }}>
      <FormTitle>
        Create Team
      </FormTitle>

      <General onChange={setGeneralData} />
      <Recipients onChange={setRecipientsData} />
      <CampaignsDesigns onChange={setCampaignsDesignsData} />
      <BillingShipping onChange={setBillingShippingData} />

      <FormFooter disabled={nameInvalid} buttonText='Create Team' />
    </form>
  );
}