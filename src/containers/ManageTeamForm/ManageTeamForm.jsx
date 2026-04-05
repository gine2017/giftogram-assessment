import React, { useState } from "react";
import General from "./General";
import Recipients from "./Recipients";
import { CampaignsDesigns } from "./CampaignsDesigns";
import BillingShipping from "./BillingShipping";
import FormTitle from "../../components/Title";
import FormFooter from "../../components/FormFooter";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import Status from "@/components/Status";

export default function ManageTeamForm() {
  const [generalData, setGeneralData] = useState({});
  const [recipientsData, setRecipientsData] = useState({});
  const [campaignsDesignsData, setCampaignsDesignsData] = useState({});
  const [billingShippingData, setBillingShippingData] = useState({});
  const [showTeamDetailsDialog, setShowTeamDetailsDialog] = useState(false);
  const [finalTeamData, setFinalTeamData] = useState({});

  const nameInvalid = !generalData.teamName?.trim();

  function onSubmit(evt) {
    evt.preventDefault();
    if (nameInvalid) return;

    const payload = {
      general: {
        teamName: generalData.teamName,
        description: generalData?.description,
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
        dontSharePaymentCards:
          billingShippingData.dontSharePaymentCards || false,
        sharedAddressIds: billingShippingData.sharedAddressIds || [],
      },
    };
    setShowTeamDetailsDialog(true);
    setFinalTeamData(payload);
  }

  return (
    <div className=" overflow-x-hidden">
      <form
        onSubmit={onSubmit}
        className=" flex flex-col gap-8 md:gap-10 p-1overflow-x-hidden"
      >
        <FormTitle>Create Team</FormTitle>

        <General onChange={setGeneralData} />
        <Recipients onChange={setRecipientsData} />
        <CampaignsDesigns onChange={setCampaignsDesignsData} />
        <BillingShipping onChange={setBillingShippingData} />

        <FormFooter disabled={nameInvalid} buttonText="Create Team" />
      </form>
      <Dialog open={showTeamDetailsDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Team Created!</DialogTitle>
            <DialogDescription>
              <Status
                variant="success"
                title={"Your team details were sucessfully saved."}
              />
            </DialogDescription>
          </DialogHeader>
          <div className="-mx-4 no-scrollbar max-h-[50vh] overflow-y-auto px-4">
            <pre className="whitespace-pre-wrap overflow-x-hidden">
              {JSON.stringify(finalTeamData, null, 3)}
            </pre>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button
                variant="outline"
                onClick={() => setShowTeamDetailsDialog(false)}
              >
                Close
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
